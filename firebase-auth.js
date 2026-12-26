import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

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

function notifyLegacyUI(user) {
  try {
    if (user) {
      localStorage.setItem("neriah_fb_user", JSON.stringify({
        uid: user.uid,
        email: user.email || ""
      }));
    } else {
      localStorage.removeItem("neriah_fb_user");
    }
    if (typeof window.updateMembershipUI === "function") {
      window.updateMembershipUI();
    }
  } catch (_) {}
}

window.neriahAuth = auth;

window.neriahLogin = async function (email, password) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
  notifyLegacyUI(cred.user);
  return cred.user;
};

window.neriahRegister = async function (email, password) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  notifyLegacyUI(cred.user);
  return cred.user;
};

window.neriahLogout = async function () {
  await signOut(auth);
  notifyLegacyUI(null);
};

onAuthStateChanged(auth, (user) => {
  notifyLegacyUI(user);
});
