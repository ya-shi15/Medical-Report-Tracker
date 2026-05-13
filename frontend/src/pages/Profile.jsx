import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { clearAuth } from '../utils/auth';

export default function Profile() {

  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [user, setUser] = useState(null);

  const [reminders, setReminders] = useState([]);

  const [reportCount, setReportCount] = useState(0);

  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });


  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    date_of_birth: '',
    gender: '',
    email: '',
    phone: '',
  });

  const [reminderForm, setReminderForm] = useState({
    type: 'test',
    title: '',
    remind_at: '',
    notes: '',
  });

  useEffect(() => {

    const loadProfile = async () => {

      try {

        const [
          profileRes,
          reportsRes,
          reminderRes
        ] = await Promise.all([
          API.get('/users/profile'),
          API.get('/reports'),
          API.get('/reminders/upcoming'),
        ]);

        const userData = profileRes.data.user;

        setUser(userData);

        setFormData({
          first_name: userData.first_name || '',
          last_name: userData.last_name || '',
          date_of_birth: userData.date_of_birth
            ? userData.date_of_birth.split('T')[0]
            : '',
          gender: userData.gender || '',
          email: userData.email || '',
          phone: userData.phone || '',
        });

        const preferences = profileRes.data.preferences;

        if (preferences) {

          setToggles({
            email: preferences.email_notifications,
            reminders: preferences.followup_reminders,
            weekly: preferences.weekly_summary,
            twoFactor: preferences.two_factor_auth,
          });
        }

        setReportCount(
          reportsRes.data?.reports?.length || 0
        );

        setReminders(
          reminderRes.data?.reminders || []
        );

      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();

  }, []);

  const saveProfile = async () => {

    try {

      setSaving(true);

      await API.put('/users/profile', {
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone: formData.phone,
        date_of_birth: formData.date_of_birth,
        gender: formData.gender,
      });

      setIsEditing(false);

    } catch (err) {
      console.log(err);
    } finally {
      setSaving(false);
    }
  };

  const updatePassword = async () => {

    if (
      passwordData.new_password !==
      passwordData.confirm_password
    ) {
      alert('Passwords do not match');
      return;
    }

    try {

      await API.put('/users/password', {
        current_password:
          passwordData.current_password,
        new_password:
          passwordData.new_password,
      });

      alert('Password updated');

      setPasswordData({
        current_password: '',
        new_password: '',
        confirm_password: '',
      });

    } catch (err) {
      console.log(err);
      alert(
        err.response?.data?.message ||
        'Failed to update password'
      );
    }
  };

  const createReminder = async () => {

    try {

      const response = await API.post(
        '/reminders',
        reminderForm
      );

      setReminders(prev => [
        ...prev,
        response.data.reminder
      ]);

      setReminderForm({
        type: 'test',
        title: '',
        remind_at: '',
        notes: '',
      });

    } catch (err) {
      console.log(err);
    }
  };

  const deleteReminder = async (id) => {

    try {

      await API.delete(`/reminders/${id}`);

      setReminders(prev =>
        prev.filter(r => r._id !== id)
      );

    } catch (err) {
      console.log(err);
    }
  };

  const logout = () => {

    clearAuth();

    navigate('/auth');
  };

  const deleteAccount = async () => {

    const confirmDelete = window.confirm(
      'Delete your account permanently?'
    );

    if (!confirmDelete) return;

    try {

      await API.delete('/users/account');

      clearAuth();

      navigate('/auth');

    } catch (err) {
      console.log(err);
    }
  };

  if (loading) {

    return (
      <div className="flex items-center justify-center h-[80vh]">
        Loading Profile...
      </div>
    );
  }

  return (
    <div className="max-w-[800px] mx-auto p-8 flex-1 w-full">

      <div className="bg-gradient-to-br from-blue-dark to-blue rounded-2xl p-10 text-white mb-8 flex flex-col sm:flex-row items-center gap-8">

        <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-[2rem] font-semibold text-white border-4 border-solid border-white/30 shrink-0">

          {user?.first_name?.charAt(0)}
          {user?.last_name?.charAt(0)}

        </div>

        <div className="text-center sm:text-left">

          <h2 className="text-[1.5rem] font-serif font-normal text-white mb-1">
            {user?.full_name}
          </h2>

          <p className="opacity-80 text-[0.9rem]">
            {user?.email}
          </p>

          <div className="bg-white/15 text-white px-3 py-1 rounded-full text-[0.75rem] inline-block mt-2">

            Member since {' '}

            {new Date(
              user?.created_at
            ).toLocaleDateString(
              'en-IN',
              {
                month: 'long',
                year: 'numeric',
              }
            )}

          </div>

        </div>

        <div className="sm:ml-auto flex flex-col gap-2 items-end">

          <div className="bg-white/15 text-white px-4 py-2 rounded-xl text-[0.875rem] text-center">

            <div className="text-[1.5rem] font-semibold">
              {reportCount}
            </div>

            <div className="opacity-80 text-[0.75rem]">
              Reports
            </div>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-6">

        <div className="bg-white rounded-xl border border-border overflow-hidden">

          <div className="px-6 py-5 border-b border-border flex items-center justify-between">

            <h3 className="font-sans text-[0.95rem] font-semibold m-0">
              Personal Information
            </h3>

            {!isEditing && (
              <button
                className="btn btn-outline btn-sm"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </button>
            )}

          </div>

          <div className="p-6">

            <div className="form-row">

              <div className="form-group">

                <label className="form-label">
                  First Name
                </label>

                <input
                  type="text"
                  className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none' : ''}`}
                  value={formData.first_name}
                  readOnly={!isEditing}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      first_name: e.target.value,
                    })
                  }
                />

              </div>

              <div className="form-group">

                <label className="form-label">
                  Last Name
                </label>

                <input
                  type="text"
                  className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none' : ''}`}
                  value={formData.last_name}
                  readOnly={!isEditing}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      last_name: e.target.value,
                    })
                  }
                />

              </div>

            </div>

            <div className="form-row">

              <div className="form-group">

                <label className="form-label">
                  Date of Birth
                </label>

                <input
                  type="date"
                  className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none' : ''}`}
                  value={formData.date_of_birth}
                  readOnly={!isEditing}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      date_of_birth: e.target.value,
                    })
                  }
                />

              </div>

              <div className="form-group">

                <label className="form-label">
                  Gender
                </label>

                <select
                  className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none appearance-none' : ''}`}
                  disabled={!isEditing}
                  value={formData.gender}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      gender: e.target.value,
                    })
                  }
                >

                  <option value="male">
                    Male
                  </option>

                  <option value="female">
                    Female
                  </option>

                  <option value="other">
                    Other
                  </option>

                </select>

              </div>

            </div>

            <div className="form-group">

              <label className="form-label">
                Email Address
              </label>

              <input
                type="email"
                className="form-input bg-transparent border-transparent px-0 shadow-none"
                value={formData.email}
                readOnly
              />

            </div>

            <div className="form-group">

              <label className="form-label">
                Phone Number
              </label>

              <input
                type="tel"
                className={`form-input ${!isEditing ? 'bg-transparent border-transparent px-0 shadow-none' : ''}`}
                value={formData.phone}
                readOnly={!isEditing}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: e.target.value,
                  })
                }
              />

            </div>

            {isEditing && (

              <div className="flex gap-3 mt-2">

                <button
                  className="btn btn-primary btn-sm"
                  onClick={saveProfile}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>

                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>

              </div>
            )}

          </div>

        </div>

        <div className="bg-white rounded-xl border border-border overflow-hidden">

          <div className="px-6 py-5 border-b border-border">

            <h3 className="font-sans text-[0.95rem] font-semibold m-0">
              Security
            </h3>

          </div>

          <div className="p-6">

            <div className="form-group">

              <label className="form-label">
                Current Password
              </label>

              <input
                type="password"
                className="form-input"
                value={passwordData.current_password}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    current_password: e.target.value,
                  })
                }
              />

            </div>

            <div className="form-row">

              <div className="form-group">

                <label className="form-label">
                  New Password
                </label>

                <input
                  type="password"
                  className="form-input"
                  value={passwordData.new_password}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      new_password: e.target.value,
                    })
                  }
                />

              </div>

              <div className="form-group">

                <label className="form-label">
                  Confirm New Password
                </label>

                <input
                  type="password"
                  className="form-input"
                  value={passwordData.confirm_password}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirm_password: e.target.value,
                    })
                  }
                />

              </div>

            </div>

            <button
              className="btn btn-primary btn-sm"
              onClick={updatePassword}
            >
              Update Password
            </button>

          </div>

        </div>

        <div className="bg-white rounded-xl border border-border overflow-hidden">

          <div className="px-6 py-5 border-b border-border">

            <h3 className="font-sans text-[0.95rem] font-semibold m-0">
              Upcoming Reminders
            </h3>

          </div>

          <div className="p-6 flex flex-col gap-4">

            {reminders.map((reminder) => (

              <div
                key={reminder._id}
                className="border border-border rounded-xl p-4 flex justify-between items-start"
              >

                <div>

                  <div className="font-medium">
                    {reminder.title}
                  </div>

                  <div className="text-sm text-text-secondary mt-1">
                    {new Date(
                      reminder.remind_at
                    ).toLocaleString()}
                  </div>

                  <div className="text-xs text-text-muted mt-1">
                    {reminder.type}
                  </div>

                </div>

                <button
                  className="btn btn-outline btn-sm"
                  onClick={() =>
                    deleteReminder(reminder._id)
                  }
                >
                  Delete
                </button>

              </div>
            ))}

            <div className="border-t border-border pt-4 flex flex-col gap-3">

              <input
                type="text"
                className="form-input"
                placeholder="Reminder Title"
                value={reminderForm.title}
                onChange={(e) =>
                  setReminderForm({
                    ...reminderForm,
                    title: e.target.value,
                  })
                }
              />

              <select
                className="form-input"
                value={reminderForm.type}
                onChange={(e) =>
                  setReminderForm({
                    ...reminderForm,
                    type: e.target.value,
                  })
                }
              >

                <option value="test">
                  Test
                </option>

                <option value="medicine">
                  Medicine
                </option>

                <option value="appointment">
                  Appointment
                </option>

              </select>

              <input
                type="datetime-local"
                className="form-input"
                value={reminderForm.remind_at}
                onChange={(e) =>
                  setReminderForm({
                    ...reminderForm,
                    remind_at: e.target.value,
                  })
                }
              />

              <textarea
                className="form-input"
                rows="2"
                placeholder="Notes"
                value={reminderForm.notes}
                onChange={(e) =>
                  setReminderForm({
                    ...reminderForm,
                    notes: e.target.value,
                  })
                }
              ></textarea>

              <button
                className="btn btn-primary"
                onClick={createReminder}
              >
                Add Reminder
              </button>

            </div>

          </div>

        </div>

        <div className="bg-white rounded-xl border border-[#fee2e2] overflow-hidden">

          <div className="px-6 py-5 border-b border-[#fee2e2] bg-[#fff5f5]">

            <h3 className="font-sans text-[0.95rem] font-semibold m-0 text-danger">
              Account
            </h3>

          </div>

          <div className="p-6">

            <div className="flex flex-wrap gap-4">

              <button
                className="btn btn-danger"
                onClick={logout}
              >
                Log Out
              </button>

              <button
                className="btn btn-outline btn-sm text-danger border-danger hover:bg-danger-bg"
                onClick={deleteAccount}
              >
                Delete Account
              </button>

            </div>

            <p className="text-[0.8rem] text-text-muted mt-3">
              Deleting your account will permanently remove all reports and data. This cannot be undone.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}