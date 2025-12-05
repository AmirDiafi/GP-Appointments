import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/types';
import { useSettingsLogic } from './SettingsLogic';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<AppStackParamList, 'Settings'>;

const SettingsView: React.FC<Props> = () => {
    const { logout } = useSettingsLogic();

    return (
        <SafeAreaView style={{ flex: 1, padding: 16 }}>
            <Text style={{ fontSize: 20 }}>Settings</Text>
            <Button title="Logout" onPress={logout} />
        </SafeAreaView>
    );
};

export default SettingsView;
