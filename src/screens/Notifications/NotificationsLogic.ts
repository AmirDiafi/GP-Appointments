import { useStore } from "../../store/useStore";

export const useNotificationsLogic = () => {
  const notifications = useStore((state) => state.notifications || []);

  return { notifications };
};
