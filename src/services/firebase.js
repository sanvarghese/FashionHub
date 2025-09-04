import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAJrWjUdpvleNhUfoSd6SvyeJazmJixlgY",
    authDomain: "login-auth-e034f.firebaseapp.com",
    projectId: "login-auth-e034f",
    storageBucket: "login-auth-e034f.firebasestorage.app",
    messagingSenderId: "1059268193413",
    appId: "1:1059268193413:web:dffeac44338c1f15f20dec"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);
export const db = getFirestore(app);
export default app;