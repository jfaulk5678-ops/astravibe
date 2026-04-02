import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
let app;
try {
  if (firebaseConfig.apiKey) {
    app = initializeApp(firebaseConfig);
    console.log("🌌 AstraVibe: Cosmic Engine Ignited (Firebase Ready)");
  } else {
    console.warn("⚠️ AstraVibe: Missing Firebase API Key - Falling back to local offline mode.");
  }
} catch (error) {
  console.error("❌ AstraVibe: Failed to ignite cosmic engine:", error);
}

// Initialize Firebase services safely
export const auth = app ? getAuth(app) : ({} as any);
export const db = app ? getFirestore(app) : ({} as any);

// Authentication Providers
export const googleProvider = new GoogleAuthProvider();
