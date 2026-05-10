import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const historyData = [
  {
    id: 1,
    month: 'April 2025',
    items: [
      { id: 101, type: 'blood', icon: '🩸', title: 'Complete Blood Count (CBC)', sub: 'Dr. Meera Patel · City Diagnostics Lab', date: '12 Apr 2025, 10:30 AM', badgeText: '3 Abnormal', badgeClass: 'badge-high' },
      { id: 102, type: 'thyroid', icon: '🦋', title: 'Thyroid Function Test (TFT)', sub: 'Dr. Rajesh Kumar · Apollo Diagnostics', date: '5 Apr 2025, 9:00 AM', badgeText: 'All Normal', badgeClass: 'badge-normal' }
    ]
  },
  {
    id: 2,
    month: 'March 2025',
    items: [
      { id: 201, type: 'diabetes', icon: '💉', title: 'HbA1c & Fasting Glucose', sub: 'Dr. Sunita Rao · Lal PathLabs', date: '22 Mar 2025, 8:45 AM', badgeText: '1 Borderline', badgeClass: 'badge-borderline' },
      { id: 202, type: 'lipid', icon: '💛', title: 'Lipid Profile', sub: 'Dr. Meera Patel · SRL Diagnostics', date: '15 Mar 2025, 7:30 AM', badgeText: '2 Abnormal', badgeClass: 'badge-high' },
      { id: 203, type: 'cbc', icon: '🧬', title: 'Vitamin D3 & B12 Panel', sub: 'Dr. Arjun Gupta · Metropolis Lab', date: '8 Mar 2025, 11:00 AM', badgeText: '2 Abnormal', badgeClass: 'badge-high' }
    ]
  },
  {
    id: 3,
    month: 'January 2025',
    items: [
      { id: 301, type: 'cbc', icon: '🔬', title: 'Kidney Function Test (KFT)', sub: 'Dr. Sunita Rao · City Diagnostics Lab', date: '18 Jan 2025, 10:00 AM', badgeText: 'All Normal', badgeClass: 'badge-normal' }
    ]
  }
];

export default function History({ openUpload }) {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const getIconClass = (type) => {
    switch (type) {
      case 'blood': return 'bg-[#fee2e2] text-[#dc2626]';
      case 'cbc': return 'bg-[#dbeafe] text-[#2563eb]';
      case 'thyroid': return 'bg-[#fef3c7] text-[#d97706]';
      case 'diabetes': return 'bg-[#dcfce7] text-[#16a34a]';
      case 'lipid': return 'bg-[#f3e8ff] text-[#7c3aed]';
      default: return 'bg-bg text-text-secondary';
    }
  };

  const filteredData = historyData.map(group => {
    const items = group.items.filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.sub.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return { ...group, items };
  }).filter(group => group.items.length > 0);

  return (
    <div className="max-w-[900px] mx-auto p-8 flex-1 w-full">
      <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-[1.75rem] font-serif">Report History</h2>
          <p className="text-text-secondary text-sm mt-1">All your uploaded medical reports</p>
        </div>
        <button className="btn btn-primary" onClick={openUpload}>
          <span className="flex items-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
            New Report
          </span>
        </button>
      </div>

      <div className="relative mb-8">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted">
          <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </span>
        <input 
          type="text" 
          placeholder="Search by test name, doctor, or date…" 
          className="w-full py-3 pr-4 pl-11 border-[1.5px] border-solid border-border rounded-xl text-[0.95rem] font-sans bg-white focus:outline-none focus:border-blue transition-colors"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div>
        {filteredData.length === 0 ? (
          <div className="text-center py-12 text-text-secondary">No reports found matching your search.</div>
        ) : (
          filteredData.map(group => (
            <div key={group.id} className="mb-8">
              <div className="text-[0.8rem] font-semibold uppercase tracking-wide text-text-muted py-2 border-b border-border mb-3">
                {group.month}
              </div>
              {group.items.map(item => (
                <div 
                  key={item.id} 
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border mb-2 cursor-pointer transition-all hover:border-blue-mid hover:shadow"
                  onClick={() => navigate('/report')}
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-xl ${getIconClass(item.type)}`}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-[0.95rem] mb-0.5">{item.title}</div>
                    <div className="text-[0.8rem] text-text-secondary">{item.sub}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[0.75rem] text-text-muted mb-1">{item.date}</div>
                    <span className={`badge ${item.badgeClass} text-[0.75rem]`}>{item.badgeText}</span>
                  </div>
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
