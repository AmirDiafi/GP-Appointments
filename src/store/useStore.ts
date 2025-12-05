// /store/useStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "../types/user";
import { Preferences } from "../types/preferences";
import { Appointment } from "../types/appointment";

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  preferences: Preferences | null;
  setPreferences: (prefs: Preferences) => void;
  appointments: Appointment[];
  setAppointments: (appointments: Appointment[]) => void;
  notifications: string[];
  setNotifications: (notifications: string[]) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      preferences: null,
      setPreferences: (prefs) => set({ preferences: prefs }),
      appointments: [],
      setAppointments: (appointments) => set({ appointments }),
      notifications: [],
      setNotifications: (notifications) => set({ notifications }),
    }),
    {
      name: "healthslot-storage", // key in AsyncStorage
      storage: createJSONStorage(() => AsyncStorage), // use AsyncStorage for React Native / Expo
      partialize: (state) => ({ user: state.user }), // only persist user for now
    }
  )
);
