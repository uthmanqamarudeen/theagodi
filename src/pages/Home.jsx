import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import {
  Waves,
  Flower2,
  UtensilsCrossed,
  Martini,
  MonitorPlay,
  Dumbbell,
  Plane,
  ConciergeBell,
  Star,
} from 'lucide-react';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import AnimatedCounter from '../components/AnimatedCounter';
import { rooms } from '../data/rooms';
import { testimonials } from '../data/testimonials';
import {
  calculateStayEstimate,
  clampGuestCount,
  getRoomById,
  getTodayDateString,
  parseIsoDateUtcMs,
} from '../utils/booking';

const amenityIcons = [
  { icon: Waves, label: 'Outdoor Pool' },
  { icon: Flower2, label: 'Full-Service Spa' },
  { icon: UtensilsCrossed, label: 'Fine Dining Restaurant' },
  { icon: Martini, label: 'Rooftop Bar' },
  { icon: MonitorPlay, label: 'Conference Centre' },
  { icon: Dumbbell, label: '24-Hour Gym' },
  { icon: Plane, label: 'Airport Transfers' },
  { icon: ConciergeBell, label: '24/7 Concierge' },
];

const staggerWords = (text) => {
  const words = text.split(' ');
  return words.map((word, index) => (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className="inline-block mr-2"
    >
      {word}
    </motion.span>
  ));
};

