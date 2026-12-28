import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import { rooms } from '../data/rooms';
import { siteConfig } from '../config/site';
import {
  buildWhatsAppReservationUrl,
  calculateStayEstimate,
  clampGuestCount,
  formatNaira,
  getRoomById,
  getTodayDateString,
  validateBookingRequest,
} from '../utils/booking';

const initialFormState = {
  name: '',
  phone: '',
  email: '',
  roomType: '',
  checkIn: '',
  checkOut: '',
  guests: '1',
  requests: '',
};

const Contact = () => {
  const location = useLocation();
  const today = getTodayDateString();
  const [formData, setFormData] = useState(initialFormState);
  const [status, setStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState(null);

  useEffect(() => {
    if (location.state) {
      const preselectedRoom = getRoomById(location.state.roomType);
      setFormData((prev) => ({
        ...prev,
        roomType: preselectedRoom ? preselectedRoom.id : '',
        checkIn: location.state.checkIn || '',
        checkOut: location.state.checkOut || '',
        guests: String(
          clampGuestCount(location.state.guests || 1, preselectedRoom?.maxGuests || 4)
        ),
      }));
    }
  }, [location.state]);

  const selectedRoom = getRoomById(formData.roomType);
  const maxGuestsForRoom = selectedRoom?.maxGuests || 4;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrorMessage('');

    if (name === 'roomType') {
      const nextRoom = getRoomById(value);
      setFormData((prev) => ({
        ...prev,
        roomType: value,
        guests: String(clampGuestCount(prev.guests, nextRoom?.maxGuests || 4)),
      }));
      return;
    }

    if (name === 'guests') {
      setFormData((prev) => ({
        ...prev,
        guests: String(clampGuestCount(value, maxGuestsForRoom)),
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const estimate = calculateStayEstimate({
    checkIn: formData.checkIn,
    checkOut: formData.checkOut,
    roomId: formData.roomType,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateBookingRequest(formData, { todayStr: today });

    if (!validation.valid) {
      setErrorMessage(validation.error);
      return;
    }

    setErrorMessage('');
    setStatus('submitting');

    setTimeout(() => {
      setSubmittedSummary(validation.sanitized);
      setStatus('success');
      setFormData(initialFormState);
    }, 600);
  };

  const mailtoSummaryUrl = submittedSummary
    ? `mailto:${siteConfig.reservationsEmail}?subject=${encodeURIComponent(
        `Reservation Inquiry: ${submittedSummary.roomName} (${submittedSummary.checkIn})`
      )}&body=${encodeURIComponent(
        [
          `Guest: ${submittedSummary.name}`,
          `Phone: ${submittedSummary.phone}`,
          `Suite: ${submittedSummary.roomName}`,
          `Dates: ${submittedSummary.checkIn} to ${submittedSummary.checkOut} (${submittedSummary.estimate.nights} nights)`,
          `Guests: ${submittedSummary.guests}`,
          `Estimated Total: ${formatNaira(submittedSummary.estimate.totalAmount)}`,
          submittedSummary.requests ? `Requests: ${submittedSummary.requests}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      )}`
    : '';

  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left: Reservation Form */}
          <div className="w-full lg:w-[55%]">
            <SectionReveal>
              <h1 className="font-display text-4xl md:text-5xl text-deep-emerald mb-4">
                Reserve Your Stay
              </h1>
              <p className="text-text-muted font-body mb-10 leading-relaxed">
                Complete the form below to generate a stay estimate and send your request directly to our reservations concierge.
              </p>

              {status === 'success' && submittedSummary ? (
                <div className="bg-deep-emerald text-warm-ivory rounded-2xl shadow-lg p-8 border-l-4 border-champagne-gold space-y-5">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-champagne-gold/80 mb-1">
                      Demo Reservation Summary Prepared
                    </p>
                    <h3 className="font-display text-2xl text-champagne-gold">
                      Thank you, {submittedSummary.name}
                    </h3>
                  </div>

                  <p className="font-body text-sm text-warm-ivory/85 leading-relaxed">
                    This frontend showcase previews your reservation locally. Dispatch your request directly to our reservations team via WhatsApp or email below:
                  </p>

                  <div className="bg-black/25 rounded-xl p-4 text-sm space-y-1.5 border border-white/10">
                    <p>
                      <span className="text-champagne-gold">Suite:</span> {submittedSummary.roomName}
                    </p>
                    <p>
                      <span className="text-champagne-gold">Dates:</span> {submittedSummary.checkIn} to{' '}
                      {submittedSummary.checkOut} ({submittedSummary.estimate.nights} night
                      {submittedSummary.estimate.nights > 1 ? 's' : ''})
                    </p>
                    <p>
                      <span className="text-champagne-gold">Guests:</span> {submittedSummary.guests}
                    </p>
                    <p>
                      <span className="text-champagne-gold">Estimated Total:</span>{' '}
                      {formatNaira(submittedSummary.estimate.totalAmount)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildWhatsAppReservationUrl(submittedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-champagne-gold text-deep-emerald px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-white transition-colors"
                    >
                      Send via WhatsApp Concierge
                    </a>
                    <a
                      href={mailtoSummaryUrl}
                      className="border border-champagne-gold text-champagne-gold px-6 py-2.5 rounded-full text-xs uppercase tracking-widest hover:bg-champagne-gold hover:text-deep-emerald transition-colors"
                    >
                      Open Email Draft
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('');
                        setSubmittedSummary(null);
                      }}
                      className="border border-white/30 text-warm-ivory px-6 py-2.5 rounded-full text-xs uppercase tracking-widest hover:border-champagne-gold hover:text-champagne-gold transition-colors"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {errorMessage && (
                    <div
                      role="alert"
                      className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs uppercase tracking-widest text-text-muted mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        required
                        type="text"
                        name="name"
                        maxLength={120}
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs uppercase tracking-widest text-text-muted mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        required
                        type="tel"
                        name="phone"
                        maxLength={40}
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-widest text-text-muted mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      maxLength={160}
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-room"
                      className="block text-xs uppercase tracking-widest text-text-muted mb-2"
                    >
                      Room Type *
                    </label>
                    <select
                      id="contact-room"
                      required
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors appearance-none"
                    >
                      <option value="" disabled>
                        Select a room
                      </option>
                      {rooms.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} - ₦{room.price.toLocaleString()} (Max {room.maxGuests} guests)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label
                        htmlFor="contact-check-in"
                        className="block text-xs uppercase tracking-widest text-text-muted mb-2"
                      >
                        Check-in *
                      </label>
                      <input
                        id="contact-check-in"
                        required
                        type="date"
                        min={today}
                        name="checkIn"
                        value={formData.checkIn}
                        onChange={handleChange}
                        className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-check-out"
                        className="block text-xs uppercase tracking-widest text-text-muted mb-2"
                      >
                        Check-out *
                      </label>
                      <input
                        id="contact-check-out"
                        required
                        type="date"
                        min={formData.checkIn || today}
                        name="checkOut"
                        value={formData.checkOut}
                        onChange={handleChange}
                        className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-guests"
                        className="block text-xs uppercase tracking-widest text-text-muted mb-2"
                      >
                        Guests (Max {maxGuestsForRoom})
                      </label>
                      <input
                        id="contact-guests"
                        type="number"
                        min={1}
                        max={maxGuestsForRoom}
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-requests"
                      className="block text-xs uppercase tracking-widest text-text-muted mb-2"
                    >
                      Special Requests
                    </label>
                    <textarea
                      id="contact-requests"
                      name="requests"
                      rows="3"
                      maxLength={500}
                      value={formData.requests}
                      onChange={handleChange}
                      className="w-full bg-black/5 border border-deep-emerald/20 rounded-xl px-4 py-3 text-text-dark focus:outline-none focus:border-deep-emerald focus:bg-transparent transition-colors resize-none"
                    ></textarea>
                  </div>

                  {estimate && (
                    <div className="bg-champagne-gold/10 border border-champagne-gold/30 rounded-xl p-4 flex justify-between items-center text-deep-emerald mt-2 mb-4">
                      <div>
                        <p className="font-semibold text-sm">Estimated Total</p>
                        <p className="text-xs opacity-70">
                          {estimate.nights} night{estimate.nights > 1 ? 's' : ''}
                        </p>
                      </div>
                      <p className="font-display text-2xl font-semibold">₦{estimate.formattedTotal}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-champagne-gold text-deep-emerald py-4 rounded-full shadow-md text-sm tracking-widest uppercase font-semibold hover:bg-deep-emerald hover:text-champagne-gold transition-colors disabled:opacity-70 mt-4"
                  >
                    {status === 'submitting' ? 'Preparing Summary...' : 'Preview & Prepare Reservation'}
                  </button>
                </form>
              )}
            </SectionReveal>
          </div>

          {/* Right: Contact Details */}
          <div className="w-full lg:w-[45%]">
            <SectionReveal
              delay={0.2}
              className="bg-deep-emerald text-warm-ivory rounded-3xl shadow-xl p-8 md:p-12 h-full flex flex-col"
            >
              <h2 className="font-display text-3xl text-champagne-gold mb-8">Contact Information</h2>

              <div className="space-y-6 mb-10">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-champagne-gold/70 mb-2">Address</h3>
                  <p className="font-body leading-relaxed">
                    {siteConfig.addressLines.map((line, index) => (
                      <React.Fragment key={line}>
                        {line}
                        {index < siteConfig.addressLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest text-champagne-gold/70 mb-2">Phone</h3>
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="block hover:text-champagne-gold transition-colors mb-1"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest text-champagne-gold/70 mb-2">Email</h3>
                  <a
                    href={`mailto:${siteConfig.reservationsEmail}`}
                    className="block hover:text-champagne-gold transition-colors mb-1"
                  >
                    {siteConfig.reservationsEmail}
                  </a>
                  <a
                    href={`mailto:${siteConfig.infoEmail}`}
                    className="block hover:text-champagne-gold transition-colors"
                  >
                    {siteConfig.infoEmail}
                  </a>
                </div>

                <div className="pt-4 border-t border-champagne-gold/20">
                  <p className="text-sm">
                    <strong>Reception:</strong> 24 hours, 7 days
                  </p>
                  <p className="text-sm mt-1">
                    <strong>Reservations Team:</strong> 7am to 10pm daily
                  </p>
                </div>
              </div>

              {/* Map embed */}
              <div className="mt-auto">
                <iframe
                  src={siteConfig.mapEmbedUrl}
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
