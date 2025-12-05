import { useStore } from "../../store/useStore";
import { auth, db } from "../../../firebaseConfig";
import {
  signInWithPhoneNumber,
  GoogleAuthProvider,
  signInWithCredential,
  User as FirebaseUser,
} from "firebase/auth";
import { Alert } from "react-native";
import * as Google from "expo-auth-session";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../navigation/types";
import { useRef, useState, useEffect } from "react";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { doc, setDoc } from "firebase/firestore";

export const useSignupLogic = () => {
  const setUser = useStore((state) => state.setUser);
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList>>();

  const recaptchaVerifier = useRef<FirebaseRecaptchaVerifierModal>(null);
  const [confirmationResult, setConfirmationResult] = useState<any>(null);

  // -----------------------------------------------------
  // 🔐 STEP 1: Send OTP & Verify OTP (NORMAL SIGNUP CASE)
  // -----------------------------------------------------
  const signupWithPhone = async (phone: string, name: string, otp?: string) => {
    if (!phone.startsWith("+44")) {
      Alert.alert("Invalid UK Phone", "Use UK format: +44xxxxxxxxxx");
      return;
    }
    if (!name.trim()) {
      Alert.alert("Missing Name", "Please enter your full name.");
      return;
    }

    try {
      // 1) SEND OTP
      if (!confirmationResult) {
        const confirmation = await signInWithPhoneNumber(
          auth,
          phone,
          recaptchaVerifier.current!
        );
        setConfirmationResult(confirmation);
        Alert.alert("OTP Sent", "A verification code has been sent.");
      }

      // 2) VERIFY OTP
      else if (otp) {
        const userCredential = await confirmationResult.confirm(otp);

        await createUserProfile(userCredential.user, name);

        Alert.alert("Welcome!", "Signup complete.");
      }
    } catch (error: any) {
      console.log("Signup Phone Error:", error);
      Alert.alert("Error", error.message || "Signup failed.");
    }
  };

  // -----------------------------------------------------
  // ✔ STEP 2: Signup after phone already verified in Login
  // -----------------------------------------------------
  const completeSignupAfterLogin = async (phone: string, name: string) => {
    const firebaseUser = auth.currentUser;

    if (!firebaseUser) {
      Alert.alert("Error", "No verified phone session found.");
      return;
    }

    if (!name.trim()) {
      Alert.alert("Missing Name", "Please enter your full name.");
      return;
    }

    try {
      await createUserProfile(firebaseUser, name);

      Alert.alert("Account Created", "Your account was created successfully.");
    } catch (err: any) {
      console.log("CompleteSignup Error:", err);
      Alert.alert("Error", err.message);
    }
  };

  // -----------------------------------------------------
  // 🔵 GOOGLE SIGNUP
  // -----------------------------------------------------
  const discovery = {
    authorizationEndpoint: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenEndpoint: "https://oauth2.googleapis.com/token",
  };

  const [request, response, promptAsync] = Google.useAuthRequest(
    {
      clientId:
        "141700657470-3mvhtuu4kj3d56ffajrs5hvogd1d3ba0.apps.googleusercontent.com",
      scopes: ["profile", "email"],
      redirectUri: Google.makeRedirectUri({
        native: "https://auth.expo.io/@amirdf/HealthSlotUK/",
      }),
    },
    discovery
  );

  useEffect(() => {
    if (response?.type === "success") {
      const { authentication } = response;

      if (authentication?.accessToken) {
        const credential = GoogleAuthProvider.credential(
          null,
          authentication.accessToken
        );

        signInWithCredential(auth, credential)
          .then(async (userCred) => {
            await createUserProfile(
              userCred.user,
              userCred.user.displayName || "New User"
            );
          })
          .catch((err) => {
            console.log("Google signup error:", err);
            Alert.alert("Google Signup Failed", "Try again.");
          });
      }
    }
  }, [response]);

  const signupWithGoogle = async () => {
    try {
      await promptAsync();
    } catch (err) {
      Alert.alert("Google Signup Failed", "Try again later");
    }
  };

  // -----------------------------------------------------
  // 📝 Save User to Firestore + Update Zustand + Navigate
  // -----------------------------------------------------
  const createUserProfile = async (
    firebaseUser: FirebaseUser,
    name: string
  ) => {
    await setDoc(doc(db, "users", firebaseUser.uid), {
      uid: firebaseUser.uid,
      name,
      email: firebaseUser.email || null,
      phone: firebaseUser.phoneNumber || null,
      photoURL: firebaseUser.photoURL || null,
      premium: false,
      createdAt: new Date().toISOString(),
    });

    setUser({
      uid: firebaseUser.uid,
      email: firebaseUser.email || undefined,
      phone: firebaseUser.phoneNumber || undefined,
      displayName: name,
      photoURL: firebaseUser.photoURL || undefined,
      premium: false,
    });
  };

  return {
    recaptchaVerifier,
    confirmationResult,
    signupWithPhone,
    signupWithGoogle,
    completeSignupAfterLogin,
  };
};
