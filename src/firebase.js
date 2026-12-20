/**
 * firebase.js
 * Firebase configuration and service initialization.
 * 
 * Initializes Firebase services:
 * - Authentication for user management
 * - Firestore for data storage
 * 
 * @important This file contains sensitive configuration data
 * In production, these values should be stored in environment variables
 */

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

/**
 * Firebase configuration object
 * Contains credentials and identifiers for the Firebase project
 * 
 * @config
 * @property {string} apiKey - Firebase API key
 * @property {string} authDomain - Auth domain for the project
 * @property {string} projectId - Firebase project identifier
 * @property {string} storageBucket - Storage bucket location
 * @property {string} messagingSenderId - Firebase messaging ID
 * @property {string} appId - Firebase application ID
 * @property {string} measurementId - Analytics measurement ID
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase application
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);     // Authentication service
const db = getFirestore(app);  // Firestore database service

// Export initialized services for use in other components
export { auth, db };