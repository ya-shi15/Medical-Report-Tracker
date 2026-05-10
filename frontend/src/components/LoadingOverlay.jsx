import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoadingOverlay({ isProcessing, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [label, setLabel] = useState('Uploading…');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isProcessing) {
      setProgress(0);
      setLabel('Uploading…');
      return;
    }

    const steps = [
      [15, 'Uploading PDF…'],
      [35, 'Extracting test data…'],
      [55, 'Mapping values to thresholds…'],
      [75, 'Generating AI insights…'],
      [95, 'Preparing your report…'],
      [100, 'Done!']
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i >= steps.length) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
          navigate('/report');
        }, 400);
        return;
      }
      setProgress(steps[i][0]);
      setLabel(steps[i][1]);
      i++;
    }, 600);

    return () => clearInterval(interval);
  }, [isProcessing, navigate, onComplete]);

  if (!isProcessing) return null;

  return (
    <div className="modal-overlay fixed inset-0 bg-black/45 z-[1000] flex items-center justify-center opacity-100 pointer-events-auto transition-opacity duration-250">
      <div className="modal bg-surface rounded-2xl w-[min(560px,90vw)] max-h-[85vh] overflow-y-auto p-8 shadow-lg transform translate-y-0 text-center px-8 py-12 max-w-[380px]">
        <div className="w-16 h-16 rounded-full bg-blue-light flex items-center justify-center mx-auto mb-6 text-3xl">🤖</div>
        <h3 className="text-xl mb-3 font-serif">Analysing your report…</h3>
        <p className="text-text-secondary text-sm mb-6">Our AI is extracting data, checking values against medical thresholds and generating insights for you.</p>
        
        <div className="bg-bg rounded-lg h-2 overflow-hidden mb-2">
          <div className="h-full bg-blue rounded-lg transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="text-xs text-text-muted">{label}</div>
      </div>
    </div>
  );
}
