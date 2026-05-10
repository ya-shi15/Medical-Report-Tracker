import { Link } from 'react-router-dom';

export default function Footer({ openUpload }) {
  return (
    <footer className="bg-blue-dark text-white/80 px-8 pt-12 pb-8 mt-auto">
      <div className="footer-grid max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12">
        <div>
          <div className="footer-brand font-serif text-[1.3rem] text-white mb-3">MediTrack AI</div>
          <p className="footer-desc text-sm leading-relaxed opacity-75">
            AI-powered medical report management. Understand your health data, track your history, and get intelligent insights — all in one secure platform.
          </p>
        </div>
        <div className="footer-col flex flex-col">
          <h4 className="text-white font-sans text-sm font-semibold mb-4 uppercase tracking-wide">Product</h4>
          <Link to="/" className="text-white/65 text-sm no-underline mb-2 transition-colors hover:text-white cursor-pointer">Home</Link>
          <Link to="/history" className="text-white/65 text-sm no-underline mb-2 transition-colors hover:text-white cursor-pointer">Report History</Link>
          <button onClick={openUpload} className="text-left bg-transparent border-none p-0 text-white/65 text-sm no-underline mb-2 transition-colors hover:text-white cursor-pointer">Upload Report</button>
          <Link to="/profile" className="text-white/65 text-sm no-underline mb-2 transition-colors hover:text-white cursor-pointer">Profile</Link>
        </div>
        <div className="footer-col flex flex-col">
          <h4 className="text-white font-sans text-sm font-semibold mb-4 uppercase tracking-wide">Company</h4>
          <a className="text-white/65 text-sm no-underline mb-2 transition-colors hover:text-white cursor-pointer">About Us</a>
          <a className="text-white/65 text-sm no-underline mb-2 transition-colors hover:text-white cursor-pointer">Privacy Policy</a>
          <a className="text-white/65 text-sm no-underline mb-2 transition-colors hover:text-white cursor-pointer">Terms of Service</a>
          <a className="text-white/65 text-sm no-underline mb-2 transition-colors hover:text-white cursor-pointer">Contact</a>
        </div>
      </div>
      <div className="footer-bottom max-w-[1100px] mx-auto mt-8 pt-6 border-t border-white/10 flex justify-between text-[0.8rem] opacity-60">
        <span>© 2025 MediTrack AI. All rights reserved.</span>
        <span>Made with ❤️ for better health outcomes</span>
      </div>
    </footer>
  );
}
