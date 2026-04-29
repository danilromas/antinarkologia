export interface Specialist {
  id: string;
  name: string;
  title: string;
  experience: string;
  location: string;
  specialties: string[];
  description: string;
  fullBio: string;
  imageUrl: string;
  isAnonymous?: boolean;
  photoStatus?: 'real' | 'placeholder';
}

export interface BookingFormData {
  specialistId: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  description: string;
  consent: boolean;
  accountPassword?: string;
}

export interface BookingRequest extends BookingFormData {
  id: string;
  createdAt: string;
  status?: 'new' | 'in_progress' | 'completed' | 'cancelled';
  paymentStatus?: 'unpaid' | 'paid';
  cardLast4?: string;
}
