// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAJlodjoVDiUzo8f4FgzkoaK4bMaktpkag",
  authDomain: "healthslotuk.firebaseapp.com",
  projectId: "healthslotuk",
  storageBucket: "healthslotuk.firebasestorage.app",
  messagingSenderId: "290953274304",
  appId: "1:290953274304:web:cf08ba77cf10eedbf4de25",
  measurementId: "G-RGYRNQZ536",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Expo managed workflow only supports memory persistence for now
const auth = getAuth(app);

export { app, db, auth };
