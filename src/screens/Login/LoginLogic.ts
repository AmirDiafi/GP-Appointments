import { useStore } from "../../store/useStore";
import { auth, db } from "../../../firebaseConfig";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import {
  signInWithPhoneNumber,
  GoogleAuthProvider,
  signInWithCredential,
  ConfirmationResult,
} from "firebase/auth";
import { Alert } from "react-native";
import * as Google from "expo-auth-session";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../navigation/types";
import { useRef, useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";

export const useLoginLogic = () => {
  const setUser = useStore((state) => state.setUser);
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const recaptchaVerifier = useRef<FirebaseRecaptchaVerifierModal>(null);
  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult>();

  const checkUserExists = async (uid: string) => {
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);
    return userSnap.exists();
  };

  // PHONE LOGIN
  const loginWithPhone = async (phone: string, code?: string) => {
    try {
      if (phone.trim() === "" && !code) {
        Alert.alert("Input Required", "Please enter your phone number.");
        return;
      }
      if (!confirmationResult) {
        const confirmation = await signInWithPhoneNumber(
          auth,
          phone,
          recaptchaVerifier.current!
        );
        setConfirmationResult(confirmation);
        Alert.alert("OTP Sent", "A verification code has been sent.");
      } else if (code) {
        const userCredential = await confirmationResult.confirm(code);

        const exists = await checkUserExists(userCredential.user.uid);
        if (exists) {
          setUserFromFirebase(userCredential.user);
          Alert.alert("Logged In", "Welcome back!");
        } else {
          Alert.alert(
            "No account found",
            "You don't have an account. Do you want to sign up?",
            [
              { text: "Cancel", style: "cancel" },
              {
                text: "Sign Up",
                onPress: () => {
                  navigation.navigate("Signup", {
                    phone: userCredential.user.phoneNumber || "",
                    phoneAlreadyVerified: true,
                  });
                },
              },
            ]
          );
        }
      }
    } catch (error: any) {
      console.log("OTP Error:", error);
      Alert.alert("Error", error.message);
    }
  };

  // GOOGLE LOGIN
  const discovery = {
    authorizationEndpoint: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenEndpoint: "https://oauth2.googleapis.com/token",
    revocationEndpoint: "https://oauth2.googleapis.com/revoke",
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
    const verifyGoogleUser = async () => {
      if (response?.type === "success") {
        const { authentication } = response;
        if (authentication?.accessToken) {
          const credential = GoogleAuthProvider.credential(
            null,
            authentication.accessToken
          );
          const userCredential = await signInWithCredential(auth, credential);
          const exists = await checkUserExists(userCredential.user.uid);
          if (exists) {
            setUserFromFirebase(userCredential.user);
            Alert.alert("Logged In", "Welcome back!");
          } else {
            Alert.alert(
              "No account found",
              "You don't have an account. Do you want to sign up?",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Sign Up",
                  onPress: () => navigation.navigate("Signup"),
                },
              ]
            );
          }
        }
      }
    };
    verifyGoogleUser();
  }, [response]);

  const loginWithGoogle = async () => {
    try {
      await promptAsync();
    } catch (err) {
      console.log("Google login error:", err);
      Alert.alert("Google Login Failed", "Try again later");
    }
  };

  const setUserFromFirebase = (firebaseUser: any) => {
    setUser({
      uid: firebaseUser.uid,
      email: firebaseUser.email || undefined,
      phone: firebaseUser.phoneNumber || undefined,
      displayName: firebaseUser.displayName || undefined,
      photoURL: firebaseUser.photoURL || undefined,
      premium: false,
    });
  };

  const goToSignup = () => navigation.navigate("Signup");

  return {
    loginWithPhone,
    loginWithGoogle,
    recaptchaVerifier,
    goToSignup,
    confirmationResult,
  };
};
