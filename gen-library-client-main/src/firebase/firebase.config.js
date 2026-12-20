import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_apiKey,
  authDomain: import.meta.env.VITE_authDomain,
  projectId: import.meta.env.VITE_projectId,
  storageBucket: import.meta.env.VITE_storageBucket,
  messagingSenderId: import.meta.env.VITE_messagingSenderId,
  appId: import.meta.env.VITE_appId,
};

// Without these values Firebase throws on load and the whole site goes blank.
// A null auth keeps public pages working and lets login explain the problem.
const isConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId);
if (!isConfigured) {
  console.error("Firebase is not configured. Set the VITE_* variables listed in .env.example and rebuild.");
}

const auth = isConfigured ? getAuth(initializeApp(firebaseConfig)) : null;

export default auth;
