export interface Specialist {
  id: string;
  name: string;
  title: string;
  location: string;
  description: string;
  fullBio: string;
  imageUrl: string;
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
}
