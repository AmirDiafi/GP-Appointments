// /navigation/types.ts

// AuthStack param list
export type AuthStackParamList = {
  Splash: undefined;
  Login: undefined;
  Preferences: undefined;
  Signup:
    | {
        phone?: string;
        phoneAlreadyVerified?: boolean;
      }
    | undefined;
};

// AppStack param list
export type AppStackParamList = {
  Dashboard: undefined;
  Notifications: undefined;
  Settings: undefined;
  Premium: undefined;
  FindAppointments: undefined;
};

export type AppTabParamList = {
  MainTabs: AppStackParamList;
  AppointmentDetails: { appointmentId: string };
};
