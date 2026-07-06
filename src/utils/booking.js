import { formatDateKey } from './time';

export function generateBookingId() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `YT${yy}${mm}${dd}${rand}`;
}

const BOOKINGS_KEY = 'yashturf_bookings';

export function getAllBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking) {
  const all = getAllBookings();
  all.unshift(booking);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(all));
  return booking;
}

export function getBookingsForUser(phone) {
  return getAllBookings().filter((b) => b.phone === phone);
}

// Derives booking status from its date/time relative to now.
export function getBookingStatus(booking) {
  if (booking.cancelled) return 'cancelled';
  const now = new Date();
  const bookingEnd = new Date(`${booking.dateKey}T00:00:00`);
  bookingEnd.setMinutes(booking.endMins);
  return now.getTime() > bookingEnd.getTime() ? 'completed' : 'upcoming';
}

export function cancelBooking(bookingId) {
  const all = getAllBookings();
  const updated = all.map((b) => (b.id === bookingId ? { ...b, cancelled: true } : b));
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
}

export function isSlotOverlapping(dateKey, startMins, endMins) {
  const all = getAllBookings();
  return all.some(
    (b) =>
      !b.cancelled &&
      b.dateKey === formatDateKey(new Date(dateKey)) &&
      startMins < b.endMins &&
      endMins > b.startMins
  );
}
