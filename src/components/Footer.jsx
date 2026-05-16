import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0a1628] text-white py-10 px-4">
      <div className="max-w-[860px] mx-auto flex flex-col items-center text-center">
        
        {/* Logo */}
        <div className="flex items-center gap-2 mb-6">
          <img src="/logo.png" alt="Dolphin Hub Logo" className="h-10 w-10 object-contain filter brightness-0 invert" />
          <span className="font-bold text-xl tracking-tight">Dolphin Hub</span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-300 mb-8">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <Link to="/about" className="hover:text-white transition-colors">About</Link>
          <Link to="/services" className="hover:text-white transition-colors">Services</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          <Link to="/blogs" className="hover:text-[#4A9EFF] transition-colors">Blog</Link>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-6 mb-8">
          <a href="#" aria-label="Follow us on Facebook" className="text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="#" aria-label="Follow us on Instagram" className="text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="#" aria-label="Follow us on Twitter" className="text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
          </a>
          <a href="https://maps.app.goo.gl/placeholder" target="_blank" rel="noreferrer" aria-label="Find us on Google Maps" className="text-gray-400 hover:text-white transition-colors">
            <MapPin size={24} />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-xs text-gray-500 border-t border-white/10 pt-6 w-full">
          © {new Date().getFullYear()} Dolphin Hub - Inkplay Digital. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
