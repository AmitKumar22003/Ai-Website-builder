import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "genwebai-70ed3.firebaseapp.com",
  projectId: "genwebai-70ed3",
  storageBucket: "genwebai-70ed3.firebasestorage.app",
  messagingSenderId: "726836651772",
  appId: "1:726836651772:web:0fb466902418846fd2d979"
};

const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const provider=new GoogleAuthProvider()

export {auth,provider}
