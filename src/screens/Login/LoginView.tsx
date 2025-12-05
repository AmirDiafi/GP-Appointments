import React, { useState } from "react";
import { Text, TouchableOpacity } from "react-native";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { useLoginLogic } from "./LoginLogic";
import { auth } from "../../../firebaseConfig";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

const LoginView: React.FC<Props> = ({ navigation }) => {
    const {
        loginWithPhone,
        loginWithGoogle,
        recaptchaVerifier,
        confirmationResult,
    } = useLoginLogic();

    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");

    const phoneDisabled = Boolean(confirmationResult);

    return (
        <SafeAreaView style={{ flex: 1, padding: 20, justifyContent: "center" }}>
            <FirebaseRecaptchaVerifierModal
                ref={recaptchaVerifier}
                firebaseConfig={auth.app.options}
            />

            <Text style={{ fontSize: 24, fontWeight: "600", textAlign: "center", marginBottom: 20 }}>
                Welcome Back
            </Text>

            {!confirmationResult ? (
                <Input
                    placeholder="Phone number (+44...)"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    editable={!phoneDisabled}
                />
            ) : (
                <Input
                    placeholder="Enter OTP"
                    value={otp}
                    onChangeText={setOtp}
                    keyboardType="number-pad"
                />
            )}

            <Button
                title={confirmationResult ? "Verify OTP" : "Send OTP"}
                onPress={() => loginWithPhone(phone, otp)}
            />

            {!confirmationResult && (
                <Button
                    title="Continue with Google"
                    onPress={loginWithGoogle}
                />
            )}

            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                <Text style={{ textAlign: "center", marginTop: 20 }}>
                    Don't have an account? Sign up
                </Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default LoginView;
