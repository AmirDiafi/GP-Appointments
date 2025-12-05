import { useStore } from "../../store/useStore";

export const usePremiumLogic = () => {
  const setUser = useStore((state) => state.setUser);
  const user = useStore((state) => state.user);

  const upgrade = () => {
    if (!user) return;

    setUser({ ...user, premium: true });
  };

  return { upgrade };
};
