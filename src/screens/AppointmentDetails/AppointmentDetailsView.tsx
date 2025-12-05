import React from "react";
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppTabParamList } from "../../navigation/types";
import { useAppointmentDetailsLogic } from "./AppointmentDetailsLogic";
import { Ionicons } from "@expo/vector-icons";

type Props = NativeStackScreenProps<AppTabParamList, "AppointmentDetails">;

const AppointmentDetailsView: React.FC<Props> = ({ navigation, route }) => {
    const { appointmentId } = route.params;
    const { appointment, loading } = useAppointmentDetailsLogic(appointmentId);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={{ marginTop: 8 }}>Loading appointment...</Text>
            </View>
        );
    }

    if (!appointment) {
        return (
            <View style={styles.center}>
                <Text style={{ fontSize: 18, fontWeight: "600" }}>
                    Appointment not found
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={28} />
            </TouchableOpacity>

            <Text style={styles.title}>{appointment.clinicName}</Text>

            <View style={styles.box}>
                <Text style={styles.label}>Type</Text>
                <Text style={styles.value}>{appointment.appointmentType}</Text>

                <Text style={styles.label}>Date</Text>
                <Text style={styles.value}>
                    {new Date(appointment.date).toLocaleDateString()}
                </Text>

                <Text style={styles.label}>Time</Text>
                <Text style={styles.value}>{appointment.time}</Text>

                <Text style={styles.label}>Location</Text>
                <Text style={styles.value}>{appointment.location}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { padding: 20, flex: 1, backgroundColor: "white" },
    back: { marginBottom: 20 },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    title: { fontSize: 30, fontWeight: "700", marginBottom: 25 },
    box: {
        padding: 20,
        backgroundColor: "#F7F7F7",
        borderRadius: 14
    },
    label: { fontSize: 16, fontWeight: "600", marginTop: 10, color: "#666" },
    value: { fontSize: 18, fontWeight: "500", marginTop: 4 }
});

export default AppointmentDetailsView;
