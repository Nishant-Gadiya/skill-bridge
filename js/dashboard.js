import { auth, db } from "./firebase.js";
import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  doc,
  getDoc,
  addDoc,
  collection,
  query,
  where,
  getDocs,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


const welcome = document.getElementById("welcome");


onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  const userDoc = await getDoc(doc(db, "users", user.uid));
  const userData = userDoc.data();

  welcome.innerText = `Welcome ${userData.name}`;

 if (userData.role !== "student") {
  window.location.href = "alumni.html";
  return;
}

loadSkills(user.uid);

});

// Add Skill
document.getElementById("addSkill").addEventListener("click", async () => {
  const skill = document.getElementById("skillName").value;
  const level = document.getElementById("skillLevel").value;
  const user = auth.currentUser;

  await addDoc(collection(db, "skills"), {
    userId: user.uid,
    skillName: skill,
    level: level
  });

  loadSkills(user.uid);
});

// Load Skills
async function loadSkills(uid) {
  const q = query(collection(db, "skills"), where("userId", "==", uid));
  const snapshot = await getDocs(q);

  const list = document.getElementById("skillList");
  list.innerHTML = "";

  snapshot.forEach(docSnap => {
    const data = docSnap.data();

    const li = document.createElement("li");
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";

    li.innerHTML = `
      <span>${data.skillName} - ${data.level}</span>
      <button style="background:#dc2626;" onclick="deleteSkill('${docSnap.id}')">🗑️</button>
    `;

    list.appendChild(li);
  });
}

window.deleteSkill = async function (skillId) {
  await deleteDoc(doc(db, "skills", skillId));
  loadSkills(auth.currentUser.uid);
};

