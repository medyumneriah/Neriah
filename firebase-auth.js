import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  addDoc,
  collection,
  onSnapshot,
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

let unsubscribeUserDoc = null;
let latestFirestoreCredits = null;
window.__neriahLastAuthError = null;

function setAuthError(scope, err) {
  window.__neriahLastAuthError = {
    scope,
    code: err?.code || "unknown",
    message: err?.message || String(err || "")
  };
  console.error(`[NERIAH ${scope}]`, err);
}

function cleanName(val) {
  return String(val || "").replace(/\s+/g, " ").trim();
}

function detectActiveTabName(explicitTab = "") {
  if (explicitTab && String(explicitTab).trim()) return String(explicitTab).trim();
  const activePanel = document.querySelector(".view-panel.active, .tab-pane.active, [data-tab].active");
  if (activePanel?.dataset?.tab) return activePanel.dataset.tab;
  if (activePanel?.id) return activePanel.id.replace(/^view-/, "");
  const activeNav = document.querySelector("nav .active, .nav-item.active, .tab-btn.active");
  return (activeNav?.textContent || document.title || "Genel").trim();
}

function getRegisterNameInput(form) {
  const ids = ["regName", "registerName", "regFullName", "fullName", "name", "adSoyad", "regAdSoyad"];
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && cleanName(el.value)) return cleanName(el.value);
  }
  if (form) {
    const el = form.querySelector(
      'input[name*="name" i], input[name*="ad" i], input[id*="name" i], input[id*="ad" i], input[placeholder*="ad" i], input[placeholder*="isim" i]'
    );
    if (el && cleanName(el.value)) return cleanName(el.value);
  }
  return "";
}

function formatCreditsTR(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return null;
  return `${n.toLocaleString("tr-TR")} Kredi`;
}

function paintCreditElements(credits) {
  const n = Number(credits);
  if (!Number.isFinite(n)) return;
  const formatted = n.toLocaleString("tr-TR");
  const text = `${formatted} Kredi`;
  try {
    ["dropdownMemberCredits", "memberPageCreditText"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.dataset.fbCredits = String(n);
        el.textContent = text;
      }
    });
    ["creditsBalanceBadge", "privateCareBalanceBadge"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = `Mevcut Bakiye: ${formatted} Kredi`;
      }
    });
  } catch (e) {
    setAuthError("paintCreditElements:id", e);
  }
  try {
    const candidates = document.querySelectorAll("[data-credit-display], .credit-balance, .member-credits");
    candidates.forEach((el) => {
      el.textContent = text;
    });
  } catch (e) {
    setAuthError("paintCreditElements:query", e);
  }
}

function wrapUpdateCreditUI() {
  if (typeof window.updateCreditUI === "function" && !window.updateCreditUI._fbWrapped) {
    const orig = window.updateCreditUI;
    const wrapped = function (...args) {
      const res = orig.apply(this, args);
      if (latestFirestoreCredits !== null) {
        paintCreditElements(latestFirestoreCredits);
      }
      return res;
    };
    wrapped._fbWrapped = true;
    window.updateCreditUI = wrapped;
  }
}

function applyFirestoreCreditsToUI(credits) {
  const rawNum = Number(credits);
  if (!Number.isFinite(rawNum)) return;
  const n = Math.max(0, Math.floor(rawNum));
  latestFirestoreCredits = n;

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      const lower = k.toLowerCase();

      if (lower.includes("neriah") && lower.includes("credit")) {
        localStorage.setItem(k, String(n));
      }

      if (lower.includes("neriah") && lower.includes("member")) {
        try {
          const parsed = JSON.parse(localStorage.getItem(k));
          if (parsed && typeof parsed === "object" && "credits" in parsed) {
            parsed.credits = n;
            localStorage.setItem(k, JSON.stringify(parsed));
          }
        } catch (_) {}
      }
    }
  } catch (e) {
    setAuthError("localStorageSync", e);
  }

  wrapUpdateCreditUI();
  paintCreditElements(n);
  try {
    if (typeof window.updateMembershipUI === "function") {
      window.updateMembershipUI();
    }
  } catch (e) {
    setAuthError("updateMembershipUI", e);
  }
  paintCreditElements(n);
  [200, 800, 2000].forEach((ms) => setTimeout(() => paintCreditElements(n), ms));
}

