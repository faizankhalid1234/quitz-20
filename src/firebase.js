// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Firebase configuration
const app = initializeApp({
   apiKey: "AIzaSyDxCqBy2PPPcxY676pxYEZwAfVf9-6yLP8",
  authDomain: "quitz-app.firebaseapp.com",
  databaseURL: "https://quitz-app-default-rtdb.firebaseio.com",
  projectId: "quitz-app",
  storageBucket: "quitz-app.firebasestorage.app",
  messagingSenderId: "589319529839",
  appId: "1:589319529839:web:4cc3372203adc34897749a",
  measurementId: "G-47JQKN1ZP6"
});

export default app;
