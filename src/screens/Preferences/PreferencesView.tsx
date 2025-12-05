import React, { use, useState } from 'react';
import { View, Button } from 'react-native';
import Input from '../../components/Input';
import { AuthStackParamList } from '../../navigation/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useStore } from '../../store/useStore';
import { usePreferencesLogic } from './PreferencesLogic';

type Props = NativeStackScreenProps<AuthStackParamList, "Preferences">

const PreferencesView: React.FC<Props> = () => {
    const { savePreferences } = usePreferencesLogic();
    const preferences = useStore((state) => state.preferences);
    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Input placeholder="Location" />
            {/* TODO: Add appointment type selection */}
            {/* TODO: Add notification type toggles */}
            <Button title="Save Preferences" onPress={() => savePreferences(preferences!)} />
        </View>
    );
};

export default PreferencesView;
