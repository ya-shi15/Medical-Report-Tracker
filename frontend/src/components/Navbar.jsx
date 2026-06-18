import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../services/api';
import { isAuthenticated } from '../utils/auth';

export default function Navbar({ openUpload }) {

  const location = useLocation();
  const navigate = useNavigate();

  const isLoggedIn = isAuthenticated();

  const [initials, setInitials] = useState('U');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {

    if (!isLoggedIn) return;

    const loadUser = async () => {

      try {

        const response = await API.get(
          '/users/profile'
        );

        const user = response.data.user;

        const first =
          user?.first_name?.charAt(0) || '';

        const last =
          user?.last_name?.charAt(0) || '';

        setInitials(
          `${first}${last}`.toUpperCase()
        );

      } catch (err) {
        console.log(err);
      }
    };

    loadUser();

  }, [isLoggedIn]);

  const getLinkClass = (path) => {

    return `nav-link ${location.pathname === path
      ? 'active text-blue bg-blue-light'
      : ''
      } px-2 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium text-text-secondary hover:text-blue hover:bg-blue-light transition-all`;
  };

  return (
    <nav className="navbar bg-white border-b border-border px-4 md:px-8 flex items-center h-16 gap-3 md:gap-8 sticky top-0 z-50 shadow-[0_1px_8px_rgba(26,111,191,0.06)]">      <Link
      to="/"
      className="nav-logo flex items-center gap-2 no-underline flex-shrink-0"
    >

      <div className="nav-logo-icon w-9 h-9 bg-blue rounded-[10px] flex items-center justify-center">

        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z" />
        </svg>

      </div>

      <span className="nav-brand font-serif text-base md:text-[1.2rem] font-medium color-blue-dark whitespace-nowrap">          Medi
        <span className="text-blue">
          Track
        </span>{' '}
        AI
      </span>

    </Link>

      {isLoggedIn ? (

        <>
          <div className="nav-links hidden md:flex gap-1 md:gap-2 ml-auto">     <Link
            to="/"
            className={getLinkClass('/')}
          >
            Home
          </Link>

            <Link
              to="/history"
              className={getLinkClass('/history')}
            >
              History
            </Link>

          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden ml-auto text-blue"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <Link
            to="/profile"
            className="nav-avatar hidden md:flex w-8 h-8 md:w-9 md:h-9 rounded-full bg-blue text-white items-center justify-center font-semibold text-xs md:text-sm cursor-pointer border-none no-underline"
          >
            {initials}
          </Link>
        </>

      ) : (

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => navigate('/auth?tab=login')}
            className="px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium border border-border hover:bg-bg transition-all whitespace-nowrap"
          >
            Login
          </button>

          <button
            onClick={() => navigate('/auth?tab=register')}
            className="px-3 md:px-5 py-2 rounded-lg bg-blue text-white text-xs md:text-sm font-medium hover:opacity-90 transition-all whitespace-nowrap"
          >
            Get Started
          </button>

        </div>
      )}

      {isLoggedIn && isMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white border-b border-border shadow-lg md:hidden">

          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="block px-4 py-3 border-b border-border"
          >
            Home
          </Link>

          <Link
            to="/history"
            onClick={() => setIsMenuOpen(false)}
            className="block px-4 py-3 border-b border-border"
          >
            History
          </Link>

          <Link
            to="/profile"
            onClick={() => setIsMenuOpen(false)}
            className="block px-4 py-3"
          >
            Profile
          </Link>

        </div>
      )}

    </nav>
  );
}