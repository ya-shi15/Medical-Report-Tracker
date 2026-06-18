import { useState } from 'react'
import API from '../services/api'
import { saveAuth } from '../utils/auth'
import { useNavigate, useSearchParams } from 'react-router-dom'

export default function Auth() {
const [searchParams] = useSearchParams();

const [tab, setTab] = useState(
  searchParams.get('tab') || 'login'
);
  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [loginData, setLoginData] = useState({
  email: '',
  password: '',
})

  const [registerData, setRegisterData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    date_of_birth: '',
    gender: '',
  })

  const handleLogin = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await API.post('/auth/login', loginData)

      saveAuth(response.data.token, response.data.user)

      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await API.post('/auth/register', registerData)

      saveAuth(response.data.token, response.data.user)

      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-gradient-to-br from-[#e8f2fb] via-[#f4f8fd] via-50% to-[#ddeeff] flex justify-center items-center min-h-screen p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 w-[min(900px,96vw)] rounded-2xl overflow-hidden shadow-lg">

        <div className="hidden md:flex bg-blue-dark p-12 flex-col justify-center relative overflow-hidden">
          <div className="absolute -top-[60px] -right-[60px] w-[200px] h-[200px] rounded-full bg-white/5 pointer-events-none"></div>
          <div className="absolute -bottom-[40px] -left-[40px] w-[160px] h-[160px] rounded-full bg-white/5 pointer-events-none"></div>

          <div className="flex items-center gap-2.5 mb-10 z-10">
            <div className="w-11 h-11 bg-white/15 rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="fill-white w-6 h-6"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/><path d="M11 8h2v2h-2zM11 12h2v4h-2z"/><rect x="10.5" y="5" width="3" height="2" rx="1"/><path d="M7 11h2v2H7zm8 0h2v2h-2z"/></svg>
            </div>
            <span className="text-white font-serif text-[1.2rem]">MediTrack <span className="text-[#93c5fd]">AI</span></span>
          </div>

          <h2 className="font-serif text-[2rem] text-white leading-snug mb-4 z-10">Your health records,<br/>intelligently organized</h2>
          <p className="text-white/70 text-[0.95rem] leading-relaxed mb-8 z-10">Upload medical reports, get AI-powered insights, and never lose track of your health history again.</p>

          <div className="flex flex-col gap-3 z-10">
            <div className="flex items-center gap-2.5 text-white/85 text-sm">
              <div className="w-2 h-2 rounded-full bg-white/50 shrink-0"></div>Secure upload & storage of medical reports
            </div>
            <div className="flex items-center gap-2.5 text-white/85 text-sm">
              <div className="w-2 h-2 rounded-full bg-white/50 shrink-0"></div>AI analysis of test results & abnormal values
            </div>
            <div className="flex items-center gap-2.5 text-white/85 text-sm">
              <div className="w-2 h-2 rounded-full bg-white/50 shrink-0"></div>Intelligent health risk insights
            </div>
            <div className="flex items-center gap-2.5 text-white/85 text-sm">
              <div className="w-2 h-2 rounded-full bg-white/50 shrink-0"></div>Chatbot for report-specific questions
            </div>
          </div>
        </div>

        <div className="bg-surface p-8 md:p-12">
          <div className="flex gap-0 mb-8 border-b-2 border-border">
            <button
              className={`px-5 py-2.5 text-[0.9rem] font-medium cursor-pointer bg-transparent border-none border-b-2 -mb-[2px] transition-all duration-200 font-sans ${tab === 'login' ? 'text-blue border-blue' : 'text-text-secondary border-transparent'}`}
              onClick={() => setTab('login')}
            >
              Sign In
            </button>

            <button
              className={`px-5 py-2.5 text-[0.9rem] font-medium cursor-pointer bg-transparent border-none border-b-2 -mb-[2px] transition-all duration-200 font-sans ${tab === 'register' ? 'text-blue border-blue' : 'text-text-secondary border-transparent'}`}
              onClick={() => setTab('register')}
            >
              Create Account
            </button>
          </div>

          {tab === 'login' && (
            <div>
              <h2 className="text-[1.5rem] font-medium mb-2 font-serif">Welcome back</h2>
              <p className="text-text-secondary text-sm mb-7">Sign in to your MediTrack account</p>

              <div className="form-group">
                <label className="form-label">Email address</label>

                <input
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={loginData.email}
                  onChange={(e) =>
                    setLoginData({
                      ...loginData,
                      email: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>

                <input
                  type="password"
                  className="form-input"
                  placeholder="••••••••"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({
                      ...loginData,
                      password: e.target.value,
                    })
                  }
                />
              </div>

              <div className="flex justify-end -mt-2 mb-5">
                <a className="text-[0.8rem] text-blue cursor-pointer">Forgot password?</a>
              </div>

              {error && (
                <div className="text-red-500 text-sm mb-4">
                  {error}
                </div>
              )}

              <button
                className="btn btn-primary btn-lg w-full"
                onClick={handleLogin}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>

              <div className="text-center text-sm text-text-secondary mt-4">
                Don't have an account? <a className="text-blue cursor-pointer font-medium" onClick={() => setTab('register')}>Create one</a>
              </div>
            </div>
          )}

          {tab === 'register' && (
            <div>
              <h2 className="text-[1.5rem] font-medium mb-2 font-serif">Create account</h2>
              <p className="text-text-secondary text-sm mb-7">Start managing your health records with AI</p>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">First Name <span>*</span></label>

                  <input
                    type="text"
                    className="form-input"
                    placeholder="First Name"
                    value={registerData.first_name}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        first_name: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Last Name <span>*</span></label>

                  <input
                    type="text"
                    className="form-input"
                    placeholder="Last Name"
                    value={registerData.last_name}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        last_name: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email address <span>*</span></label>

                <input
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={registerData.email}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      email: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Date of Birth</label>

                  <input
                    type="date"
                    className="form-input"
                    value={registerData.date_of_birth}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        date_of_birth: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Gender</label>

                  <select
                    className="form-input"
                    value={registerData.gender}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        gender: e.target.value,
                      })
                    }
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password <span>*</span></label>

                <input
                  type="password"
                  className="form-input"
                  placeholder="Min. 8 characters"
                  value={registerData.password}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      password: e.target.value,
                    })
                  }
                />
              </div>

              {error && (
                <div className="text-red-500 text-sm mb-4">
                  {error}
                </div>
              )}

              <button
                className="btn btn-primary btn-lg w-full"
                onClick={handleRegister}
              >
                {loading ? 'Creating...' : 'Create Account'}
              </button>

              <div className="text-center text-sm text-text-secondary mt-4">
                Already have an account? <a className="text-blue cursor-pointer font-medium" onClick={() => setTab('login')}>Sign in</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}