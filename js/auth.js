import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById("authForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    // Try signup first
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;

    // Save user profile
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name: name,
      role: role
    });

   if (role === "student") {
  window.location.href = "student.html";
} else {
  window.location.href = "alumni.html";
}

  } catch (error) {
    // If already exists → login
    try {
      await signInWithEmailAndPassword(auth, email, password);
      if (role === "student") {
  window.location.href = "student.html";
} else {
  window.location.href = "alumni.html";
}

    } catch (err) {
      message.innerText = err.message;
    }
  }
});
