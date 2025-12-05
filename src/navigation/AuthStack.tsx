// /navigation/AuthStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/Splash/SplashView';
import LoginView from '../screens/Login/LoginView';
import PreferencesScreen from '../screens/Preferences/PreferencesView';
import { AuthStackParamList } from './types';
import SignupView from '../screens/Signup/SignupView';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Preferences" component={PreferencesScreen} />
        <Stack.Screen name="Login" component={LoginView} />
        <Stack.Screen name="Signup" component={SignupView} />
    </Stack.Navigator>
);

export default AuthStack;
