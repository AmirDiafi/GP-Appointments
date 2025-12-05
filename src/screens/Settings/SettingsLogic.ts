import { auth } from "../../../firebaseConfig";
import { useStore } from "../../store/useStore";

export const useSettingsLogic = () => {
  const setUser = useStore((state) => state.setUser);

  const logout = async () => {
    await auth.signOut();
    setUser(null);
  };

  return { logout };
};
