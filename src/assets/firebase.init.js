// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD5hqjs9sqYCKdGAH31McJkCQn5bsM9uCQ",
  authDomain: "fir-authentication-react-e949d.firebaseapp.com",
  projectId: "fir-authentication-react-e949d",
  storageBucket: "fir-authentication-react-e949d.firebasestorage.app",
  messagingSenderId: "905346904732",
  appId: "1:905346904732:web:ba0ad5c4920e18febe3359"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth(app)