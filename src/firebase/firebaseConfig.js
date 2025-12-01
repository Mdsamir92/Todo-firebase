// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth,GoogleAuthProvider } from 'firebase/auth';


const firebaseConfig = {
  apiKey: "AIzaSyBgwdKL3LvyXsy1DNthWyz1GeWyAvW_mAo",
  authDomain: "todo-f45f0.firebaseapp.com",
  projectId: "todo-f45f0",
  storageBucket: "todo-f45f0.firebasestorage.app",
  messagingSenderId: "537638630203",
  appId: "1:537638630203:web:35b426c65d82ab8e04fd1e",
  measurementId: "G-6CW66G59RK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export { db, auth ,app }