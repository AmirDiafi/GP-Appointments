import { useStore } from "../../store/useStore";
import { Preferences } from "../../types/preferences";

export const usePreferencesLogic = () => {
  const setPreferences = useStore((state) => state.setPreferences);

  const savePreferences = (prefs: Preferences) => {
    setPreferences(prefs);
    // Later, sync to backend
  };

  return { savePreferences };
};
