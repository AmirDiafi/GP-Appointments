import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/types';
import { usePremiumLogic } from './PremiumLogic';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<AppStackParamList, 'Premium'>;

const PremiumView: React.FC<Props> = () => {
    const { upgrade } = usePremiumLogic();

    return (
        <SafeAreaView style={{ flex: 1, padding: 16 }}>
            <Text style={{ fontSize: 24 }}>Premium Features</Text>
            <Text style={{ marginVertical: 12 }}>
                Unlock instant alerts, multiple locations, and faster refreshes.
            </Text>

            <Button title="Upgrade to Premium" onPress={upgrade} />
        </SafeAreaView>
    );
};

export default PremiumView;
