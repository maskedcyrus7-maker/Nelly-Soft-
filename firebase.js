
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAlKr0Mzvlvat0HPtd3GzOSJT39t7EpcSY",
  authDomain: "nelly-soft.firebaseapp.com",
  projectId: "nelly-soft",
  storageBucket: "nelly-soft.firebasestorage.app",
  messagingSenderId: "137872980393",
  appId: "1:137872980393:web:631bf445f5db095a7a2cb8",
  measurementId: "G-75G8N6WPN7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
