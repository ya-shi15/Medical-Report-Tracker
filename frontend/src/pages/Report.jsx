import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const aiReplies = {
  'Should I be worried?': "Your haemoglobin level of 9.2 g/dL is below normal and warrants attention, but it's not an emergency. I strongly recommend scheduling an appointment with your doctor within the next few days to discuss iron supplementation and further tests.",
  'What foods help increase haemoglobin?': 'Foods rich in iron that can help: leafy greens (spinach, methi), legumes (dal, rajma), red meat, liver, pumpkin seeds, fortified cereals, and tofu. Pair with Vitamin C (lemon, amla) to boost absorption. Avoid tea/coffee with meals as they inhibit iron absorption.',
  'Do I need to see a doctor urgently?': 'Given your haemoglobin of 9.2 g/dL, I recommend seeing a doctor within 3–5 days, not as an emergency. Call your doctor sooner if you experience severe breathlessness, chest pain, or fainting. A follow-up blood test with serum ferritin would help confirm the diagnosis.',
};

const generateReply = (msg) => {
  const lower = msg.toLowerCase();
  if (lower.includes('platelet') || lower.includes('plt')) return 'Your platelet count is 215 × 10³/μL, which is within the normal range (150–400). This is a good sign — no concerns about clotting or bleeding disorders at this time.';
  if (lower.includes('wbc') || lower.includes('white blood')) return 'Your WBC count of 7,200 /μL is normal (4,500–11,000). This suggests no active infection or immune system concerns right now.';
  if (lower.includes('mcv') || lower.includes('mch')) return 'Your MCV (72 fL) and MCH (24 pg) are both below normal. Together with low haemoglobin, this pattern is typical of iron-deficiency anaemia — small, pale red blood cells unable to carry sufficient oxygen.';
  return "That's a great question about your CBC report. Based on the data available, I'd recommend discussing the specific concern with your doctor who can provide personalised medical advice. Is there a specific value you'd like me to explain?";
};

