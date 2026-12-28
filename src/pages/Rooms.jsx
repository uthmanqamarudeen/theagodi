import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { Check } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import { rooms } from '../data/rooms';
import { getRoomById } from '../utils/booking';

const Rooms = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialRoom = getRoomById(location.state?.roomId) || rooms[0];
  const [selectedRoom, setSelectedRoom] = useState(initialRoom);

  useEffect(() => {
    if (location.state?.roomId) {
      const matched = getRoomById(location.state.roomId);
      if (matched) setSelectedRoom(matched);
    }
  }, [location.state?.roomId]);

  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto w-full flex-1">
        <SectionReveal className="mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-deep-emerald mb-6">Rooms &amp; Suites</h1>
          <p className="text-text-muted text-lg font-body max-w-3xl leading-relaxed">
            From restful Classic Rooms to the grandeur of our Presidential Suite — every space at The Agodi Grand is an expression of intentional luxury.
          </p>
        </SectionReveal>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          {/* Left Panel: Room Selector */}
          <div className="w-full lg:w-[40%] flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-4 pb-4 lg:pb-0 hide-scrollbar shrink-0">
            {rooms.map((room) => (
              <button
                type="button"
                key={room.id}
                onClick={() => setSelectedRoom(room)}
                className={`flex-none lg:w-full text-left p-6 rounded-2xl transition-all duration-300 border-l-4 ${
                  selectedRoom.id === room.id
                    ? 'border-champagne-gold bg-white shadow-lg translate-x-2'
                    : 'border-transparent bg-warm-ivory/50 hover:bg-white hover:shadow-md'
                }`}
              >
                <h3 className="font-display text-2xl text-deep-emerald mb-2 whitespace-nowrap lg:whitespace-normal">
                  {room.name}
                </h3>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
                  <p className="text-champagne-gold font-semibold tracking-wide">
                    ₦{room.price.toLocaleString()} / night
                  </p>
                  <p className="text-xs uppercase tracking-widest text-text-muted">{room.size} sqm</p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Panel: Room Details */}
          <div className="w-full lg:w-[60%] overflow-hidden bg-white shadow-xl rounded-3xl p-6 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedRoom.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col h-full"
              >
                {/* Image Gallery */}
                <div className="relative aspect-[16/10] mb-10 overflow-hidden rounded-2xl shadow-lg">
                  <Swiper
                    key={`swiper-${selectedRoom.id}`}
                    modules={[Autoplay, EffectFade, Pagination]}
                    effect="fade"
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    className="w-full h-full"
                  >
                    {selectedRoom.gallery.map((img, idx) => (
                      <SwiperSlide key={idx}>
                        <img
                          loading="lazy"
                          decoding="async"
                          src={img}
                          alt={`${selectedRoom.name} - view ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                {/* Details Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                  <div>
                    <h2 className="font-display text-4xl text-deep-emerald mb-4">{selectedRoom.name}</h2>
                    <div className="flex flex-wrap gap-3">
                      <span className="bg-warm-ivory rounded-full text-deep-emerald px-4 py-1 text-xs uppercase tracking-widest">
                        {selectedRoom.size} sqm
                      </span>
                      <span className="bg-warm-ivory rounded-full text-deep-emerald px-4 py-1 text-xs uppercase tracking-widest">
                        {selectedRoom.bed}
                      </span>
                      <span className="bg-warm-ivory rounded-full text-deep-emerald px-4 py-1 text-xs uppercase tracking-widest">
                        Max {selectedRoom.maxGuests} Guests
                      </span>
                    </div>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-3xl text-champagne-gold font-display mb-1">
                      ₦{selectedRoom.price.toLocaleString()}
                    </p>
                    <p className="text-xs uppercase tracking-widest text-text-muted">Per Night</p>
                  </div>
                </div>

                <p className="text-text-dark font-body leading-relaxed mb-10 text-lg">
                  {selectedRoom.description}
                </p>

                {/* Amenities */}
                <h3 className="font-display text-2xl text-deep-emerald mb-6 border-b border-champagne-gold/30 pb-2">
                  Suite Features &amp; Amenities
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mb-12">
                  {selectedRoom.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check size={18} className="text-champagne-gold mt-1 shrink-0" />
                      <span className="text-text-dark font-body text-sm leading-relaxed">{amenity}</span>
                    </div>
                  ))}
                </div>

                {/* Action */}
                <div className="mt-auto pt-8 border-t border-champagne-gold/20">
                  <button
                    type="button"
                    onClick={() => navigate('/contact', { state: { roomType: selectedRoom.id } })}
                    className="w-full md:w-auto bg-deep-emerald text-champagne-gold px-10 py-4 rounded-full shadow-md text-sm tracking-widest uppercase hover:bg-champagne-gold hover:text-deep-emerald transition-colors duration-300"
                  >
                    Reserve This Suite
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Rooms;
