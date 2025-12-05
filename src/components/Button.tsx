// /components/Button.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, GestureResponderEvent } from 'react-native';

interface ButtonProps {
    title: string;
    onPress: (event: GestureResponderEvent) => void;
    disabled?: boolean;
    color?: string;
}

const Button: React.FC<ButtonProps> = ({ title, onPress, disabled = false, color = '#1E90FF' }) => {
    return (
        <TouchableOpacity
            style={[styles.button, { backgroundColor: disabled ? '#ccc' : color }]}
            onPress={onPress}
            disabled={disabled}
        >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginVertical: 8,
    },
    text: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Button;
