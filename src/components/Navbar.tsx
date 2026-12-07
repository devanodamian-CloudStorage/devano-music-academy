import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Devano', path: '/about' },
  { name: 'Musical Journey', path: '/journey' },
  {
    name: 'Academy',
    path: '/guitar-academy',
    dropdown: [
      { name: 'Guitar Academy', path: '/guitar-academy', desc: '5 Modules: Beginner to Advanced' },
      { name: 'Music Theory', path: '/music-theory', desc: 'Systematic Harmony & Scales' },
    ],
  },
  { name: 'Interactive Tools', path: '/tools' },
  { name: 'Music Journal', path: '/journal' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#090909]/92 backdrop-blur-md border-[#242424]'
          : 'bg-[#090909]/75 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-sm bg-[#171717] border border-[#242424] flex items-center justify-center group-hover:border-[#D97745] transition-colors">
              <Music2 className="w-4 h-4 text-[#D97745]" />
            </div>
            <div className="leading-none">
              <span className="font-condensed text-xl tracking-wider text-[#F4F1EA] block">
                DEVANO MUSIC ACADEMY
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]">
                Street Sounds &bull; Theory
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) =>
              item.dropdown ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`flex items-center gap-1 px-3 py-2 text-xs uppercase tracking-widest transition-colors ${
                      location.pathname === '/guitar-academy' || location.pathname === '/music-theory'
                        ? 'text-[#D97745] font-semibold'
                        : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {item.name}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full pt-2 w-64"
                      >
                        <div className="bg-[#171717] border border-[#242424] p-2 shadow-2xl">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.path}
                              to={sub.path}
                              className={`block p-3 transition-colors border-l-2 ${
                                isActive(sub.path)
                                  ? 'border-[#D97745] bg-[#242424]/70 text-[#F4F1EA]'
                                  : 'border-transparent hover:bg-[#242424]/40 text-[#A1A1AA] hover:text-[#F4F1EA]'
                              }`}
                            >
                              <div className="text-xs uppercase tracking-widest font-semibold text-[#F4F1EA]">
                                {sub.name}
                              </div>
                              <div className="text-[11px] text-[#A1A1AA] mt-0.5">{sub.desc}</div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 text-xs uppercase tracking-widest transition-colors ${
                    isActive(item.path)
                      ? 'text-[#D97745] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                  }`}
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 text-[#F4F1EA] hover:text-[#D97745] transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#171717] border-b border-[#242424] overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((item) =>
                item.dropdown ? (
                  <div key={item.name} className="space-y-1 py-1">
                    <div className="px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                      {item.name}
                    </div>
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className={`block px-5 py-2.5 text-xs uppercase tracking-widest ${
                          isActive(sub.path)
                            ? 'text-[#D97745] bg-[#242424]/60 border-l-2 border-[#D97745]'
                            : 'text-[#F4F1EA] hover:bg-[#242424]/40'
                        }`}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-3 py-2.5 text-xs uppercase tracking-widest ${
                      isActive(item.path)
                        ? 'text-[#D97745] bg-[#242424]/60 border-l-2 border-[#D97745]'
                        : 'text-[#F4F1EA] hover:bg-[#242424]/40'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