function syncLocalState(user, profile, preserveCreditsOnMissing = false) {
  try {
    if (user) {
      const hasProfileCredits =
        profile &&
        typeof profile.credits !== "undefined" &&
        profile.credits !== null &&
        Number.isFinite(Number(profile.credits));
      const fallbackCredits = latestFirestoreCredits !== null ? latestFirestoreCredits : 0;
      const credits = hasProfileCredits
        ? Math.max(0, Math.floor(Number(profile.credits)))
        : (preserveCreditsOnMissing ? fallbackCredits : 0);
      const name = cleanName(profile?.name || profile?.displayName || user.displayName || "");
      const payload = { uid: user.uid, email: user.email || "", name, credits };
      window.neriahFbProfile = payload;
      localStorage.setItem("neriah_fb_user", JSON.stringify(payload));
      if (hasProfileCredits || latestFirestoreCredits !== null) {
        applyFirestoreCreditsToUI(credits);
      }
    } else {
      latestFirestoreCredits = null;
      window.neriahFbProfile = null;
      localStorage.removeItem("neriah_fb_user");
    }
  } catch (e) {
    setAuthError("syncLocalState", e);
  }
}

async function ensureUserDoc(user, explicitName = "") {
  if (!user) return null;
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  const resolvedName = cleanName(explicitName || user.displayName || "");

  if (!snap.exists()) {
    const newProfile = {
      email: user.email || "",
      name: resolvedName,
      credits: 0,
      status: "aktif",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    await setDoc(ref, newProfile, { merge: true });
    return newProfile;
  }

  const data = snap.data() || {};
  if (resolvedName && !cleanName(data.name)) {
    await setDoc(ref, { name: resolvedName, updatedAt: serverTimestamp() }, { merge: true });
    return { ...data, name: resolvedName };
  }
  return data;
}

function startUserListener(user) {
  if (unsubscribeUserDoc) {
    unsubscribeUserDoc();
    unsubscribeUserDoc = null;
  }
  if (!user) return;
  const ref = doc(db, "users", user.uid);
  unsubscribeUserDoc = onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) return;
      const data = snap.data() || {};
      const hasCredits =
        typeof data.credits !== "undefined" &&
        data.credits !== null &&
        Number.isFinite(Number(data.credits));
      if (!hasCredits && latestFirestoreCredits !== null) {
        syncLocalState(user, { ...data, credits: latestFirestoreCredits }, true);
        return;
      }
      syncLocalState(user, data, true);
    },
    (err) => {
      setAuthError("onSnapshot", err);
    }
  );
}

window.neriahAuth = auth;
window.neriahDB = db;

window.neriahLogCreditUsage = async function ({ delta, tab = "", reason = "", balanceAfter = null, actor = "user" }) {
  const user = auth.currentUser;
  if (!user) return;
  const profile = window.neriahFbProfile || {};
  const payload = {
    uid: user.uid,
    name: cleanName(profile.name || user.displayName || "") || "Üye",
    email: user.email || "",
    delta: Number(delta || 0),
    tab: detectActiveTabName(tab),
    reason: String(reason || ""),
    actor: String(actor || "user"),
    balanceAfter: balanceAfter === null || balanceAfter === undefined ? null : Number(balanceAfter),
    createdAt: serverTimestamp()
  };
  try {
    await addDoc(collection(db, "creditLogs"), payload);
  } catch (err) {
    setAuthError("neriahLogCreditUsage", err);
  }
};

window.neriahLogin = async function (email, password) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
  let profile = null;
  try {
    profile = await ensureUserDoc(cred.user);
  } catch (err) {
    setAuthError("neriahLogin:ensureUserDoc", err);
  }
  syncLocalState(cred.user, profile, true);
  startUserListener(cred.user);
  return { user: cred.user, profile };
};

