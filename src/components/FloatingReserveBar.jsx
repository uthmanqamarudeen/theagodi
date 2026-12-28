import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingReserveBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (location.pathname === '/contact') {
      setIsVisible(false);
      return;
    }

    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] z-50 pointer-events-none"
        >
          <div className="bg-near-black/90 backdrop-blur-md border border-white/10 rounded-full shadow-2xl p-2 flex items-center justify-between pointer-events-auto">
            <div className="px-4 text-warm-ivory">
              <p className="text-[10px] tracking-widest uppercase opacity-70 mb-0.5">Rooms From</p>
              <p className="font-display text-sm font-semibold tracking-wide">
                ₦45,000 <span className="text-[10px] font-body opacity-70 font-normal">/ night</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="bg-champagne-gold text-deep-emerald px-6 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase shadow-md active:scale-95 transition-transform whitespace-nowrap"
            >
              Book Now
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingReserveBar;
