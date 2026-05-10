import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [toggles, setToggles] = useState({
    email: true,
    reminders: true,
    weekly: false,
    twoFactor: false
  });
  const navigate = useNavigate();

  const handleToggle = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-[800px] mx-auto p-8 flex-1 w-full">
      <div className="bg-gradient-to-br from-blue-dark to-blue rounded-2xl p-10 text-white mb-8 flex flex-col sm:flex-row items-center gap-8">
        <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-[2rem] font-semibold text-white border-4 border-solid border-white/30 shrink-0">
          AS
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-[1.5rem] font-serif font-normal text-white mb-1">Aarav Sharma</h2>
          <p className="opacity-80 text-[0.9rem]">aarav.sharma@gmail.com</p>
          <div className="bg-white/15 text-white px-3 py-1 rounded-full text-[0.75rem] inline-block mt-2">
            Member since January 2025
          </div>
        </div>
        <div className="sm:ml-auto flex flex-col gap-2 items-end">
          <div className="bg-white/15 text-white px-4 py-2 rounded-xl text-[0.875rem] text-center">
            <div className="text-[1.5rem] font-semibold">6</div>
            <div className="opacity-80 text-[0.75rem]">Reports</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Personal Info */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="px-6 py-5 border-b border-border flex items-center justify-between">
            <h3 className="font-sans text-[0.95rem] font-semibold m-0">Personal Information</h3>
            {!isEditing && (
              <button className="btn btn-outline btn-sm" onClick={() => setIsEditing(true)}>Edit</button>
            )}
          </div>
          <div className="p-6">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input type="text" className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none' : ''}`} defaultValue="Aarav" readOnly={!isEditing} />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input type="text" className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none' : ''}`} defaultValue="Sharma" readOnly={!isEditing} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <input type="date" className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none' : ''}`} defaultValue="1999-07-15" readOnly={!isEditing} />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none appearance-none' : ''}`} disabled={!isEditing} defaultValue="Male">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none' : ''}`} defaultValue="aarav.sharma@gmail.com" readOnly={!isEditing} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input type="tel" className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none' : ''}`} defaultValue="+91 98765 43210" readOnly={!isEditing} />
            </div>
            {isEditing && (
              <div className="flex gap-3 mt-2">
                <button className="btn btn-primary btn-sm" onClick={() => setIsEditing(false)}>Save Changes</button>
                <button className="btn btn-ghost btn-sm" onClick={() => setIsEditing(false)}>Cancel</button>
              </div>
            )}
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="px-6 py-5 border-b border-border">
            <h3 className="font-sans text-[0.95rem] font-semibold m-0">Security</h3>
          </div>
          <div className="p-6">
            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input type="password" className="form-input" placeholder="Enter current password"/>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input type="password" className="form-input" placeholder="Min. 8 characters"/>
              </div>
              <div className="form-group">
                <label className="form-label">Confirm New Password</label>
                <input type="password" className="form-input" placeholder="Repeat new password"/>
              </div>
            </div>
            <button className="btn btn-primary btn-sm">Update Password</button>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="px-6 py-5 border-b border-border">
            <h3 className="font-sans text-[0.95rem] font-semibold m-0">Preferences & Notifications</h3>
          </div>
          <div className="p-6 pt-2">
            {[
              { id: 'email', icon: '📧', label: 'Email Notifications', desc: 'Get alerts when report analysis is complete' },
              { id: 'reminders', icon: '🔔', label: 'Follow-up Reminders', desc: 'Remind me to take follow-up tests' },
              { id: 'weekly', icon: '📊', label: 'Weekly Health Summary', desc: 'Receive weekly email with health trends' },
              { id: 'twoFactor', icon: '🔒', label: 'Two-Factor Authentication', desc: 'Add an extra layer of security' }
            ].map(item => (
              <div key={item.id} className="flex items-center justify-between py-3.5 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-bg flex items-center justify-center text-base">{item.icon}</div>
                  <div>
                    <div className="text-[0.9rem] font-medium">{item.label}</div>
                    <div className="text-[0.775rem] text-text-muted">{item.desc}</div>
                  </div>
                </div>
                <div 
                  className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors duration-200 ${toggles[item.id] ? 'bg-blue' : 'bg-border'}`}
                  onClick={() => handleToggle(item.id)}
                >
                  <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${toggles[item.id] ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-xl border border-[#fee2e2] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#fee2e2] bg-[#fff5f5]">
            <h3 className="font-sans text-[0.95rem] font-semibold m-0 text-danger">Account</h3>
          </div>
          <div className="p-6">
            <div className="flex flex-wrap gap-4">
              <button className="btn btn-danger" onClick={() => navigate('/auth')}>Log Out</button>
              <button className="btn btn-outline btn-sm text-danger border-danger hover:bg-danger-bg">Delete Account</button>
            </div>
            <p className="text-[0.8rem] text-text-muted mt-3">Deleting your account will permanently remove all reports and data. This cannot be undone.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
