import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDashboardLogic } from "./DashboardLogic";
import { Appointment } from "../../types/appointment";
import { AppStackParamList } from "../../navigation/types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type Props = NativeStackScreenProps<AppStackParamList, "Dashboard">;


const DashboardView: React.FC<Props> = ({ navigation }) => {
    const { appointments, goToAppointmentDetails } = useDashboardLogic();

    // Filter only FUTURE appointments
    const upcomingAppointments = appointments.filter((a: Appointment) => {
        const dateTime = new Date(a.date + "T" + a.time);
        return dateTime > new Date();
    });

    return (
        <SafeAreaView style={{ flex: 1, padding: 20, backgroundColor: "white" }}>

            <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 10 }}>
                Your Appointments
            </Text>

            {/* If NO future appointments */}
            {upcomingAppointments.length === 0 && (
                <View style={{ marginTop: 40, alignItems: "center" }}>
                    <Text style={{ fontSize: 18, color: "#777" }}>
                        No upcoming appointments yet.
                    </Text>

                    <TouchableOpacity
                        style={{
                            marginTop: 20,
                            backgroundColor: "#007AFF",
                            paddingVertical: 12,
                            paddingHorizontal: 25,
                            borderRadius: 8,
                        }}
                        onPress={() => {
                            navigation.navigate('FindAppointments');
                        }}
                    >
                        <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
                            Find Appointments
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* If appointments exist */}
            {upcomingAppointments.length > 0 && (
                <FlatList
                    data={upcomingAppointments}
                    keyExtractor={(item) => item.id}
                    style={{ marginTop: 10 }}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            onPress={() => goToAppointmentDetails(item.id)}
                            style={{
                                padding: 15,
                                backgroundColor: "#F5F5F7",
                                borderRadius: 10,
                                marginBottom: 12,
                            }}
                        >
                            <Text style={{ fontSize: 18, fontWeight: "600" }}>
                                {item.clinicName}
                            </Text>
                            <Text style={{ color: "#555", marginTop: 4 }}>
                                {item.date} at {item.time}
                            </Text>
                            <Text style={{ color: "#777", marginTop: 2 }}>
                                {item.location}
                            </Text>
                            <Text style={{ marginTop: 5, color: "#007AFF", fontWeight: "600" }}>
                                View Details
                            </Text>
                        </TouchableOpacity>
                    )}
                />
            )}
        </SafeAreaView>
    );
};

export default DashboardView;
