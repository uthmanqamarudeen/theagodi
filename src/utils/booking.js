import { rooms } from '../data/rooms.js';
import { siteConfig } from '../config/site.js';

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Strip ASCII control characters and bound string length for safe UI/URL rendering.
 */
export const sanitizeTextInput = (value, maxLength = 300) => {
  if (typeof value !== 'string') return '';
  let cleaned = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    // Keep printable chars and newline/tab only when <= maxLength
    if (code >= 32 && code !== 127) {
      cleaned += value[i];
    } else if (code === 10 || code === 13) {
      cleaned += ' ';
    }
  }
  return cleaned.trim().slice(0, maxLength);
};

/**
 * Return local calendar date formatted as YYYY-MM-DD.
 */
export const getTodayDateString = (now = new Date()) => {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Parse a strict YYYY-MM-DD string into a UTC midnight timestamp (ms),
 * avoiding local timezone / DST off-by-one night errors.
 */
export const parseIsoDateUtcMs = (dateStr) => {
  if (typeof dateStr !== 'string' || !ISO_DATE_PATTERN.test(dateStr)) {
    return null;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const utcMs = Date.UTC(year, month - 1, day);
  const check = new Date(utcMs);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return utcMs;
};

/**
 * Format an integer Naira amount with locale separators.
 */
export const formatNaira = (amount) => {
  if (!Number.isFinite(amount)) return '₦0';
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
};

/**
 * Look up a room strictly from the authoritative local catalog.
 */
export const getRoomById = (roomId, roomCatalog = rooms) => {
  if (typeof roomId !== 'string') return null;
  return roomCatalog.find((room) => room.id === roomId) ?? null;
};

/**
 * Clamp guest count into the room's permitted [1, maxGuests] range.
 */
export const clampGuestCount = (guests, maxGuests = 4) => {
  const safeMax = Number.isInteger(maxGuests) && maxGuests >= 1 ? maxGuests : 4;
  const parsed = Number.parseInt(String(guests), 10);
  if (!Number.isFinite(parsed) || parsed < 1) return 1;
  if (parsed > safeMax) return safeMax;
  return parsed;
};

/**
 * Authoritatively calculate stay nights and total estimate from catalog prices.
 */
export const calculateStayEstimate = ({
  checkIn,
  checkOut,
  roomId,
  roomCatalog = rooms,
}) => {
  const selectedRoom = getRoomById(roomId, roomCatalog);
  if (!selectedRoom) return null;

  const inMs = parseIsoDateUtcMs(checkIn);
  const outMs = parseIsoDateUtcMs(checkOut);
  if (inMs === null || outMs === null || outMs <= inMs) {
    return null;
  }

  const nights = Math.round((outMs - inMs) / MS_PER_DAY);
  if (nights < 1) return null;

  const totalAmount = nights * selectedRoom.price;
  return {
    nights,
    nightlyRate: selectedRoom.price,
    totalAmount,
    formattedTotal: totalAmount.toLocaleString('en-NG'),
    room: selectedRoom,
  };
};

/**
 * Validate a booking / reservation request before submission or preview.
 */
export const validateBookingRequest = (
  formData,
  { todayStr = getTodayDateString(), roomCatalog = rooms } = {}
) => {
  const name = sanitizeTextInput(formData?.name, 120);
  const phone = sanitizeTextInput(formData?.phone, 40);
  const email = sanitizeTextInput(formData?.email, 160);
  const requests = sanitizeTextInput(formData?.requests, 500);
  const room = getRoomById(formData?.roomType, roomCatalog);

  if (name.length < 2) {
    return { valid: false, error: 'Please enter your full name (at least 2 characters).' };
  }

  if (phone.replace(/\D/g, '').length < 7) {
    return { valid: false, error: 'Please enter a valid contact phone number.' };
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  if (!room) {
    return { valid: false, error: 'Please select a valid room or suite.' };
  }

  const inMs = parseIsoDateUtcMs(formData?.checkIn);
  const outMs = parseIsoDateUtcMs(formData?.checkOut);
  const todayMs = parseIsoDateUtcMs(todayStr);

  if (inMs === null || outMs === null) {
    return { valid: false, error: 'Please select valid check-in and check-out dates.' };
  }

  if (todayMs !== null && inMs < todayMs) {
    return { valid: false, error: 'Check-in date cannot be in the past.' };
  }

  if (outMs <= inMs) {
    return { valid: false, error: 'Check-out date must be after check-in date.' };
  }

  const rawGuests = Number.parseInt(String(formData?.guests ?? '1'), 10);
  if (!Number.isFinite(rawGuests) || rawGuests < 1 || rawGuests > room.maxGuests) {
    return {
      valid: false,
      error: `${room.name} accommodates between 1 and ${room.maxGuests} guests.`,
    };
  }

  const estimate = calculateStayEstimate({
    checkIn: formData.checkIn,
    checkOut: formData.checkOut,
    roomId: room.id,
    roomCatalog,
  });

  if (!estimate) {
    return { valid: false, error: 'Unable to calculate reservation estimate for those dates.' };
  }

  return {
    valid: true,
    error: '',
    sanitized: {
      name,
      phone,
      email,
      roomType: room.id,
      roomName: room.name,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      guests: rawGuests,
      requests,
      estimate,
    },
  };
};

/**
 * Construct a safely URL-encoded WhatsApp concierge link with reservation details.
 */
export const buildWhatsAppReservationUrl = (summary, whatsappNumber = siteConfig.whatsappNumber) => {
  const safeDigits = String(whatsappNumber || '').replace(/\D/g, '') || '2349053344572';

  if (!summary) {
    const defaultMsg = `Hello, I would like to make a reservation at ${siteConfig.fullTitle}.`;
    return `https://wa.me/${safeDigits}?text=${encodeURIComponent(defaultMsg)}`;
  }

  const lines = [
    `Hello ${siteConfig.hotelName} Concierge,`,
    `I would like to request a reservation:`,
    `- Guest: ${sanitizeTextInput(summary.name, 120)}`,
    `- Phone: ${sanitizeTextInput(summary.phone, 40)}`,
    `- Suite: ${sanitizeTextInput(summary.roomName, 80)}`,
    `- Dates: ${summary.checkIn} to ${summary.checkOut} (${summary.estimate.nights} night${summary.estimate.nights > 1 ? 's' : ''})`,
    `- Guests: ${summary.guests}`,
    `- Estimated Total: ${formatNaira(summary.estimate.totalAmount)}`,
  ];

  if (summary.requests) {
    lines.push(`- Notes: ${sanitizeTextInput(summary.requests, 300)}`);
  }

  return `https://wa.me/${safeDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
};
