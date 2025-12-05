import { useStore } from "../../store/useStore";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppTabParamList } from "../../navigation/types";

export const useDashboardLogic = () => {
  const user = useStore((state) => state.user);
  const appointments = useStore((state) => state.appointments);
  const notifications = useStore((state) => state.notifications);

  const navigation =
    useNavigation<NativeStackNavigationProp<AppTabParamList>>();

  const goToAppointmentDetails = (appointmentId: string) => {
    navigation.navigate("AppointmentDetails", { appointmentId });
  };

  return {
    user,
    appointments,
    notifications,
    goToAppointmentDetails,
  };
};
