export interface PreviousVisit {
  id: string;
  dateShort: string; // e.g. "OCT 17"
  year: string; // e.g. "2023"
  serviceName: string; // e.g. "Pilates Reformer"
  duration: string; // e.g. "60 mins"
  status: 'Completed' | 'Cancelled';
}

export interface Appointment {
  id: string;
  clientName: string;
  clientId: string;
  phone: string;
  email: string;
  service: string; // e.g. "Pilates Reformer", "Masaje Relajante"
  serviceType: string; // e.g. "Physical Therapy", "Counseling", "Massage", "Nutrition"
  date: string; // e.g. "Oct 24, 2023"
  time: string; // e.g. "10:00 AM"
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  notes: string;
  avatar: string;
  previousVisits: PreviousVisit[];
}

export interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  type: 'text' | 'menu' | 'slots' | 'success';
  selectedOption?: number;
  slotsData?: {
    serviceName: string;
    duration: string;
    slots: string[];
  };
}

export type Role = 'client' | 'staff';
export type StaffView = 'schedule' | 'detail';
