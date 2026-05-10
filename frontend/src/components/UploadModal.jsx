import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UploadModal({ isOpen, onClose, onUploadStart }) {
  const [fileName, setFileName] = useState('');
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = () => {
    onClose();
    onUploadStart();
  };

  return (
    <div className="modal-overlay fixed inset-0 bg-black/45 z-[1000] flex items-center justify-center opacity-100 pointer-events-auto transition-opacity duration-250">
      <div className="modal bg-surface rounded-2xl w-[min(560px,90vw)] max-h-[85vh] overflow-y-auto p-8 shadow-lg transform translate-y-0 transition-transform duration-250">
        <div className="modal-header flex justify-between items-center mb-6">
          <h3 className="modal-title text-[1.25rem] font-medium">Upload Medical Report</h3>
          <button className="modal-close bg-bg border-none w-8 h-8 rounded-lg cursor-pointer text-[1.1rem] text-text-secondary transition-colors hover:bg-border" onClick={onClose}>✕</button>
        </div>
        
        <div className="upload-zone" onClick={() => document.getElementById('file-input').click()}>
          <div className="upload-icon text-3xl mb-2">📄</div>
          <div className="upload-text text-text-secondary text-[0.9rem]"><strong>Click to upload</strong> or drag and drop</div>
          <div className="upload-text mt-1 text-[0.8rem] text-text-secondary">PDF, JPG, PNG up to 20 MB</div>
          <input type="file" id="file-input" accept=".pdf,.jpg,.png" className="hidden" onChange={handleFileChange}/>
        </div>
        
        {fileName && (
          <div id="file-preview" className="mt-3 px-3.5 py-2.5 bg-blue-light rounded-[10px] flex items-center gap-2.5">
            <span>📄</span>
            <span id="file-name" className="text-[0.875rem] text-blue font-medium">{fileName}</span>
          </div>
        )}
        
        <div className="mt-5">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Patient Name <span>*</span></label>
              <input type="text" className="form-input" defaultValue="Aarav Sharma"/>
            </div>
            <div className="form-group">
              <label className="form-label">Age <span>*</span></label>
              <input type="number" className="form-input" placeholder="26"/>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Doctor Name</label>
              <input type="text" className="form-input" placeholder="Dr. Meera Patel"/>
            </div>
            <div className="form-group">
              <label className="form-label">Lab / Hospital</label>
              <input type="text" className="form-input" placeholder="City Diagnostics"/>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Report Type</label>
              <select className="form-input">
                <option>Complete Blood Count (CBC)</option>
                <option>Lipid Profile</option>
                <option>Thyroid Function Test</option>
                <option>HbA1c / Diabetes</option>
                <option>Kidney Function Test</option>
                <option>Liver Function Test</option>
                <option>Vitamin Panel</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Report Date</label>
              <input type="date" className="form-input"/>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Additional Notes</label>
            <textarea className="form-input" rows="2" placeholder="Any symptoms, medications or context…" style={{resize: 'vertical'}}></textarea>
          </div>
        </div>
        
        <div className="flex gap-3 justify-end mt-6">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            <span id="submit-label">Analyse Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}
