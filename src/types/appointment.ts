import { AppointmentType } from "./preferences";

export interface Appointment {
  id: string;
  clinicName: string;
  appointmentType: AppointmentType;
  date: string; // ISO string
  time: string; // e.g., '14:30'
  location: string; // clinic postcode or address
}
