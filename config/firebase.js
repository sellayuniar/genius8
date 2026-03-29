import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDBz4WwyhyIZrXw-ccyXzsDOrXJzFUp6kw",
  authDomain: "genius8-ec5df.firebaseapp.com",
  projectId: "genius8-ec5df",
  storageBucket: "genius8-ec5df.firebasestorage.app",
  messagingSenderId: "173185568748",
  appId: "1:173185568748:web:215fafc5de688fe945fac9",
  measurementId: "G-YYZJLR377F",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
