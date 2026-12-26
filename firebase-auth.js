import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB6lRQnF4x_oxjN0C410DKpu8Xaue3dJQs",
  authDomain: "neriah-9fd13.firebaseapp.com",
  projectId: "neriah-9fd13",
  storageBucket: "neriah-9fd13.firebasestorage.app",
  messagingSenderId: "913715836915",
  appId: "1:913715836915:web:79a633ee5e1fd53c13c486",
  measurementId: "G-4WHPQWG0K8"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

function syncLocalState(user, profile) {
  try {
    if (user) {
      localStorage.setItem("neriah_fb_user", JSON.stringify({
        uid: user.uid,
        email: user.email || "",
        credits: profile && typeof profile.credits === "number" ? profile.credits : null
      }));
    } else {
      localStorage.removeItem("neriah_fb_user");
    }
    if (typeof window.updateMembershipUI === "function") {
      window.updateMembershipUI();
    }
  } catch (_) {}
}

async function ensureUserDoc(user) {
  if (!user) return null;
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    const newProfile = {
      email: user.email || "",
      credits: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    await setDoc(ref, newProfile, { merge: true });
    return newProfile;
  }
  return snap.data();
}

window.neriahAuth = auth;
window.neriahDB = db;

window.neriahLogin = async function (email, password) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
  const profile = await ensureUserDoc(cred.user);
  syncLocalState(cred.user, profile);
  return { user: cred.user, profile };
};

window.neriahRegister = async function (email, password) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  const profile = await ensureUserDoc(cred.user);
  syncLocalState(cred.user, profile);
  return { user: cred.user, profile };
};

window.neriahLogout = async function () {
  await signOut(auth);
  syncLocalState(null, null);
};

window.neriahGetCredits = async function () {
  if (!auth.currentUser) return null;
  const ref = doc(db, "users", auth.currentUser.uid);
  const snap = await getDoc(ref);
  return snap.exists() ? (snap.data().credits ?? 0) : 0;
};

onAuthStateChanged(auth, async (user) => {
  try {
    if (user) {
      const profile = await ensureUserDoc(user);
      syncLocalState(user, profile);
    } else {
      syncLocalState(null, null);
    }
  } catch (_) {
    syncLocalState(user, null);
  }
});

// index.html'e dokunmadan btnLoginMember tıklamasını yakala
function attachLoginBridge() {
  const btn = document.getElementById("btnLoginMember");
  if (!btn || btn.dataset.fbBound === "1") return;
  btn.dataset.fbBound = "1";

  btn.addEventListener("click", async () => {
    const emailEl = document.getElementById("loginEmail");
    const pwdEl = document.getElementById("loginPassword");
    const email = emailEl ? emailEl.value.trim().toLowerCase() : "";
    const password = pwdEl ? pwdEl.value : "";
    if (!email || !password) return;

    try {
      await window.neriahLogin(email, password);
    } catch (_) {
      // Firebase'de yoksa veya şifre uyuşmazsa eski loginMember akışı bozulmadan çalışmaya devam eder
    }
  }, true);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", attachLoginBridge);
} else {
  attachLoginBridge();
}
