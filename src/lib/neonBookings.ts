import { neon } from '@neondatabase/serverless';
import { BookingFormData, BookingRequest } from '../types';

const NEON_DATABASE_URL = import.meta.env.VITE_NEON_DATABASE_URL as string | undefined;

type NeonBookingRow = {
  id: string;
  specialist_id: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  description: string;
  consent: boolean;
  status: 'new' | 'in_progress' | 'completed' | 'cancelled';
  payment_status: 'unpaid' | 'paid';
  created_at: string;
};

function getClient() {
  if (!NEON_DATABASE_URL) {
    throw new Error('VITE_NEON_DATABASE_URL is not configured');
  }
  return neon(NEON_DATABASE_URL);
}

function mapRow(row: NeonBookingRow): BookingRequest {
  return {
    id: row.id,
    specialistId: row.specialist_id,
    date: row.date,
    time: row.time,
    name: row.name,
    email: row.email,
    phone: row.phone,
    description: row.description,
    consent: row.consent,
    createdAt: row.created_at,
    status: row.status,
    paymentStatus: row.payment_status
  };
}

export async function createNeonBooking(formData: BookingFormData): Promise<BookingRequest> {
  const sql = getClient();
  const id = crypto.randomUUID();

  const rows = await sql<NeonBookingRow[]>`
    insert into booking_requests (
      id, specialist_id, date, time, name, email, phone, description, consent, status, payment_status
    )
    values (
      ${id},
      ${formData.specialistId},
      ${formData.date},
      ${formData.time},
      ${formData.name},
      ${formData.email},
      ${formData.phone},
      ${formData.description},
      ${formData.consent},
      'new',
      'unpaid'
    )
    returning id, specialist_id, date, time, name, email, phone, description, consent, status, payment_status, created_at
  `;

  return mapRow(rows[0]);
}

export async function listNeonBookings(): Promise<BookingRequest[]> {
  const sql = getClient();
  const rows = await sql<NeonBookingRow[]>`
    select id, specialist_id, date, time, name, email, phone, description, consent, status, payment_status, created_at
    from booking_requests
    order by created_at desc
  `;

  return rows.map(mapRow);
}

export async function updateNeonBookingStatuses(
  id: string,
  status: BookingRequest['status'],
  paymentStatus: BookingRequest['paymentStatus']
): Promise<void> {
  const sql = getClient();
  await sql`
    update booking_requests
    set
      status = ${status ?? 'new'},
      payment_status = ${paymentStatus ?? 'unpaid'},
      updated_at = now()
    where id = ${id}
  `;
}
