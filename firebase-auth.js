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

const GAS_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbwf5LbfbbEiFF3Nvg3Erf-SrmI86AdN-cj0MBfJDk7V6cM9Nc-5rGBdmJ0uZ2TKOtzRkg/exec";

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

function formatCreditsTR(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return null;
  return `${n.toLocaleString("tr-TR")} Kredi`;
}

function syncCreditBadge(credits) {
  try {
    const formatted = formatCreditsTR(credits);
    if (!formatted) return;
    const el = document.getElementById("memberPageCreditText");
    if (el) {
      el.dataset.fbCredits = String(credits);
    }
  } catch (_) {}
}

function syncLocalState(user, profile) {
  try {
    if (user) {
      const credits = profile && typeof profile.credits === "number" ? profile.credits : null;
      const payload = {
        uid: user.uid,
        email: user.email || "",
        credits
      };
      window.neriahFbProfile = payload;
      localStorage.setItem("neriah_fb_user", JSON.stringify(payload));
      syncCreditBadge(credits);
    } else {
      window.neriahFbProfile = null;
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
window.NERIAH_GAS_URL = GAS_WEB_APP_URL;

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
  const credits = snap.exists() ? (snap.data().credits ?? 0) : 0;
  syncCreditBadge(credits);
  return credits;
};

window.neriahSpendCredits = async function (amount, reason = "usage") {
  const n = Number(amount);
  if (!Number.isFinite(n) || n <= 0) {
    return { ok: false, error: "invalid_amount" };
  }
  const user = auth.currentUser;
  if (!user || !user.email) {
    return { ok: false, error: "not_authenticated" };
  }

  try {
    await fetch(GAS_WEB_APP_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        event: "HARCA_KREDI",
        uid: user.uid,
        email: user.email.trim().toLowerCase(),
        amount: n,
        reason: String(reason || "usage")
      })
    });
    return { ok: true, sent: true };
  } catch (err) {
    return { ok: false, error: "network_error" };
  }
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
    } catch (_) {}
  }, true);
}

function attachRegisterBridge() {
  const emailEl = document.getElementById("regEmail");
  const pwdEl = document.getElementById("regPassword");
  const form = emailEl ? emailEl.closest("form") : null;
  const btn =
    document.getElementById("btnRegisterMember") ||
    (form ? form.querySelector('button[type="submit"], button:not([type="button"])') : null);

  if (!btn || btn.dataset.fbRegBound === "1") return;
  btn.dataset.fbRegBound = "1";

  btn.addEventListener("click", async () => {
    const email = emailEl ? emailEl.value.trim().toLowerCase() : "";
    const password = pwdEl ? pwdEl.value : "";
    if (!email || !password || password.length < 6) return;

    try {
      await window.neriahRegister(email, password);
    } catch (_) {}
  }, true);
}

function attachLogoutBridge() {
  if (typeof window.logoutMember === "function" && !window.logoutMember._fbWrapped) {
    const origLogout = window.logoutMember;
    const wrapped = async function (isAuto = false) {
      try {
        await window.neriahLogout();
      } catch (_) {}
      return origLogout.call(this, isAuto);
    };
    wrapped._fbWrapped = true;
    window.logoutMember = wrapped;
  }

  document.addEventListener("click", (e) => {
    const target = e.target && e.target.closest ? e.target.closest("button, a") : null;
    if (!target) return;
    const txt = (target.textContent || "").trim().toLowerCase();
    if (txt === "çıkış yap" || target.id === "btnLogoutMember") {
      window.neriahLogout().catch(() => {});
    }
  }, true);
}

function attachAllBridges() {
  attachLoginBridge();
  attachRegisterBridge();
  attachLogoutBridge();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", attachAllBridges);
} else {
  attachAllBridges();
}
