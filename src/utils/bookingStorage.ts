import { BookingFormData, BookingRequest } from '../types';

const BOOKING_STORAGE_KEY = 'antinarkologia_booking_requests';

export function getStoredBookings(): BookingRequest[] {
  try {
    const raw = localStorage.getItem(BOOKING_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed as BookingRequest[];
  } catch {
    return [];
  }
}

export function saveBookingRequest(formData: BookingFormData): BookingRequest {
  const booking: BookingRequest = {
    ...formData,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString()
  };

  const currentBookings = getStoredBookings();
  const updated = [booking, ...currentBookings];

  localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(updated, null, 2));

  return booking;
}

export const bookingStorageKey = BOOKING_STORAGE_KEY;
