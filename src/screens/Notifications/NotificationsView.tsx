import React from 'react';
import { View, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/types';
import { useNotificationsLogic } from './NotificationsLogic';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<AppStackParamList, 'Notifications'>;

const NotificationsView: React.FC<Props> = () => {
    const { notifications } = useNotificationsLogic();

    return (
        <SafeAreaView style={{ flex: 1, padding: 16 }}>
            <Text style={{ fontSize: 20, marginBottom: 16 }}>Notifications</Text>
            {notifications.map((n: any) => (
                <View key={n.id} style={{ marginBottom: 12 }}>
                    <Text>{n.message}</Text>
                </View>
            ))}
        </SafeAreaView>
    );
};

export default NotificationsView;
