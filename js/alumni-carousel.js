// import { db } from "./firebase.js";
// import {
//   collection,
//   getDocs
// } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// const alumniTrack = document.getElementById("alumniTrack");

// async function loadAlumniCarousel() {
//   try {
//     const snapshot = await getDocs(collection(db, "alumni"));

//     snapshot.forEach(doc => {
//       const alumni = doc.data();

//       const card = document.createElement("div");
//       card.className = "alumni-card";

//       card.innerHTML = `
//         <img src="${alumni.image || 'https://via.placeholder.com/80'}">
//         <h4>${alumni.name}</h4>
//         <p>${alumni.role} @ ${alumni.company}</p>
//       `;

//       card.onclick = () => {
//         window.location.href = `alumni.html?id=${doc.id}`;
//       };

//       alumniTrack.appendChild(card);
//     });
//   } catch (err) {
//     console.error("Failed to load alumni carousel:", err);
//   }
// }

// loadAlumniCarousel();


import { db } from "./firebase.js";
import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const alumniTrack = document.getElementById("alumniTrack");

async function loadAlumniCarousel() {
  try {
    const snapshot = await getDocs(collection(db, "alumni"));

    snapshot.forEach(doc => {
      const alumni = doc.data();

      const card = document.createElement("div");
      card.className = "alumni-card";

      card.innerHTML = `
        <img src="${alumni.image || 'https://via.placeholder.com/80'}">
        <h4>${alumni.name}</h4>
        <p>${alumni.role} @ ${alumni.company}</p>
      `;

      card.onclick = () => {
        window.location.href = `alumni.html?id=${doc.id}`;
      };

      alumniTrack.appendChild(card);
    });
  } catch (err) {
    console.error("Error loading alumni carousel:", err);
  }
}

loadAlumniCarousel();
