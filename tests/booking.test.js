import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppReservationUrl,
  calculateStayEstimate,
  clampGuestCount,
  formatNaira,
  getRoomById,
  parseIsoDateUtcMs,
  sanitizeTextInput,
  validateBookingRequest,
} from '../src/utils/booking.js';
import { rooms } from '../src/data/rooms.js';

test('parseIsoDateUtcMs parses valid dates and rejects impossible calendar dates', () => {
  assert.notEqual(parseIsoDateUtcMs('2026-12-28'), null);
  assert.equal(parseIsoDateUtcMs('2026-02-30'), null);
  assert.equal(parseIsoDateUtcMs('invalid-date'), null);
  assert.equal(parseIsoDateUtcMs(''), null);
});

test('calculateStayEstimate computes exact nights across DST/UTC boundaries using catalog rates', () => {
  const estimate = calculateStayEstimate({
    checkIn: '2026-03-07',
    checkOut: '2026-03-09',
    roomId: 'deluxe-suite',
  });
  assert.ok(estimate);
  assert.equal(estimate.nights, 2);
  assert.equal(estimate.nightlyRate, 75000);
  assert.equal(estimate.totalAmount, 150000);
  assert.equal(estimate.formattedTotal, '150,000');
});

test('calculateStayEstimate rejects reversed dates, zero-night stays, and unknown room IDs', () => {
  assert.equal(
    calculateStayEstimate({ checkIn: '2026-12-30', checkOut: '2026-12-30', roomId: 'classic-room' }),
    null
  );
  assert.equal(
    calculateStayEstimate({ checkIn: '2026-12-31', checkOut: '2026-12-28', roomId: 'classic-room' }),
    null
  );
  assert.equal(
    calculateStayEstimate({ checkIn: '2026-12-28', checkOut: '2026-12-30', roomId: 'tampered-room' }),
    null
  );
});

test('clampGuestCount enforces room guest limits', () => {
  assert.equal(clampGuestCount(0, 2), 1);
  assert.equal(clampGuestCount(-5, 2), 1);
  assert.equal(clampGuestCount(99, 2), 2);
  assert.equal(clampGuestCount('abc', 3), 1);
  assert.equal(clampGuestCount('3', 4), 3);
});

test('validateBookingRequest rejects past dates, capacity overflow, and invalid emails', () => {
  const base = {
    name: 'Adaeze Okonkwo',
    phone: '+234 805 000 0000',
    email: 'adaeze@example.com',
    roomType: 'classic-room',
    checkIn: '2026-12-29',
    checkOut: '2026-12-31',
    guests: '2',
    requests: 'Quiet garden room',
  };

  const pastRes = validateBookingRequest(
    { ...base, checkIn: '2026-12-20', checkOut: '2026-12-22' },
    { todayStr: '2026-12-28' }
  );
  assert.equal(pastRes.valid, false);
  assert.match(pastRes.error, /past/i);

  const overflowGuests = validateBookingRequest(
    { ...base, guests: '4' },
    { todayStr: '2026-12-28' }
  );
  assert.equal(overflowGuests.valid, false);
  assert.match(overflowGuests.error, /between 1 and 2/i);

  const badEmail = validateBookingRequest(
    { ...base, email: 'not-an-email' },
    { todayStr: '2026-12-28' }
  );
  assert.equal(badEmail.valid, false);
  assert.match(badEmail.error, /email/i);

  const ok = validateBookingRequest(base, { todayStr: '2026-12-28' });
  assert.equal(ok.valid, true);
  assert.equal(ok.sanitized.estimate.totalAmount, 90000);
});

test('sanitizeTextInput strips control characters and caps length', () => {
  const dirty = 'Hello\x00\x07\nWorld\x7f!';
  assert.equal(sanitizeTextInput(dirty, 20), 'Hello World!');
  assert.equal(sanitizeTextInput('a'.repeat(50), 10).length, 10);
});

test('buildWhatsAppReservationUrl safely URL-encodes reservation details', () => {
  const room = getRoomById('presidential-suite', rooms);
  const estimate = calculateStayEstimate({
    checkIn: '2026-12-29',
    checkOut: '2026-12-31',
    roomId: room.id,
  });
  const url = buildWhatsAppReservationUrl(
    {
      name: 'Chukwuemeka & Co',
      phone: '+2348050000000',
      roomName: room.name,
      checkIn: '2026-12-29',
      checkOut: '2026-12-31',
      guests: 2,
      requests: 'Airport transfer?',
      estimate,
    },
    '2349053344572'
  );
  assert.ok(url.startsWith('https://wa.me/2349053344572?text='));
  assert.ok(url.includes(encodeURIComponent('Chukwuemeka & Co')));
  assert.equal(formatNaira(estimate.totalAmount), '₦500,000');
});