window.neriahRegister = async function (email, password, fullName = "") {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const resolvedName = cleanName(fullName || getRegisterNameInput(null));
  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  if (resolvedName && !cred.user.displayName) {
    try {
      await updateProfile(cred.user, { displayName: resolvedName });
    } catch (err) {
      setAuthError("neriahRegister:updateProfile", err);
    }
  }
  const profile = await ensureUserDoc(cred.user, resolvedName);
  syncLocalState(cred.user, profile, false);
  startUserListener(cred.user);
  return { user: cred.user, profile };
};

window.neriahLogout = async function () {
  if (unsubscribeUserDoc) {
    unsubscribeUserDoc();
    unsubscribeUserDoc = null;
  }
  await signOut(auth);
  syncLocalState(null, null, false);
};

window.neriahGetCredits = async function () {
  if (!auth.currentUser) return null;
  const ref = doc(db, "users", auth.currentUser.uid);
  const snap = await getDoc(ref);
  const raw = snap.exists() ? snap.data().credits : null;
  if (raw === undefined || raw === null || !Number.isFinite(Number(raw))) {
    return latestFirestoreCredits;
  }
  const credits = Math.max(0, Math.floor(Number(raw)));
  applyFirestoreCreditsToUI(credits);
  return credits;
};

window.neriahSetCredits = async function (newAmount, meta = {}) {
  if (!auth.currentUser) return null;
  const safeAmount = Math.max(0, Math.floor(Number(newAmount)));
  if (!Number.isFinite(safeAmount)) return null;
  const ref = doc(db, "users", auth.currentUser.uid);
  const snap = await getDoc(ref);
  const prevAmount = snap.exists() ? Number(snap.data().credits ?? 0) : (latestFirestoreCredits ?? safeAmount);
  await updateDoc(ref, { credits: safeAmount, updatedAt: serverTimestamp() });
  applyFirestoreCreditsToUI(safeAmount);

  const delta = safeAmount - prevAmount;
  if (meta.autoLog === true && (delta !== 0 || meta.forceLog)) {
    await window.neriahLogCreditUsage({
      delta,
      tab: meta.tab || detectActiveTabName(meta.serviceName || ""),
      reason: meta.reason || (delta < 0 ? "spend" : "update"),
      balanceAfter: safeAmount,
      actor: meta.actor || "user"
    });
  }
  return safeAmount;
};

onAuthStateChanged(auth, async (user) => {
  try {
    if (user) {
      const profile = await ensureUserDoc(user);
      syncLocalState(user, profile, true);
      startUserListener(user);
    } else {
      if (unsubscribeUserDoc) {
        unsubscribeUserDoc();
        unsubscribeUserDoc = null;
      }
      syncLocalState(null, null, false);
    }
  } catch (err) {
    setAuthError("onAuthStateChanged", err);
    syncLocalState(user, null, true);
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
    } catch (err) {
      setAuthError("loginBridge", err);
    }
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
    const fullName = getRegisterNameInput(form);
    if (!email || !password || password.length < 6) return;
    try {
      await window.neriahRegister(email, password, fullName);
    } catch (err) {
      setAuthError("registerBridge", err);
    }
  }, true);
}

function attachLogoutBridge() {
  if (typeof window.logoutMember === "function" && !window.logoutMember._fbWrapped) {
    const origLogout = window.logoutMember;
    const wrapped = async function (isAuto = false) {
      try {
        await window.neriahLogout();
      } catch (err) {
        setAuthError("logoutBridge", err);
      }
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
      window.neriahLogout().catch((err) => setAuthError("logoutClick", err));
    }
    if (latestFirestoreCredits !== null) {
      setTimeout(() => paintCreditElements(latestFirestoreCredits), 50);
    }
  }, true);
}

function attachAllBridges() {
  wrapUpdateCreditUI();
  attachLoginBridge();
  attachRegisterBridge();
  attachLogoutBridge();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", attachAllBridges);
} else {
  attachAllBridges();
}
