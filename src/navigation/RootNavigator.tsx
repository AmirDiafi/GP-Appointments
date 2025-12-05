import React, { useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthStack from "./AuthStack";
import AppStack from "./AppStack";
import { useStore } from "../store/useStore";
import { db } from "../../firebaseConfig";
import { User } from "../types/user";
import { collection, query, where, getDocs } from "firebase/firestore";
import { View, ActivityIndicator, Text, Image } from "react-native";

const Root = createNativeStackNavigator();

const RootNavigator = () => {
  const [loading, setLoading] = useState(true);
  const user = useStore((state) => state.user);
  const setUser = useStore((state) => state.setUser);

  // Fetch user profile from Firestore once on first app open
  const fetchUserFromDB = async (storedUser: User) => {
    try {
      if (!storedUser?.phone) return setUser(null);

      const usersRef = collection(db, "users");
      const q = query(usersRef, where("phone", "==", storedUser.phone));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        // User not found → logout
        setUser(null);
        return;
      }

      const data = snapshot.docs[0].data();
      const verifiedUser: User = {
        uid: data.uid,
        phone: data.phone,
        email: data.email || undefined,
        displayName: data.displayName || undefined,
        photoURL: data.photoURL || undefined,
        premium: data.premium || false,
      };

      setUser(verifiedUser);
    } catch (err) {
      console.log("Error fetching user from DB:", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      // Persisted user exists → fetch latest data
      fetchUserFromDB(user);
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) {
    // Splash / Loading screen
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fff",
        }}
      >
        {/* temp logo feom the net */}
        <Image
          source={{ uri: "https://picsum.photos/id/237/200/300" }} // your logo here
          style={{ width: 120, height: 120, marginBottom: 20 }}
          resizeMode="contain"
        />
        <Text style={{ fontSize: 18, color: "#555" }}>
          Loading your profile...
        </Text>
        <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />
      </View>
    );
  }

  return (
    <Root.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Root.Screen name="AppStack" component={AppStack} />
      ) : (
        <Root.Screen name="AuthStack" component={AuthStack} />
      )}
    </Root.Navigator>
  );
};

export { RootNavigator };
