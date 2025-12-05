export interface Notification {
  id: string;
  appointmentId: string;
  message: string;
  read: boolean;
  timestamp: string; // ISO string
}