const Home = () => {
  const navigate = useNavigate();
  const today = getTodayDateString();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [roomType, setRoomType] = useState(rooms[0].id);
  const [guests, setGuests] = useState(1);
  const [bookingError, setBookingError] = useState('');

  const selectedRoom = getRoomById(roomType) || rooms[0];
  const estimate = calculateStayEstimate({ checkIn, checkOut, roomId: roomType });

  const handleRoomTypeChange = (nextRoomId) => {
    setRoomType(nextRoomId);
    const nextRoom = getRoomById(nextRoomId);
    if (nextRoom) {
      setGuests((prev) => clampGuestCount(prev, nextRoom.maxGuests));
    }
  };

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      setBookingError('Please select both check-in and check-out dates.');
      return;
    }

    const todayMs = parseIsoDateUtcMs(today);
    const inMs = parseIsoDateUtcMs(checkIn);
    const outMs = parseIsoDateUtcMs(checkOut);

    if (inMs === null || outMs === null) {
      setBookingError('Please enter valid check-in and check-out dates.');
      return;
    }
    if (todayMs !== null && inMs < todayMs) {
      setBookingError('Check-in date cannot be in the past.');
      return;
    }
    if (outMs <= inMs) {
      setBookingError('Check-out date must be after check-in date.');
      return;
    }

    const safeGuests = clampGuestCount(guests, selectedRoom.maxGuests);
    setBookingError('');
    navigate('/contact', {
      state: { roomType, checkIn, checkOut, guests: String(safeGuests) },
    });
  };

  return (
    <PageTransition>
      {/* SECTION 1: HERO SLIDER */}
      <section className="relative h-screen w-full">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation, Pagination]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          navigation
          pagination={{ clickable: true }}
          loop
          className="h-full w-full"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="relative h-full w-full bg-deep-emerald">
              <img
                src="/images/pool.png"
                alt="Luxury Pool"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/55" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-warm-ivory mb-6 max-w-4xl leading-tight">
                  {staggerWords('Where Ibadan Finds Its Finest Rest')}
                </h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="text-lg md:text-xl text-warm-ivory/90 max-w-2xl font-body"
                >
                  47 rooms of curated luxury, world-class dining, and spa tranquility nestled beside the Agodi Gardens.
                </motion.p>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="relative h-full w-full bg-deep-emerald">
              <img
                loading="lazy"
                decoding="async"
                src="/images/deluxe_main.png"
                alt="Luxury Suite"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/55" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-warm-ivory mb-6 max-w-4xl leading-tight">
                  {staggerWords('Rooms Crafted for the Discerning Guest')}
                </h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="text-lg md:text-xl text-warm-ivory/90 max-w-2xl font-body"
                >
                  From our Classic Rooms to the Presidential Suite — every space is a statement of refined taste.
                </motion.p>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="relative h-full w-full bg-deep-emerald">
              <img
                loading="lazy"
                decoding="async"
                src="/images/dining.png"
                alt="Fine Dining"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/55" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-warm-ivory mb-6 max-w-4xl leading-tight">
                  {staggerWords('Dining That Defines the Occasion')}
                </h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="text-lg md:text-xl text-warm-ivory/90 max-w-2xl font-body"
                >
                  The Pavilion Restaurant, Agodi Rooftop Bar, and Private Dining Room await your reservation.
                </motion.p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* SECTION 2: BOOKING WIDGET */}
      <section className="relative z-20 -mt-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="bg-deep-emerald shadow-2xl rounded-3xl p-6 md:p-8 border-b-4 border-champagne-gold flex flex-col lg:flex-row gap-4 items-end">
          <div className="w-full lg:w-1/5">
            <label htmlFor="home-check-in" className="block text-xs uppercase tracking-widest text-champagne-gold mb-2">
              Check-in
            </label>
            <input
              id="home-check-in"
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent border-b border-warm-ivory/30 text-warm-ivory py-2 focus:outline-none focus:border-champagne-gold transition-colors"
            />
          </div>
          <div className="w-full lg:w-1/5">
            <label htmlFor="home-check-out" className="block text-xs uppercase tracking-widest text-champagne-gold mb-2">
              Check-out
            </label>
            <input
              id="home-check-out"
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent border-b border-warm-ivory/30 text-warm-ivory py-2 focus:outline-none focus:border-champagne-gold transition-colors"
            />
          </div>
          <div className="w-full lg:w-1/4">
            <label htmlFor="home-room-type" className="block text-xs uppercase tracking-widest text-champagne-gold mb-2">
              Room Type
            </label>
            <select
              id="home-room-type"
              value={roomType}
              onChange={(e) => handleRoomTypeChange(e.target.value)}
              className="w-full bg-deep-emerald border-b border-warm-ivory/30 text-warm-ivory py-2 focus:outline-none focus:border-champagne-gold transition-colors appearance-none"
            >
              {rooms.map((room) => (
                <option key={room.id} value={room.id} className="bg-deep-emerald">
                  {room.name} - ₦{room.price.toLocaleString()}
                </option>
              ))}
            </select>
          </div>
          <div className="w-full lg:w-1/6">
            <label htmlFor="home-guests" className="block text-xs uppercase tracking-widest text-champagne-gold mb-2">
              Guests (Max {selectedRoom.maxGuests})
            </label>
            <input
              id="home-guests"
              type="number"
              min={1}
              max={selectedRoom.maxGuests}
              value={guests}
              onChange={(e) => setGuests(clampGuestCount(e.target.value, selectedRoom.maxGuests))}
              className="w-full bg-transparent border-b border-warm-ivory/30 text-warm-ivory py-2 focus:outline-none focus:border-champagne-gold transition-colors"
            />
          </div>
          <div className="w-full lg:w-auto flex-1 flex flex-col items-start lg:items-end">
            {estimate && (
              <span className="text-sm text-warm-ivory/80 mb-2">
                Estimated ({estimate.nights} night{estimate.nights > 1 ? 's' : ''}): ₦{estimate.formattedTotal}
              </span>
            )}
            <button
              type="button"
              onClick={handleBooking}
              className="w-full lg:w-auto bg-champagne-gold text-deep-emerald px-8 py-3 rounded-full text-sm tracking-widest uppercase font-semibold hover:bg-white transition-colors shadow-md hover:shadow-lg"
            >
              Check Availability
            </button>
          </div>
        </div>
        {bookingError && (
          <p role="alert" className="text-red-500 text-sm mt-3 text-center font-medium">
            {bookingError}
          </p>
        )}
      </section>

      {/* SECTION 3: FEATURED ROOMS */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <SectionReveal className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-deep-emerald mb-4">Our Rooms &amp; Suites</h2>
          <p className="text-text-muted text-lg font-body">Four expressions of luxury. One address.</p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {rooms.map((room, index) => (
            <SectionReveal key={room.id} delay={index * 0.1}>
              <Link
                to="/rooms"
                state={{ roomId: room.id }}
                className="group flex flex-col h-full bg-white shadow-lg hover:shadow-xl transition-shadow rounded-2xl overflow-hidden border-b-4 border-transparent hover:border-champagne-gold"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-champagne-gold font-semibold tracking-wide">
                      ₦{room.price.toLocaleString()} / night
                    </p>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-2xl text-deep-emerald mb-2">{room.name}</h3>
                  <p className="text-xs uppercase tracking-widest text-text-muted mb-4">
                    {room.size} sqm | {room.bed}
                  </p>
                  <p className="text-text-muted text-sm line-clamp-2 mb-6 flex-1">{room.description}</p>
                  <span className="text-deep-emerald uppercase tracking-widest text-xs font-semibold group-hover:text-champagne-gold transition-colors text-left flex items-center gap-2">
                    View Suite <span className="text-champagne-gold">&rarr;</span>
                  </span>
                </div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* SECTION 4: AMENITIES STRIP */}
      <section className="bg-warm-ivory py-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionReveal className="text-center mb-12">
            <h2 className="font-display text-4xl text-deep-emerald">The Agodi Grand Experience</h2>
          </SectionReveal>

          {/* Desktop Grid View */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-8">
            {amenityIcons.map((amenity, index) => {
              const Icon = amenity.icon;
              return (
                <SectionReveal
                  key={`desktop-${index}`}
                  delay={index * 0.05}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-deep-emerald/5 flex items-center justify-center mb-4 text-deep-emerald transition-transform hover:scale-110 duration-300">
                    <Icon size={32} strokeWidth={1.5} />
                  </div>
                  <p className="text-sm uppercase tracking-widest text-text-dark font-medium">{amenity.label}</p>
                </SectionReveal>
              );
            })}
          </div>

          {/* Mobile Auto-Scroll Marquee */}
          <div className="flex lg:hidden overflow-hidden relative w-full">
            <motion.div
              className="flex gap-8 w-max"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ ease: 'linear', duration: 15, repeat: Infinity }}
            >
              {[...amenityIcons, ...amenityIcons].map((amenity, index) => {
                const Icon = amenity.icon;
                return (
                  <div key={`mobile-${index}`} className="min-w-[160px] flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-deep-emerald/5 flex items-center justify-center mb-4 text-deep-emerald">
                      <Icon size={32} strokeWidth={1.5} />
                    </div>
                    <p className="text-sm uppercase tracking-widest text-text-dark font-medium">{amenity.label}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: DINING PREVIEW */}
      <section className="bg-deep-emerald py-24 px-6 text-warm-ivory">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <SectionReveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
              <img
                loading="lazy"
                decoding="async"
                src="/images/fine_dining_food.png"
                alt="Fine Dining"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
          </SectionReveal>

          <div className="flex flex-col gap-10">
            <SectionReveal>
              <h2 className="font-display text-4xl md:text-5xl text-champagne-gold mb-4 leading-tight">
                A Culinary Experience Worthy of the Setting
              </h2>
            </SectionReveal>

            <div className="space-y-8">
              <SectionReveal delay={0.1}>
                <h3 className="font-display text-2xl mb-2">The Pavilion Restaurant</h3>
                <p className="text-warm-ivory/70 text-sm leading-relaxed">
                  Our signature restaurant serves contemporary Nigerian and Continental cuisine in an open-air pavilion overlooking the gardens. Breakfast, lunch, and dinner daily. Dress code: smart casual.
                </p>
              </SectionReveal>

              <SectionReveal delay={0.2}>
                <h3 className="font-display text-2xl mb-2">Agodi Rooftop Bar</h3>
                <p className="text-warm-ivory/70 text-sm leading-relaxed">
                  Ibadan&apos;s most elevated social experience. Artisan cocktails, premium wines, and light bites with a panoramic view of the city skyline. Open from 5pm daily.
                </p>
              </SectionReveal>

              <SectionReveal delay={0.3}>
                <h3 className="font-display text-2xl mb-2">Private Dining Room</h3>
                <p className="text-warm-ivory/70 text-sm leading-relaxed">
                  An intimate space for up to 12 guests. Business dinners, anniversaries, private celebrations — our culinary team creates bespoke menus for every occasion. Reservation required.
                </p>
              </SectionReveal>
            </div>

            <SectionReveal delay={0.4}>
              <button
                type="button"
                onClick={() => navigate('/dining')}
                className="border border-champagne-gold text-champagne-gold px-8 py-3 rounded-full text-sm tracking-widest uppercase hover:bg-champagne-gold hover:text-deep-emerald transition-colors inline-block mt-4 w-max shadow-sm"
              >
                Explore Dining
              </button>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* SECTION 6: STATISTICS BAR */}
      <section className="bg-near-black py-16 px-6 border-y border-champagne-gold/20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <SectionReveal delay={0.1}>
            <AnimatedCounter target={47} className="font-display text-5xl md:text-6xl text-champagne-gold block mb-2" />
            <span className="text-xs uppercase tracking-widest text-text-muted">Luxury Rooms &amp; Suites</span>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <AnimatedCounter target={15} className="font-display text-5xl md:text-6xl text-champagne-gold block mb-2" />
            <span className="text-xs uppercase tracking-widest text-text-muted">Years of Excellence</span>
          </SectionReveal>
          <SectionReveal delay={0.3}>
            <AnimatedCounter
              target={5000}
              suffix="+"
              className="font-display text-5xl md:text-6xl text-champagne-gold block mb-2"
            />
            <span className="text-xs uppercase tracking-widest text-text-muted">Guests Welcomed</span>
          </SectionReveal>
          <SectionReveal delay={0.4}>
            <AnimatedCounter target={4} className="font-display text-5xl md:text-6xl text-champagne-gold block mb-2" />
            <span className="text-xs uppercase tracking-widest text-text-muted">Dining Venues</span>
          </SectionReveal>
        </div>
      </section>

      {/* SECTION 7: TESTIMONIALS */}
      <section className="bg-warm-ivory py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionReveal className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-deep-emerald mb-4">Voices of Our Guests</h2>
          </SectionReveal>

          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={40}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop
            navigation
            className="pb-12 px-4"
          >
            {testimonials.map((testimonial, idx) => (
              <SwiperSlide key={idx} className="h-auto">
                <div className="bg-white p-10 h-full flex flex-col shadow-lg rounded-3xl border border-warm-ivory/50 relative group">
                  <span className="font-display text-6xl text-champagne-gold/20 absolute top-6 left-6 leading-none transition-colors group-hover:text-champagne-gold/40">
                    &ldquo;
                  </span>
                  <div className="flex gap-1 mb-6 mt-4 z-10 relative">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-champagne-gold text-champagne-gold" />
                    ))}
                  </div>
                  <p className="text-text-dark italic font-body text-lg leading-relaxed mb-8 flex-1 relative z-10">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <div className="mt-auto relative z-10">
                    <h4 className="font-display text-xl text-deep-emerald font-bold">{testimonial.name}</h4>
                    <p className="text-xs uppercase tracking-widest text-text-muted mt-1">{testimonial.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;
