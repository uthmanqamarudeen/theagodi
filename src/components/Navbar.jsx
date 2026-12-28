import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Rooms', path: '/rooms' },
  { name: 'Dining', path: '/dining' },
  { name: 'Facilities', path: '/facilities' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = 'hidden';
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  const isHome = location.pathname === '/';
  const shouldFloat = (scrolled || !isHome) && !mobileMenuOpen;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 md:px-8 pt-2 md:pt-4 pointer-events-none transition-all duration-500">
      <header
        className={`pointer-events-auto w-full max-w-7xl transition-all duration-500 ${
          shouldFloat
            ? 'bg-near-black/85 backdrop-blur-md rounded-full shadow-2xl border border-white/10 py-3 px-2 md:px-4'
            : 'bg-transparent py-4 px-0'
        }`}
      >
        <div className="w-full flex items-center justify-between px-4 md:px-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group z-50" onClick={closeMenu}>
            <img
              src="/logo.svg"
              alt="The Agodi Grand Logo"
              className="w-8 h-8 group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
            />
            <span className="font-display text-xl tracking-wide text-champagne-gold">The Agodi Grand</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm tracking-widest uppercase transition-colors relative ${
                  location.pathname === link.path ? 'text-champagne-gold' : 'text-warm-ivory hover:text-champagne-gold'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-1 left-0 right-0 h-[1px] bg-champagne-gold"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Reserve Button (Desktop) */}
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="border border-champagne-gold text-champagne-gold px-6 py-2 rounded-full text-sm tracking-widest uppercase transition-all duration-300 hover:bg-champagne-gold hover:text-deep-emerald"
            >
              Reserve Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden text-champagne-gold z-50"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          {/* Mobile Menu Slide-in */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-nav-menu"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.4 }}
                className="fixed inset-0 bg-deep-emerald z-40 flex flex-col items-center justify-center"
              >
                <div className="flex flex-col items-center gap-8">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                    >
                      <Link
                        to={link.path}
                        onClick={closeMenu}
                        className={`text-2xl font-display tracking-widest uppercase ${
                          location.pathname === link.path
                            ? 'text-champagne-gold border-b border-champagne-gold'
                            : 'text-warm-ivory'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mt-8"
                  >
                    <Link
                      to="/contact"
                      onClick={closeMenu}
                      className="border border-champagne-gold bg-champagne-gold text-deep-emerald px-8 py-3 rounded-full shadow-lg text-lg tracking-widest uppercase transition-all"
                    >
                      Reserve Now
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
