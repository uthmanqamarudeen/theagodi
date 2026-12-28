import React from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const NotFound = () => {
  return (
    <PageTransition>
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
        <p className="text-xs uppercase tracking-[0.3em] text-champagne-gold font-semibold mb-4">
          Page Not Found
        </p>
        <h1 className="font-display text-5xl md:text-6xl text-deep-emerald mb-6">
          Return to Tranquility
        </h1>
        <p className="text-text-muted font-body max-w-md mb-10 leading-relaxed">
          The page you are looking for is unavailable or has moved. Explore our suites, dining venues, or contact our concierge.
        </p>
        <Link
          to="/"
          className="bg-deep-emerald text-champagne-gold px-8 py-3 rounded-full text-sm tracking-widest uppercase hover:bg-champagne-gold hover:text-deep-emerald transition-colors shadow-md"
        >
          Back to Home
        </Link>
      </section>
    </PageTransition>
  );
};

export default NotFound;
