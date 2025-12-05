// /components/Input.tsx
import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';

const Input: React.FC<TextInputProps> = (props) => {
    return <TextInput style={{ ...styles.input, opacity: props.editable ? 0.5 : 1 }} {...props} />;
};

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        borderRadius: 10,
        marginVertical: 8,
        fontSize: 16,
    },
});

export default Input;
