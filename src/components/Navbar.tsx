import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Learn Music', path: '/learn' },
  { name: 'Chord & Fretboard', path: '/chord-academy' },
  { name: 'Music Library', path: '/library' },
  { name: 'Ask Devano', path: '/ask' },
  { name: 'Music Consultation', path: '/consultation' },
  { name: 'About Me', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#07070A]/90 backdrop-blur-md border-[#262636]'
          : 'bg-[#07070A]/75 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-[#121218] border border-[#262636] flex items-center justify-center group-hover:border-[#8B5CF6] transition-colors">
              <Music2 className="w-4 h-4 text-[#8B5CF6]" />
            </div>
            <div className="leading-none">
              <span className="font-display font-bold text-sm sm:text-base tracking-wider text-[#F8FAFC] block">
                DEVANO MUSIC SPACE
              </span>
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#C4B5FD]">
                Learn &bull; Share &bull; Create
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-xs font-medium tracking-wide transition-colors ${
                  isActive(item.path)
                    ? 'text-[#C4B5FD] bg-[#8B5CF6]/15 border border-[#8B5CF6]/30'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#121218]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 text-[#F8FAFC] hover:text-[#8B5CF6] transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#121218] border-b border-[#262636] overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3 py-2.5 rounded-md text-sm font-medium ${
                    isActive(item.path)
                      ? 'text-[#C4B5FD] bg-[#8B5CF6]/15 border-l-2 border-[#8B5CF6]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#181822]'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
