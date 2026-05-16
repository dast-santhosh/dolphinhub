import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Dynamic Island Wrapper */}
      <div className="fixed top-0 inset-x-0 z-50 flex justify-center pt-4 px-4 pointer-events-none">
        <motion.nav 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className={`pointer-events-auto transition-all duration-500 flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-[32px] w-full max-w-[800px]
          ${scrolled 
            ? 'bg-white/50 backdrop-blur-[24px] border border-white/70 shadow-[0_8px_32px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.6)]' 
            : 'bg-white/20 backdrop-blur-[12px] border border-white/40 shadow-sm'
          }`}
        >
          {/* Left: Logo & Name */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-white p-1 rounded-full shadow-sm">
              <img src="/logo.png" alt="Dolphin Hub Logo" className="h-7 w-7 object-contain group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="font-extrabold text-slate-900 text-[17px] tracking-tight hidden sm:block">Dolphin Hub</span>
          </Link>
          
          {/* Center: Desktop Links */}
          <div className="hidden md:flex items-center gap-6 bg-white/40 backdrop-blur-md px-6 py-1.5 rounded-full border border-white/50 shadow-inner">
            <Link to="/" className="text-slate-800 hover:text-[#185FA5] font-semibold text-[13px] transition-colors">Home</Link>
            <Link to="/about" className="text-slate-800 hover:text-[#185FA5] font-semibold text-[13px] transition-colors">About</Link>
            <Link to="/services" className="text-slate-800 hover:text-[#185FA5] font-semibold text-[13px] transition-colors">Services</Link>
            <Link to="/contact" className="text-slate-800 hover:text-[#185FA5] font-semibold text-[13px] transition-colors">Contact</Link>
            <Link to="/blogs" className="text-slate-800 hover:text-[#185FA5] font-semibold text-[13px] transition-colors">Blog</Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            <Link to="/book" className="bg-[#185FA5] text-white rounded-full px-5 py-2 text-[13px] font-bold hover:bg-[#0C447C] transition-all shadow-brand hover:shadow-brand-hover active:scale-95">
              Book Now
            </Link>
            
            {/* Mobile Hamburger */}
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="md:hidden bg-white/60 p-2 rounded-full text-slate-800 active:scale-95 transition-transform border border-white/50 shadow-sm"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed top-[80px] left-4 right-4 z-40 bg-white/80 backdrop-blur-[30px] border border-white/70 shadow-[0_16px_40px_rgba(0,0,0,0.1)] rounded-[24px] p-4 flex flex-col gap-2"
          >
            <Link to="/" onClick={() => setIsOpen(false)} className="text-slate-900 font-bold p-3 hover:bg-white/60 rounded-xl transition-colors">Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="text-slate-900 font-bold p-3 hover:bg-white/60 rounded-xl transition-colors">About</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="text-slate-900 font-bold p-3 hover:bg-white/60 rounded-xl transition-colors">Services</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="text-slate-900 font-bold p-3 hover:bg-white/60 rounded-xl transition-colors">Contact</Link>
            <Link to="/blogs" onClick={() => setIsOpen(false)} className="text-slate-900 font-bold p-3 hover:bg-white/60 rounded-xl transition-colors">Blog</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