export default function Report({ openUpload }) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: "Hello Aarav! I've analysed your CBC report. I noticed some concerning values — mainly your haemoglobin and hematocrit. Would you like me to explain what these mean?", time: 'Just now' },
    { id: 2, type: 'user', text: "What does low haemoglobin mean?", time: 'Just now' },
    { id: 3, type: 'bot', text: "Haemoglobin carries oxygen in your blood. Your level of 9.2 g/dL is significantly below the normal range (13.5–17.5 g/dL for males). This is a common indicator of anaemia, which can cause fatigue, breathlessness and pale skin.", time: 'Just now' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;
    
    const newUserMsg = { id: Date.now(), type: 'user', text, time: 'Just now' };
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const reply = aiReplies[text] || generateReply(text);
      setMessages(prev => [...prev, { id: Date.now(), type: 'bot', text: reply, time: 'Just now' }]);
    }, 1200);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend(inputValue);
  };

  return (
    <div className="max-w-[1100px] mx-auto p-8 flex-1 w-full">
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <button className="btn btn-ghost btn-sm pl-0 mb-2" onClick={() => navigate('/history')}>
            ← Back to History
          </button>
          <div className="report-meta">
            <h2 className="text-[1.5rem] font-serif mb-1">Complete Blood Count (CBC)</h2>
            <p className="text-text-secondary text-[0.875rem]">Dr. Meera Patel · City Diagnostics Lab · 12 April 2025 · Patient: Aarav Sharma, 26 M</p>
          </div>
        </div>
        <div className="flex gap-3 flex-wrap">
          <button className="btn btn-outline btn-sm">Download PDF</button>
          <button className="btn btn-primary btn-sm" onClick={openUpload}>Upload New</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
        <div className="flex flex-col gap-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="card text-center p-6">
              <div className="text-[2rem] font-semibold text-danger">3</div>
              <div className="text-[0.8rem] text-text-muted">Abnormal Values</div>
            </div>
            <div className="card text-center p-6">
              <div className="text-[2rem] font-semibold text-warn">2</div>
              <div className="text-[0.8rem] text-text-muted">Borderline Values</div>
            </div>
            <div className="card text-center p-6">
              <div className="text-[2rem] font-semibold text-success">9</div>
              <div className="text-[0.8rem] text-text-muted">Normal Values</div>
            </div>
          </div>

          {/* Test Results Table */}
          <div className="card p-0 overflow-hidden">
            <div className="px-6 py-5 border-b border-border flex items-center justify-between">
              <h3 className="font-sans text-base font-semibold m-0">Test Results</h3>
              <span className="text-[0.8rem] text-text-muted">14 parameters</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left px-4 py-2.5 text-[0.8rem] font-semibold uppercase tracking-wide text-text-muted border-b-2 border-border bg-bg">Parameter</th>
                    <th className="text-left px-4 py-2.5 text-[0.8rem] font-semibold uppercase tracking-wide text-text-muted border-b-2 border-border bg-bg">Your Value</th>
                    <th className="text-left px-4 py-2.5 text-[0.8rem] font-semibold uppercase tracking-wide text-text-muted border-b-2 border-border bg-bg">Normal Range</th>
                    <th className="text-left px-4 py-2.5 text-[0.8rem] font-semibold uppercase tracking-wide text-text-muted border-b-2 border-border bg-bg">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Haemoglobin', sub: 'HGB', val: '9.2 g/dL', percent: '40%', status: 'high', range: '13.5–17.5 g/dL', badge: 'High Risk', badgeClass: 'badge-high' },
                    { name: 'RBC Count', sub: 'RBC', val: '3.8 M/μL', percent: '55%', status: 'borderline', range: '4.5–5.9 M/μL', badge: 'Borderline', badgeClass: 'badge-borderline' },
                    { name: 'WBC Count', sub: 'WBC', val: '7,200 /μL', percent: '72%', status: 'normal', range: '4,500–11,000 /μL', badge: 'Normal', badgeClass: 'badge-normal' },
                    { name: 'Platelets', sub: 'PLT', val: '215 × 10³/μL', percent: '68%', status: 'normal', range: '150–400 × 10³/μL', badge: 'Normal', badgeClass: 'badge-normal' },
                    { name: 'Hematocrit', sub: 'HCT', val: '28%', percent: '38%', status: 'high', range: '41–53%', badge: 'High Risk', badgeClass: 'badge-high' },
                    { name: 'MCV', sub: 'Mean Corp. Vol.', val: '72 fL', percent: '50%', status: 'borderline', range: '80–100 fL', badge: 'Borderline', badgeClass: 'badge-borderline' },
                    { name: 'MCH', sub: '', val: '24 pg', percent: '35%', status: 'high', range: '27–33 pg', badge: 'High Risk', badgeClass: 'badge-high' },
                    { name: 'Neutrophils', sub: '', val: '62%', percent: '74%', status: 'normal', range: '50–70%', badge: 'Normal', badgeClass: 'badge-normal' },
                    { name: 'Lymphocytes', sub: '', val: '30%', percent: '80%', status: 'normal', range: '20–40%', badge: 'Normal', badgeClass: 'badge-normal' }
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-bg group">
                      <td className="px-4 py-3 border-b border-border text-[0.9rem] align-middle group-last:border-0">
                        <strong>{row.name}</strong>
                        {row.sub && <><br/><span className="text-[0.75rem] text-text-muted">{row.sub}</span></>}
                      </td>
                      <td className="px-4 py-3 border-b border-border text-[0.9rem] align-middle group-last:border-0">
                        {row.val}
                        <div className="h-1.5 bg-border rounded-full mt-1 overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-300 ${row.status === 'high' ? 'bg-danger' : row.status === 'borderline' ? 'bg-warn' : 'bg-success'}`} style={{width: row.percent}}></div>
                        </div>
                      </td>
                      <td className="px-4 py-3 border-b border-border text-[0.9rem] align-middle group-last:border-0">{row.range}</td>
                      <td className="px-4 py-3 border-b border-border text-[0.9rem] align-middle group-last:border-0"><span className={`badge ${row.badgeClass}`}>{row.badge}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Insights */}
          <div className="card">
            <h3 className="font-sans text-base font-semibold mb-5 m-0">AI Health Insights</h3>
            <div className="p-5 rounded-xl border-l-4 border-danger bg-danger-bg mb-3">
              <h4 className="font-sans text-[0.875rem] font-semibold mb-1 text-danger">⚠️ Possible Iron Deficiency Anaemia</h4>
              <p className="text-[0.825rem] text-text-secondary leading-relaxed m-0">Low haemoglobin (9.2 g/dL), low MCV (72 fL) and low MCH (24 pg) together suggest iron deficiency anaemia. Please consult your physician for further evaluation including serum ferritin and iron studies.</p>
            </div>
            <div className="p-5 rounded-xl border-l-4 border-warn bg-warn-bg mb-3">
              <h4 className="font-sans text-[0.875rem] font-semibold mb-1 text-warn">📊 Low RBC Count — Monitor Closely</h4>
              <p className="text-[0.825rem] text-text-secondary leading-relaxed m-0">Your red blood cell count at 3.8 M/μL is slightly below the normal range. This may be related to the anaemia pattern observed. Track this with a follow-up in 4–6 weeks.</p>
            </div>
            <div className="p-5 rounded-xl border-l-4 border-success bg-success-bg mb-3">
              <h4 className="font-sans text-[0.875rem] font-semibold mb-1 text-success">✅ White Blood Cells & Platelets — Normal</h4>
              <p className="text-[0.825rem] text-text-secondary leading-relaxed m-0">Your WBC count and platelet count are within the healthy range, suggesting no active infection or clotting issues at this time.</p>
            </div>
            <div className="p-5 rounded-xl border-l-4 border-blue bg-blue-light mb-3">
              <h4 className="font-sans text-[0.875rem] font-semibold mb-1 text-blue">💡 Recommendation</h4>
              <p className="text-[0.825rem] text-text-secondary leading-relaxed m-0">Consider dietary changes to increase iron intake — leafy greens, legumes, red meat. Your doctor may prescribe iron supplements. A repeat CBC in 8 weeks is recommended.</p>
            </div>
          </div>
        </div>

        {/* CHATBOT */}
        <div className="bg-white rounded-xl border border-border flex flex-col h-[600px] shadow-sm sticky top-20">
          <div className="px-6 py-5 border-b border-border flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-blue flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
            </div>
            <div>
              <h4 className="text-[0.9rem] font-semibold font-sans m-0">MediBot AI</h4>
              <p className="text-[0.75rem] text-text-muted m-0">Analysing your CBC report</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-success ml-auto"></div>
          </div>
          
          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
            {messages.map(msg => (
              <div key={msg.id} className={`max-w-[80%] px-3.5 py-2.5 rounded-xl text-[0.875rem] leading-relaxed ${msg.type === 'bot' ? 'bg-bg text-text rounded-bl-sm self-start' : 'bg-blue text-white rounded-br-sm self-end'}`}>
                {msg.text}
                <div className={`text-[0.7rem] mt-0.5 ${msg.type === 'bot' ? 'text-text-muted' : 'text-white/70'}`}>{msg.time}</div>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-1 px-3.5 py-2.5 bg-bg rounded-xl rounded-bl-sm self-start w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce" style={{animationDelay: '0.1s'}}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce" style={{animationDelay: '0.2s'}}></span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          <div className="px-5 py-2">
            <div className="flex gap-1.5 flex-wrap">
              <button className="btn btn-outline btn-sm py-1.5" onClick={() => handleSend("Should I be worried?")}>Should I be worried?</button>
              <button className="btn btn-outline btn-sm py-1.5" onClick={() => handleSend("What foods help increase haemoglobin?")}>Foods to improve?</button>
              <button className="btn btn-outline btn-sm py-1.5" onClick={() => handleSend("Do I need to see a doctor urgently?")}>See doctor now?</button>
            </div>
          </div>
          
          <div className="px-5 py-4 border-t border-border flex gap-2">
            <input 
              type="text" 
              className="flex-1 px-3.5 py-2.5 border-[1.5px] border-solid border-border rounded-full text-[0.875rem] font-sans bg-bg transition-colors focus:outline-none focus:border-blue" 
              placeholder="Ask about your report…" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button className="w-10 h-10 rounded-full bg-blue border-none cursor-pointer flex items-center justify-center transition-colors hover:bg-blue-dark shrink-0" onClick={() => handleSend(inputValue)}>
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
