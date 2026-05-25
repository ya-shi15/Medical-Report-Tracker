import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../services/api';
import { isAuthenticated } from '../utils/auth';

export default function Navbar({ openUpload }) {

  const location = useLocation();
  const navigate = useNavigate();

  const isLoggedIn = isAuthenticated();

  const [initials, setInitials] = useState('U');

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

    return `nav-link ${
      location.pathname === path
        ? 'active text-blue bg-blue-light'
        : ''
    } px-4 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-blue hover:bg-blue-light transition-all`;
  };

  return (
    <nav className="navbar bg-white border-b border-border px-8 flex items-center h-16 gap-8 sticky top-0 z-50 shadow-[0_1px_8px_rgba(26,111,191,0.06)]">

      <Link
        to="/"
        className="nav-logo flex items-center gap-2.5 no-underline mr-auto"
      >

        <div className="nav-logo-icon w-9 h-9 bg-blue rounded-[10px] flex items-center justify-center">

          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/>
          </svg>

        </div>

        <span className="nav-brand font-serif text-[1.2rem] font-medium color-blue-dark">
          Medi
          <span className="text-blue">
            Track
          </span>{' '}
          AI
        </span>

      </Link>

      {isLoggedIn ? (

        <>
          <div className="nav-links flex gap-2">

            <Link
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

          <Link
            to="/profile"
            className="nav-avatar w-9 h-9 rounded-full bg-blue text-white flex items-center justify-center font-semibold text-sm cursor-pointer border-none no-underline"
          >
            {initials}
          </Link>
        </>

      ) : (

        <div className="flex items-center gap-3">

          <button
            onClick={() => navigate('/auth')}
            className="px-4 py-2 rounded-lg text-sm font-medium border border-border hover:bg-bg transition-all"
          >
            Login
          </button>

          <button
            onClick={() => navigate('/auth')}
            className="px-5 py-2 rounded-lg bg-blue text-white text-sm font-medium hover:opacity-90 transition-all"
          >
            Get Started
          </button>

        </div>
      )}

    </nav>
  );
}