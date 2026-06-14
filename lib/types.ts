// lib/types.ts — shared type definitions

export interface Ticket {
  id: string;
  ticket_id: string;
  user_id: string;
  user_name: string;
  phone: string;
  location: string;
  requested_date: string;
  requested_time: string;
  service: string | null;
  status: 'Pending' | 'Approved' | 'Declined';
  telegram_msg_id: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: string;
}

export interface BookingDetails {
  name?: string;
  phone?: string;
  location?: string;
  date?: string;
  time?: string;
  service?: string;
}
