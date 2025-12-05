export interface Preferences {
  location: string; // e.g., postcode or city
  appointmentTypes: AppointmentType[];
  preferredClinics: string[]; // array of clinic IDs or names
  notificationTypes: NotificationType[];
}

export type AppointmentType = "GP" | "Nurse" | "BloodTest" | "Vaccination";
export type NotificationType = "Push" | "SMS";
