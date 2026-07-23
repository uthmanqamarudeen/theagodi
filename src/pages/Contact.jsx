import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import { rooms } from '../data/rooms';

const Contact = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    roomType: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    requests: ''
  });
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (location.state) {
      setFormData(prev => ({
        ...prev,
        roomType: location.state.roomType || '',
        checkIn: location.state.checkIn || '',
        checkOut: location.state.checkOut || '',
        guests: location.state.guests || '1'
      }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateTotal = () => {
    if (!formData.checkIn || !formData.checkOut || !formData.roomType) return null;
    const inDate = new Date(formData.checkIn);
    const outDate = new Date(formData.checkOut);
    if (outDate <= inDate) return null;
    
    const nights = Math.ceil((outDate - inDate) / (1000 * 60 * 60 * 24));
    const selectedRoom = rooms.find(r => r.id === formData.roomType);
    if (!selectedRoom) return null;
    
    return { 
      nights, 
      total: (nights * selectedRoom.price).toLocaleString() 
    };
  };

  const estimate = calculateTotal();

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate form submission delay
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '', phone: '', email: '', roomType: '', checkIn: '', checkOut: '', guests: '1', requests: ''
      });
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left: Reservation Form */}
          <div className="w-full lg:w-[55%]">
            <SectionReveal>
              <h1 className="font-display text-4xl md:text-5xl text-deep-emerald mb-4">Reserve Your Stay</h1>
              <p className="text-text-muted font-body mb-10 leading-relaxed">
                Complete the form below and our reservations team will confirm your booking within 2 hours.
              </p>

              {status === 'success' ? (
                <div className="bg-deep-emerald text-warm-ivory rounded-2xl shadow-lg p-8 border-l-4 border-champagne-gold">
                  <h3 className="font-display text-2xl mb-2 text-champagne-gold">Thank you</h3>
                  <p className="font-body leading-relaxed">
                    Your reservation request has been received. Our team will contact you within 2 hours to confirm availability and payment details.
                  </p>
                  <button 
                    onClick={() => setStatus('')}
                    className="mt-6 border border-champagne-gold text-champagne-gold px-6 py-2 rounded-full text-sm uppercase tracking-widest hover:bg-champagne-gold hover:text-deep-emerald transition-colors"
                  >
                    Make Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-text-muted mb-2">Full Name *</label>
                      <input 
                        required 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-text-muted mb-2">Phone Number *</label>
                      <input 
                        required 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-text-muted mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-text-muted mb-2">Room Type *</label>
                    <select 
                      required
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors appearance-none"
                    >
                      <option value="" disabled>Select a room</option>
                      {rooms.map(room => (
                        <option key={room.id} value={room.id}>{room.name} - ₦{room.price.toLocaleString()}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-text-muted mb-2">Check-in *</label>
                      <input 
                        required 
                        type="date" 
                        name="checkIn"
                        value={formData.checkIn}
                        onChange={handleChange}
                        className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-text-muted mb-2">Check-out *</label>
                      <input 
                        required 
                        type="date" 
                        name="checkOut"
                        value={formData.checkOut}
                        onChange={handleChange}
                        className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-text-muted mb-2">Guests</label>
                      <input 
                        type="number" 
                        min="1" max="4"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-text-muted mb-2">Special Requests</label>
                    <textarea 
                      name="requests"
                      rows="3"
                      value={formData.requests}
                      onChange={handleChange}
                      className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors resize-none"
                    ></textarea>
                  </div>

                  {estimate && (
                    <div className="bg-champagne-gold/10 border border-champagne-gold/30 rounded-xl p-4 flex justify-between items-center text-deep-emerald mt-2 mb-4">
                      <div>
                        <p className="font-semibold text-sm">Estimated Total</p>
                        <p className="text-xs opacity-70">{estimate.nights} night{estimate.nights > 1 ? 's' : ''}</p>
                      </div>
                      <p className="font-display text-2xl font-semibold">₦{estimate.total}</p>
                    </div>
                  )}

                  <button 
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-champagne-gold text-deep-emerald py-4 rounded-full shadow-md text-sm tracking-widest uppercase font-semibold hover:bg-deep-emerald hover:text-champagne-gold transition-colors disabled:opacity-70 mt-4"
                  >
                    {status === 'submitting' ? 'Submitting...' : 'Submit Reservation Request'}
                  </button>
                </form>
              )}
            </SectionReveal>
          </div>

          {/* Right: Contact Details */}
          <div className="w-full lg:w-[45%]">
            <SectionReveal delay={0.2} className="bg-deep-emerald text-warm-ivory rounded-3xl shadow-xl p-8 md:p-12 h-full flex flex-col">
              <h2 className="font-display text-3xl text-champagne-gold mb-8">Contact Information</h2>
              
              <div className="space-y-6 mb-10">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-champagne-gold/70 mb-2">Address</h3>
                  <p className="font-body leading-relaxed">
                    3 Agodi Gardens Road,<br />
                    Adjacent to Agodi Botanical Gardens,<br />
                    Agodi GRA, Ibadan, Oyo State
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-champagne-gold/70 mb-2">Phone</h3>
                  <a href="tel:+2348056789012" className="block hover:text-champagne-gold transition-colors mb-1">+234 805 678 9012</a>
                  <a href="tel:+2347034567890" className="block hover:text-champagne-gold transition-colors">+234 703 456 7890</a>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest text-champagne-gold/70 mb-2">Email</h3>
                  <a href="mailto:reservations@agodigrand.ng" className="block hover:text-champagne-gold transition-colors mb-1">reservations@agodigrand.ng</a>
                  <a href="mailto:info@agodigrand.ng" className="block hover:text-champagne-gold transition-colors">info@agodigrand.ng</a>
                </div>

                <div className="pt-4 border-t border-champagne-gold/20">
                  <p className="text-sm"><strong>Reception:</strong> 24 hours, 7 days</p>
                  <p className="text-sm mt-1"><strong>Reservations Team:</strong> 7am to 10pm daily</p>
                </div>
              </div>

              {/* Map embed */}
              <div className="mt-auto">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15828.618037302636!2d3.882194149999999!3d7.4042299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10398d5a1bdf509f%3A0xc3f98cbf12eb2ec0!2sAgodi%20Gardens!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng" 
                  width="100%" 
                  height="300" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Agodi Grand Location"
                  className="rounded-2xl"
                ></iframe>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;
