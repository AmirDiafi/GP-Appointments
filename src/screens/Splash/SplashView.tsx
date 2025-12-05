import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useSplashLogic } from './SplashLogic';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Splash'>;


const SplashScreen: React.FC<Props> = () => {
    const goToLogin = useSplashLogic().goToLogin;
    return (
        <View style={styles.container}>
            <Text style={styles.logo}>HealthSlot UK</Text>
            <Text style={styles.tagline}>Never miss a GP appointment again</Text>
            <Button title="Get Started" onPress={goToLogin} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
    logo: { fontSize: 32, fontWeight: 'bold' },
    tagline: { fontSize: 16, marginVertical: 16 },
});

export default SplashScreen 
