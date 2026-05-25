import { useNavigate } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';

export default function Home({ openUpload }) {

  const navigate = useNavigate();

  const handleProtectedAction = () => {

    const loggedIn = isAuthenticated();

    if (!loggedIn) {

      navigate('/auth');

      return;
    }

    openUpload();
  };

  const handleHistory = () => {

    const loggedIn = isAuthenticated();

    if (!loggedIn) {

      navigate('/auth');

      return;
    }

    navigate('/history');
  };

  return (
    <div className="flex-1 flex flex-col">

      <div className="bg-gradient-to-br from-blue-dark via-[#1a6fbf] via-60% to-[#2d8ef5] px-8 py-24 text-center relative overflow-hidden">

        <div className="absolute -top-[80px] -right-[80px] w-[320px] h-[320px] rounded-full bg-white/5 pointer-events-none"></div>

        <div className="absolute -bottom-[60px] -left-[60px] w-[240px] h-[240px] rounded-full bg-white/5 pointer-events-none"></div>

        <div className="relative z-10 max-w-[700px] mx-auto">

          <div className="inline-flex items-center gap-1.5 bg-white/15 text-white px-4 py-1.5 rounded-full text-[0.8rem] font-medium mb-6 backdrop-blur-[8px]">

            <svg width="14" height="14" viewBox="0 0 24 24" className="fill-current">
              <path d="M12 2L13.09 8.26L19 9L13.09 9.74L12 16L10.91 9.74L5 9L10.91 8.26L12 2z"/>
            </svg>

            AI-Powered Medical Analysis

          </div>

          <h1 className="text-[2rem] md:text-[3rem] text-white font-normal leading-[1.2] mb-4">

            Understand your health reports with{' '}

            <em className="not-italic text-[#93c5fd]">
              AI precision
            </em>

          </h1>

          <p className="text-white/80 text-[1.1rem] leading-relaxed mb-10">

            Upload medical PDFs and get instant analysis, highlighted abnormal values, risk insights and an intelligent chatbot to answer all your questions.

          </p>

          <div className="flex flex-wrap gap-4 justify-center">

            <button
              className="btn-white"
              onClick={handleProtectedAction}
            >
              Upload Report
            </button>

            <button
              className="btn-glass"
              onClick={handleHistory}
            >
              View History
            </button>

          </div>

        </div>

      </div>

      <div className="max-w-[1100px] mx-auto px-8 py-16 w-full">

        <div className="text-center mb-12">

          <div className="inline-block bg-blue-light text-blue px-3.5 py-1 rounded-full text-[0.8rem] font-semibold tracking-wide uppercase mb-4">

            How It Works

          </div>

          <h2 className="text-[2rem] text-text font-serif">

            Three simple steps to health clarity

          </h2>

          <p className="text-text-secondary text-base mt-2 max-w-[500px] mx-auto">

            From upload to understanding in under a minute

          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 relative">

          <div className="step-card bg-surface rounded-xl border border-border p-8 text-center relative transition-shadow hover:shadow-lg">

            <div className="hidden md:block absolute top-10 -right-4 w-8 h-[2px] bg-border-dark z-0"></div>

            <div className="w-12 h-12 rounded-full bg-blue-light text-blue text-[1.2rem] font-semibold flex items-center justify-center mx-auto mb-4 relative z-10">

              1

            </div>

            <div className="text-[2rem] mb-3">
              📤
            </div>

            <div className="font-sans text-base font-semibold mb-2">

              Upload Your Report

            </div>

            <div className="text-[0.875rem] text-text-secondary leading-relaxed">

              Upload any medical PDF — blood tests, imaging reports, lab results. We accept all major formats.

            </div>

          </div>

          <div className="step-card bg-surface rounded-xl border border-border p-8 text-center relative transition-shadow hover:shadow-lg">

            <div className="hidden md:block absolute top-10 -right-4 w-8 h-[2px] bg-border-dark z-0"></div>

            <div className="w-12 h-12 rounded-full bg-blue-light text-blue text-[1.2rem] font-semibold flex items-center justify-center mx-auto mb-4 relative z-10">

              2

            </div>

            <div className="text-[2rem] mb-3">
              🤖
            </div>

            <div className="font-sans text-base font-semibold mb-2">

              AI Analysis

            </div>

            <div className="text-[0.875rem] text-text-secondary leading-relaxed">

              Our AI extracts key data, flags abnormal values and maps results against established medical thresholds.

            </div>

          </div>

          <div className="step-card bg-surface rounded-xl border border-border p-8 text-center relative transition-shadow hover:shadow-lg">

            <div className="w-12 h-12 rounded-full bg-blue-light text-blue text-[1.2rem] font-semibold flex items-center justify-center mx-auto mb-4 relative z-10">

              3

            </div>

            <div className="text-[2rem] mb-3">
              💬
            </div>

            <div className="font-sans text-base font-semibold mb-2">

              Get Insights

            </div>

            <div className="text-[0.875rem] text-text-secondary leading-relaxed">

              View detailed analysis, potential risks and ask our AI chatbot specific questions about your report.

            </div>

          </div>

        </div>

        <div className="bg-white rounded-2xl border border-border p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">

          <div className="bg-gradient-to-br from-blue-light to-[#ddeeff] rounded-xl h-[280px] flex items-center justify-center">

            <div className="text-[5rem]">
              🏥
            </div>

          </div>

          <div>

            <div className="text-blue text-[0.8rem] font-semibold uppercase tracking-wide mb-3">

              About MediTrack AI

            </div>

            <h2 className="text-[1.75rem] mb-4 leading-snug font-serif">

              Bridging the gap between data and understanding

            </h2>

            <p className="text-text-secondary leading-[1.8] mb-4 text-[0.95rem]">

              Medical reports contain vital information, yet most patients leave clinics confused by jargon and complex numbers.

            </p>

            <p className="text-text-secondary leading-[1.8] mb-4 text-[0.95rem]">

              We use advanced AI to parse your reports, highlight what matters, and explain results in plain language.

            </p>

            <div className="grid grid-cols-3 gap-4 mt-6">

              <div className="text-center p-4 bg-bg rounded-xl">

                <div className="text-[1.75rem] font-semibold text-blue font-serif">
                  50+
                </div>

                <div className="text-[0.75rem] text-text-muted mt-0.5">

                  Test types

                </div>

              </div>

              <div className="text-center p-4 bg-bg rounded-xl">

                <div className="text-[1.75rem] font-semibold text-blue font-serif">
                  99%
                </div>

                <div className="text-[0.75rem] text-text-muted mt-0.5">

                  Accuracy

                </div>

              </div>

              <div className="text-center p-4 bg-bg rounded-xl">

                <div className="text-[1.75rem] font-semibold text-blue font-serif">
                  60s
                </div>

                <div className="text-[0.75rem] text-text-muted mt-0.5">

                  Analysis time

                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="bg-gradient-to-br from-blue-dark to-blue rounded-2xl p-8 md:p-12 text-center text-white mb-12">

          <h2 className="text-[2rem] mb-3 text-white font-serif">

            Ready to understand your health?

          </h2>

          <p className="opacity-80 text-base mb-8">

            Upload your first report for free — no credit card required

          </p>

          <div className="flex flex-wrap gap-4 justify-center">

            <button
              className="btn-white"
              onClick={handleProtectedAction}
            >
              Upload New Report
            </button>

            <button
              className="btn-glass"
              onClick={handleProtectedAction}
            >

              <span className="flex items-center gap-1.5">

                <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>

                Add Another Report

              </span>

            </button>

          </div>

        </div>

      </div>

    </div>
  );
}