import { useEffect, useState } from 'react'
import API from './services/api'
import ReminderPopup from './components/ReminderPopup'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import UploadModal from './components/UploadModal'
import LoadingOverlay from './components/LoadingOverlay'
import Auth from './pages/Auth'
import Home from './pages/Home'
import Report from './pages/Report'
import History from './pages/History'
import Profile from './pages/Profile'
import { isAuthenticated } from './utils/auth'

function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/auth" />
}

function App() {
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [activeReminder, setActiveReminder] = useState(null)
  const location = useLocation()

  const openUpload = () => setIsUploadOpen(true)
  const closeUpload = () => setIsUploadOpen(false)
  const startUpload = () => setIsProcessing(true)
  const completeUpload = () => setIsProcessing(false)

  const isAuthPage = location.pathname === '/auth'

  useEffect(() => {

    const checkReminders = async () => {

      try {

        const response = await API.get(
          '/reminders'
        );

        const reminders =
          response.data?.reminders || [];

        const now = new Date();

        for (const reminder of reminders) {

          const reminderTime = new Date(
            reminder.remind_at
          );

          const alreadyShown =
            localStorage.getItem(
              `shown_${reminder._id}`
            );

          if (
            !alreadyShown &&
            reminderTime <= now
          ) {

            setActiveReminder(reminder);

            localStorage.setItem(
              `shown_${reminder._id}`,
              'true'
            );

            break;
          }
        }

      } catch (err) {
        console.log(err);
      }
    };

    checkReminders();

    const interval = setInterval(
      checkReminders,
      30000
    );

    return () => clearInterval(interval);

  }, []);

  return (
    <>
      {!isAuthPage && <Navbar openUpload={openUpload} />}

      <main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/auth" element={<Auth />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home openUpload={openUpload} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/report"
            element={
              <ProtectedRoute>
                <Report openUpload={openUpload} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History openUpload={openUpload} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      {!isAuthPage && <Footer openUpload={openUpload} />}

      <UploadModal
        isOpen={isUploadOpen}
        onClose={closeUpload}
        onUploadStart={startUpload}
      />

      <LoadingOverlay
        isProcessing={isProcessing}
        onComplete={completeUpload}
      />
      <ReminderPopup
        reminder={activeReminder}
        onClose={() => setActiveReminder(null)}
      />
    </>
  )
}

export default App