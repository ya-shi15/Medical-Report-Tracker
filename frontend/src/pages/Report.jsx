import { useState, useRef, useEffect } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Report({ openUpload }) {

  const navigate = useNavigate();

  const reportId = localStorage.getItem('currentReportId');

  const [loading, setLoading] = useState(true);

  const [report, setReport] = useState(null);

  const [testResults, setTestResults] = useState([]);

  const [aiInsight, setAiInsight] = useState(null);

  const [messages, setMessages] = useState([]);

  const [inputValue, setInputValue] = useState('');

  const [isTyping, setIsTyping] = useState(false);

  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef(null);

  const transcriptRef = useRef("");

  const synthRef = useRef(window.speechSynthesis);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {

    const loadReport = async () => {

      if (!reportId) return;

      try {

        const response = await API.get(`/reports/${reportId}`);

        setReport(response.data.report);

        setTestResults(response.data.testResults || []);

        setAiInsight(response.data.insight);

      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    loadReport();

  }, [reportId]);

  useEffect(() => {

    const loadChatHistory = async () => {

      if (!reportId) return;

      try {

        const response = await API.get(
          `/chat/history?report_id=${reportId}`
        );

        if (response.data?.messages?.length) {

          const formattedMessages =
            response.data.messages.map((msg, index) => ({
              id: index + 1,
              type: msg.role === 'user' ? 'user' : 'bot',
              text: msg.message,
              time: 'Just now',
            }));

          setMessages(formattedMessages);
        }

      } catch (err) {
        console.log(err);
      }
    };

    loadChatHistory();

  }, [reportId]);

  const handleSend = async (text) => {

    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text,
      time: 'Just now'
    };

    setMessages(prev => [...prev, userMessage]);

    setInputValue('');

    setIsTyping(true);

    try {

      const response = await API.post('/chat', {
        report_id: reportId,
        message: text,
      });

      setIsTyping(false);

      const botReply = {
        id: Date.now() + 1,
        type: 'bot',
        text:
          response.data.aiMessage?.message,
        time: 'Just now'
      };

      setMessages(prev => [...prev, botReply]);

      const utterance =
        new SpeechSynthesisUtterance(
          botReply.text
        );

      utterance.rate = 1;

      utterance.pitch = 1;

      synthRef.current.speak(
        utterance
      );

    } catch (err) {

      setIsTyping(false);

      console.log(err);
    }
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();

    // continuous false rakhne se bolna stop karte hi automatic result finalise ho jata hai
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-IN";

    recognition.onstart = () => {
      console.log("STARTED");
      setIsListening(true);
    };

    recognition.onresult = (event) => {

      const transcript =
        event.results[event.results.length - 1][0].transcript;

      transcriptRef.current = transcript;

      setInputValue(transcript);
    };

    recognition.onerror = (e) => {
      console.log("ERROR:", e.error);
      setIsListening(false);
    };

    recognition.onend = () => {

      console.log("ENDED");

      setIsListening(false);

      if (transcriptRef.current.trim()) {

        handleSend(
          transcriptRef.current
        );

        transcriptRef.current = "";
      }
    };

    recognitionRef.current = recognition;

    // Cleanup to prevent multiple instances
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [reportId]); // Dependency update to ensure scope remains fresh

  const startListening = () => {

    if (!recognitionRef.current) {
      alert("Speech recognition not supported");
      return;
    }

    try {

      if (isListening) {
        recognitionRef.current.stop();
        return;
      }

      recognitionRef.current.start();

    } catch (err) {
      console.log(err);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend(inputValue);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        Loading Report...
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        No Report Found
      </div>
    );
  }

  return (
    <div className="max-w-[1100px] mx-auto p-8 flex-1 w-full">

      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">

        <div>

          <button
            className="btn btn-ghost btn-sm pl-0 mb-2"
            onClick={() => navigate('/history')}
          >
            ← Back to History
          </button>

          <div className="report-meta">

            <h2 className="text-[1.5rem] font-serif mb-1">
              {report.title}
            </h2>

            <p className="text-text-secondary text-[0.875rem]">
              {report.doctor_name || 'Unknown Doctor'}
              {' · '}
              {report.lab_name || 'Unknown Lab'}
              {' · '}
              {new Date(report.report_date).toLocaleDateString()}
              {' · '}
              Patient:
              {' '}
              {report.patient_name},
              {' '}
              {report.patient_age}
            </p>

          </div>

        </div>

        <div className="flex gap-3 flex-wrap">

          <button
            className="btn btn-primary btn-sm"
            onClick={openUpload}
          >
            Upload New
          </button>

        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">

        <div className="flex flex-col gap-6">

          <div className="grid grid-cols-3 gap-4">

            <div className="card text-center p-6">
              <div className="text-[2rem] font-semibold text-danger">
                {report.total_abnormal}
              </div>

              <div className="text-[0.8rem] text-text-muted">
                Abnormal Values
              </div>
            </div>

            <div className="card text-center p-6">
              <div className="text-[2rem] font-semibold text-warn">
                {report.total_borderline}
              </div>

              <div className="text-[0.8rem] text-text-muted">
                Borderline Values
              </div>
            </div>

            <div className="card text-center p-6">
              <div className="text-[2rem] font-semibold text-success">
                {report.total_normal}
              </div>

              <div className="text-[0.8rem] text-text-muted">
                Normal Values
              </div>
            </div>

          </div>

          <div className="card">

            <h3 className="font-sans text-base font-semibold mb-5 m-0">
              Test Results
            </h3>

            <div className="flex flex-col gap-3">

              {testResults.map((test) => (

                <div
                  key={test._id}
                  className="border border-border rounded-xl p-4"
                >

                  <div className="flex justify-between mb-2">

                    <div>

                      <h4 className="font-semibold">
                        {test.test_name}
                      </h4>

                      <p className="text-sm text-text-secondary">
                        Normal Range:
                        {' '}
                        {test.normal_range_display}
                      </p>

                    </div>

                    <div className="text-right">

                      <div className="font-semibold">
                        {test.formatted_value}
                      </div>

                      <div className={`text-sm ${test.status === 'High Risk'
                        ? 'text-danger'
                        : test.status === 'Borderline'
                          ? 'text-warn'
                          : 'text-success'
                        }`}>
                        {test.status}
                      </div>

                    </div>

                  </div>

                  <div className="bg-bg rounded-lg h-2 overflow-hidden">

                    <div
                      className={`h-full ${test.status === 'High Risk'
                        ? 'bg-danger'
                        : test.status === 'Borderline'
                          ? 'bg-warn'
                          : 'bg-success'
                        }`}
                      style={{
                        width: `${test.visual_percentage}%`
                      }}
                    ></div>

                  </div>

                </div>
              ))}

            </div>

          </div>

          {aiInsight && (

            <div className="card">

              <h3 className="font-sans text-base font-semibold mb-5 m-0">
                AI Health Insights
              </h3>

              <div className="flex flex-col gap-4">

                {aiInsight.insights?.map((insight, index) => (

                  <div
                    key={index}
                    className={`p-5 rounded-xl border-l-4 ${insight.level === 'Danger'
                      ? 'border-danger bg-danger-bg'
                      : insight.level === 'Warning'
                        ? 'border-warn bg-warn-bg'
                        : insight.level === 'Success'
                          ? 'border-success bg-success-bg'
                          : 'border-blue bg-blue-light'
                      }`}
                  >

                    <h4 className="font-sans text-[0.875rem] font-semibold mb-1">
                      {insight.title}
                    </h4>

                    <p className="text-[0.825rem] text-text-secondary leading-relaxed m-0">
                      {insight.description}
                    </p>

                  </div>
                ))}

              </div>

            </div>
          )}

        </div>

        <div className="bg-white rounded-xl border border-border flex flex-col h-[600px] shadow-sm sticky top-20">

          <div className="px-6 py-5 border-b border-border flex items-center gap-2.5">

            <div className="w-9 h-9 rounded-full bg-blue flex items-center justify-center shrink-0">
              🤖
            </div>

            <div>

              <h4 className="text-[0.9rem] font-semibold font-sans m-0">
                MediBot AI
              </h4>

              <p className="text-[0.75rem] text-text-muted m-0">
                AI Report Assistant
              </p>

            </div>

          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">

            {messages.map(msg => (

              <div
                key={msg.id}
                className={`max-w-[80%] px-3.5 py-2.5 rounded-xl text-[0.875rem] leading-relaxed ${msg.type === 'bot'
                  ? 'bg-bg text-text rounded-bl-sm self-start'
                  : 'bg-blue text-white rounded-br-sm self-end'
                  }`}
              >

                {msg.text}

              </div>
            ))}

            {isTyping && (
              <div className="bg-bg px-4 py-2 rounded-xl w-fit">
                Typing...
              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          <div className="px-5 py-4 border-t border-border flex items-center gap-2">

            <input
              type="text"
              className="flex-1 px-4 py-3 border-[1.5px] border-solid border-border rounded-full text-[0.875rem] font-sans bg-bg transition-colors focus:outline-none focus:border-blue"
              placeholder={
                isListening
                  ? 'Listening...'
                  : 'Ask about your report…'
              }
              value={inputValue}
              onChange={(e) =>
                setInputValue(e.target.value)
              }
              onKeyDown={handleKeyDown}
            />

            <button
              className={`w-11 h-11 rounded-full border-none cursor-pointer flex items-center justify-center transition-all shrink-0 ${isListening
                ? 'bg-danger animate-pulse'
                : 'bg-bg hover:bg-blue-light'
                }`}
              onClick={startListening}
            >

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke={
                  isListening
                    ? 'white'
                    : '#1a6fbf'
                }
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>

            </button>

            <button
              className="w-11 h-11 rounded-full bg-blue border-none cursor-pointer flex items-center justify-center transition-colors hover:bg-blue-dark shrink-0 text-white text-lg"
              onClick={() => handleSend(inputValue)}
            >
              →
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}