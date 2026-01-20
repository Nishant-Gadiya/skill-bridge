import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC6j3Ykaec9BX4kMazFZuzaAkN4mBuOO04",
  authDomain: "student-skill-tracker-4bc00.firebaseapp.com",
  projectId: "student-skill-tracker-4bc00",
  storageBucket: "student-skill-tracker-4bc00.firebasestorage.app",
  messagingSenderId: "670896214879",
  appId: "1:670896214879:web:181e3112b88977987d9cea"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
