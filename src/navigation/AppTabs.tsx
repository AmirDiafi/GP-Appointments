import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import DashboardView from "../screens/Dashboard/DashboardView";
import NotificationsView from "../screens/Notifications/NotificationsView";
import SettingsView from "../screens/Settings/SettingsView";
import PremiumView from "../screens/Premium/PremiumView";
import { AppStackParamList } from "./types";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import FindAppointmentsView from "../screens/FindAppointmentsView/FindAppointmentsView";

const Tab = createBottomTabNavigator<AppStackParamList>();

const AppTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: true,
            }}
        >
            <Tab.Screen
                name="Dashboard"
                component={DashboardView}
                options={{
                    tabBarLabel: "Home",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="home-filled" size={size} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Notifications"
                component={NotificationsView}
                options={{
                    tabBarLabel: "Alerts",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="notifications-outline" size={size} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="FindAppointments"
                component={FindAppointmentsView}
                options={{
                    tabBarLabel: "Find",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="search" color={color} size={size} />
                    ),
                }}
            />


            <Tab.Screen
                name="Settings"
                component={SettingsView}
                options={{
                    tabBarLabel: "Settings",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="settings-outline" size={size} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Premium"
                component={PremiumView}
                options={{
                    tabBarLabel: "Premium",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="workspace-premium" size={size} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

export default AppTabs;
