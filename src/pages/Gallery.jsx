import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import { gallery } from '../data/gallery';

const categories = ['All', 'Rooms', 'Pool and Spa', 'Dining', 'Garden', 'Events', 'Suites'];

const getHighResUrl = (url) => url;

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages =
    activeTab === 'All' ? gallery : gallery.filter((img) => img.category === activeTab);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const nextImage = useCallback(
    (e) => {
      e?.stopPropagation();
      if (filteredImages.length === 0) return;
      setCurrentIndex((prev) => (prev + 1) % filteredImages.length);
    },
    [filteredImages.length]
  );

  const prevImage = useCallback(
    (e) => {
      e?.stopPropagation();
      if (filteredImages.length === 0) return;
      setCurrentIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
    },
    [filteredImages.length]
  );

  useEffect(() => {
    if (!lightboxOpen) return;

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage(e);
      if (e.key === 'ArrowLeft') prevImage(e);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, closeLightbox, nextImage, prevImage]);

  const activeImage = filteredImages[currentIndex];

  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
        <SectionReveal className="text-center mb-16">
          <h1 className="font-display text-5xl md:text-6xl text-deep-emerald mb-6">
            The Agodi Grand in Pictures
          </h1>
        </SectionReveal>

        {/* Filter Tabs */}
        <SectionReveal delay={0.1} className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => {
                  setActiveTab(cat);
                  setCurrentIndex(0);
                }}
                className={`px-6 py-2 text-sm tracking-widest uppercase transition-colors rounded-full border ${
                  activeTab === cat
                    ? 'bg-deep-emerald text-warm-ivory border-deep-emerald'
                    : 'border-champagne-gold/30 text-text-dark hover:border-champagne-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </SectionReveal>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredImages.map((img, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={img.id}
                className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer shadow-md"
                onClick={() => openLightbox(idx)}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-warm-ivory font-display text-2xl text-center px-4">{img.caption}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxOpen && activeImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
              onClick={closeLightbox}
              role="dialog"
              aria-modal="true"
              aria-label={activeImage.caption}
            >
              <button
                type="button"
                aria-label="Close image lightbox"
                className="absolute top-6 right-6 text-warm-ivory hover:text-champagne-gold transition-colors z-[110]"
                onClick={closeLightbox}
              >
                <X size={40} />
              </button>

              <button
                type="button"
                aria-label="Previous image"
                className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 text-champagne-gold hover:text-white transition-colors z-[110]"
                onClick={prevImage}
              >
                <ChevronLeft size={60} />
              </button>

              <button
                type="button"
                aria-label="Next image"
                className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 text-champagne-gold hover:text-white transition-colors z-[110]"
                onClick={nextImage}
              >
                <ChevronRight size={60} />
              </button>

              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-5xl max-h-[85vh] flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={getHighResUrl(activeImage.url)}
                  alt={activeImage.caption}
                  className="max-w-full max-h-[80vh] object-contain shadow-2xl rounded-2xl"
                />
                <p className="text-warm-ivory font-body mt-6 text-lg tracking-wide text-center">
                  {activeImage.caption}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
};

export default Gallery;
