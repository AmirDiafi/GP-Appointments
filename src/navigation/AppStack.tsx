import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AppTabs from "./AppTabs";
import { AppTabParamList } from "./types";
import AppointmentDetailsView from "../screens/AppointmentDetails/AppointmentDetailsView";

const Stack = createNativeStackNavigator<AppTabParamList>();

const AppStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MainTabs" component={AppTabs} />
            <Stack.Screen
                name="AppointmentDetails"
                component={AppointmentDetailsView}
            />
        </Stack.Navigator>
    );
};

export default AppStack;
