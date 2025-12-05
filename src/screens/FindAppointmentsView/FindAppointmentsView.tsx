import React from "react";
import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FindAppointmentsView = () => {
    return (
        <SafeAreaView style={{ flex: 1, padding: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: "700", marginBottom: 16 }}>
                Find Appointments
            </Text>
            <Text style={{ fontSize: 16, color: "#555" }}>
                Search for clinics, availability, and book your next appointment.
            </Text>
        </SafeAreaView>
    );
};

export default FindAppointmentsView;
