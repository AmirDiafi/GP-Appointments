import React, { useState, useEffect } from "react";
import { Text, TouchableOpacity } from "react-native";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { useSignupLogic } from "./SignupLogic";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../navigation/types";
import { auth } from "../../../firebaseConfig";

type Props = NativeStackScreenProps<AuthStackParamList, "Signup">;

const SignupView: React.FC<Props> = ({ navigation, route }) => {
    const {
        recaptchaVerifier,
        confirmationResult,
        signupWithPhone,
        signupWithGoogle,
        completeSignupAfterLogin
    } = useSignupLogic();

    // Route params if user came from login
    const alreadyVerified = route.params?.phoneAlreadyVerified || false;
    const verifiedPhone = route.params?.phone || "";

    const [phone, setPhone] = useState(verifiedPhone);
    const [name, setName] = useState("");
    const [otp, setOtp] = useState("");

    const phoneDisabled = alreadyVerified ? true : Boolean(confirmationResult);

    return (
        <SafeAreaView style={{ flex: 1, padding: 20, justifyContent: "center" }}>

            {/* Only show Recaptcha when needed */}
            {!alreadyVerified && (
                <FirebaseRecaptchaVerifierModal
                    ref={recaptchaVerifier}
                    firebaseConfig={auth.app.options}
                />
            )}

            <Text
                style={{
                    fontSize: 24,
                    fontWeight: "600",
                    textAlign: "center",
                    marginBottom: 20,
                }}
            >
                Create your account
            </Text>

            {/* Name always required */}
            <Input
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
            />

            {/* If already verified → lock phone input */}
            <Input
                placeholder="Phone number (+44...)"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                editable={!phoneDisabled}
            />

            {/* If NOT already verified → require OTP */}
            {!alreadyVerified && confirmationResult && (
                <Input
                    placeholder="Enter OTP"
                    value={otp}
                    onChangeText={setOtp}
                    keyboardType="number-pad"
                />
            )}

            {/* Primary button */}
            <Button
                title={
                    alreadyVerified
                        ? "Complete Signup"
                        : confirmationResult
                            ? "Verify OTP"
                            : "Send OTP"
                }
                onPress={() => {
                    if (alreadyVerified) {
                        completeSignupAfterLogin(phone, name);
                    } else {
                        signupWithPhone(phone, name, otp);
                    }
                }}
            />

            {/* Google signup only before OTP is sent */}
            {!alreadyVerified && !confirmationResult && (
                <Button
                    title="Sign Up with Google"
                    onPress={signupWithGoogle}
                />
            )}

            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={{ textAlign: "center", marginTop: 20 }}>
                    Already have an account? Login
                </Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default SignupView;
