import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import UploadModal from './components/UploadModal'
import LoadingOverlay from './components/LoadingOverlay'
import Auth from './pages/Auth'
import Home from './pages/Home'
import Report from './pages/Report'
import History from './pages/History'
import Profile from './pages/Profile'

function App() {
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const location = useLocation()

  const openUpload = () => setIsUploadOpen(true)
  const closeUpload = () => setIsUploadOpen(false)
  const startUpload = () => setIsProcessing(true)
  const completeUpload = () => setIsProcessing(false)

  // Auth page doesn't have navbar/footer
  const isAuthPage = location.pathname === '/auth'

  return (
    <>
      {!isAuthPage && <Navbar openUpload={openUpload} />}
      
      <main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/" element={<Home openUpload={openUpload} />} />
          <Route path="/report" element={<Report openUpload={openUpload} />} />
          <Route path="/history" element={<History openUpload={openUpload} />} />
          <Route path="/profile" element={<Profile />} />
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
    </>
  )
}

export default App
