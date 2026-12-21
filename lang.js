(function () {
  const STORAGE_KEY = "neriah_lang";

  function injectStyles() {
    if (document.getElementById("neriah-lang-styles")) return;
    const style = document.createElement("style");
    style.id = "neriah-lang-styles";
    style.textContent = `
      .neriah-lang-switch {
        position: fixed;
        bottom: 18px;
        right: 18px;
        z-index: 99999;
        display: inline-flex;
        align-items: center;
        background: rgba(20, 14, 38, 0.92);
        border: 1px solid rgba(235, 198, 102, 0.65);
        border-radius: 999px;
        padding: 3px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
        backdrop-filter: blur(8px);
        font-family: inherit;
      }
      .neriah-lang-btn {
        border: none;
        background: transparent;
        color: #e8e1f5;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.5px;
        padding: 6px 12px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .neriah-lang-btn.active {
        background: linear-gradient(135deg, #f3d27a, #c99738);
        color: #160f29;
      }
    `;
    document.head.appendChild(style);
  }

  const dict = [
     ["SORUNUZU SORUN VE YILDIZA DOKUNUN.", "ASK YOUR QUESTION AND TAP THE STAR."],
 ["Sorunuzu sorun ve yıldıza dokunun.", "Ask your question and tap the star."],

     ["SORUNUZU SORUN VE YILDIZA DOKUNUN.", "ASK YOUR QUESTION AND TAP THE STAR."],
 ["SORUNUZU SORUN VE STARA DOKUNUN.", "ASK YOUR QUESTION AND TAP THE STAR."],
 ["soru şeklinde sorunuz", "ask as a question"],
 ["Soru şeklinde sorunuz", "Ask as a question"],
 ["SORU ŞEKLİNDE SORUNUZ", "ASK AS A QUESTION"],

    // --- ÜST BAR & MENÜ ---
    ["Spiritüel Rehberlik Platformu", "Spiritual Guidance Platform"],
    ["Anasayfa", "Home"],
    ["Kahve Falı", "Coffee Reading"],
    ["El Falı", "Palm Reading"],
    ["Tarot Destesi", "Tarot Deck"],
    ["Doğum Haritası", "Birth Chart"],
    ["Yildizname (Star Chart)", "Star Chart"],
    ["Yıldızname (Star Chart)", "Star Chart"],
    ["Yıldızname", "Star Chart"],
    ["Yildizname", "Star Chart"],
    ["İlişki / Sinastri", "Relationship / Synastry"],
    ["Numeroloji", "Numerology"],
    ["Katina Falı", "Katina Reading"],
    ["Sihirli Değnek", "Magic Wand"],
    ["Rüya Tabiri", "Dream Interpretation"],
    ["Bakım Arşivim", "My Readings"],
    ["KREDİLER", "CREDITS"],
    ["Krediler", "Credits"],
    ["ÖZEL BAKIM", "PRIVATE READING"],
    ["Özel Bakım", "Private Reading"],

    // --- KREDİLER ---
    ["Mevcut Bakiye:", "Current Balance:"],
    ["karşılığıdır ve PRIVATE READING erişimi için", "equals 1 TL, and for PRIVATE READING access"],
    ["karşılığıdır ve ÖZEL BAKIM erişimi için", "equals 1 TL, and for PRIVATE READING access"],
    ["1 Credits = 1 TL karşılığıdır ve PRIVATE READING erişimi için", "1 Credit = 1 TL, and for PRIVATE READING access"],
    ["1 Kredi = 1 TL karşılığıdır ve ÖZEL BAKIM erişimi için", "1 Credit = 1 TL, and for PRIVATE READING access"],
    ["gerekir.", "is required."],
    ["Ödenecek Tutar:", "Amount to Pay:"],
    ["Ödeme Yap", "Make Payment"],

    // --- SİHİRLİ DEĞNEK ---
    ["SORUNUZU SORUN VE YILDIZA DOKUNUN.", "ASK YOUR QUESTION AND TAP THE STAR."],
    ["Sorunu buraya yaz...", "Write your question here..."],

    // --- KATİNA FALI & KARTLAR ---
    ["KATİNA KARTLARIMI YORUMLA", "INTERPRET MY KATINA CARDS"],
    ["KATİNA KARTLARINIZ YORUMLANIYOR...", "INTERPRETING YOUR KATINA CARDS..."],
    ["Kartların aşk ve kader dili okunuyor...", "Reading the language of love and destiny in the cards..."],
    ["Niyetinize odaklanıp desteden kartlarınızı seçerek Katina Reading yorumunuzu alabilirsiniz.", "Focus on your intention and select your cards from the deck to receive your Katina Reading."],
    ["Mektup", "Letter"],
    ["Yüzük", "Ring"],
    ["Gemi", "Ship"],
    ["Ev", "House"],
    ["Yol", "Path"],
    ["Ağaç", "Tree"],
    ["Bulut", "Cloud"],
    ["Yılan", "Snake"],
    ["Anahtar", "Key"],
    ["Güneş", "Sun"],
    ["Ay", "Moon"],
    ["Kalp", "Heart"],
    ["Çiçek", "Flower"],
    ["Köpek", "Dog"],
    ["Tilki", "Fox"],
    ["Ayı", "Bear"],
    ["Kuş", "Bird"],
    ["Balık", "Fish"],
    ["Çapa", "Anchor"],
    ["Haç", "Cross"],
    ["Kitap", "Book"],
    ["Dağ", "Mountain"],
    ["Bahçe", "Garden"],
    ["Kule", "Tower"],
    ["Park", "Park"],
    ["Tırpan", "Scythe"],
    ["Kamçı", "Whip"],
    ["Fareler", "Mice"],
    ["Çocuk", "Child"],
    ["Leylek", "Stork"],
    ["Tabut", "Coffin"],
    ["Buket", "Bouquet"],
    ["Yüzükler", "Rings"],

    // --- TAROT KART / MODAL ---
    ["Kart", "Card"],
    ["Mevcut Hal", "Present Situation"],
    ["Geçmiş", "Past"],
    ["Gelecek", "Future"],
    ["İÇE DÖNÜŞ", "INTROSPECTION"],
    ["Ermiş", "The Hermit"],
    ["İçe dönüş, sadeleşme, tefekkür ve özle temas.", "Introspection, simplicity, contemplation, and contact with the inner self."],

    // --- İLİŞKİ / SİNASTRİ ---
    ["1. KİŞİ (SİZ)", "1ST PERSON (YOU)"],
    ["2. KİŞİ (PARTNER / ADAY)", "2ND PERSON (PARTNER / CRUSH)"],
    ["İki kişinin doğum bilgilerini ve isimlerini girin; gezegenler arası sinastri açıları, element/mizaç uyumu, büyük ebced ve Numerology rezonansıyla kapsamlı ilişki analizinizi alın.", "Enter both people's birth details and names to receive a comprehensive relationship analysis with synastry aspects, element/temperament compatibility, major abjad, and numerology resonance."],
    ["İLİŞKİ / SİNASTRİ ANALİZİNİ OLUŞTUR", "GENERATE RELATIONSHIP / SYNASTRY ANALYSIS"],
    ["Lütfen her iki kişinin de Ad Soyad, Doğum Tarihi ve Doğum Şehri bilgilerini doldurun.", "Please fill in Full Name, Date of Birth, and Birth City for both people."],

    // --- DOĞUM HARİTASI & STAR CHART ---
    ["Lütfen Doğum Tarihi, Doğum Saati ve Doğum Yeri (Ülke, İl, İlçe) alanlarını doldur.", "Please fill in Birth Date, Birth Time, and Birth Place (Country, City, District)."],
    ["YILDIZNAME YORUMUNU OLUŞTUR", "GENERATE STAR CHART READING"],
    ["Gizlilik & Şeffaflık:", "Privacy & Transparency:"],

    // --- NUMEROLOJİ ---
    ["Numerology Analysismi Oluştur", "Generate My Numerology Analysis"],
    ["Numerology Analizimi Oluştur", "Generate My Numerology Analysis"],
    ["Lütfen Ad Soyad ve Doğum Tarihi alanlarını doldurun.", "Please fill in the Full Name and Date of Birth fields."],
    ["Lütfen Ad Soyad and Doğum Tarihi alanlarını doldurun.", "Please fill in the Full Name and Date of Birth fields."]
  ];

  const sortedDict = [...dict].sort((a, b) => b[0].length - a[0].length);
  const compiledRules = sortedDict.map(([tr, en]) => ({
    regex: new RegExp(tr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"),
    en
  }));

  const originalTexts = new WeakMap();
  const originalPlaceholders = new WeakMap();
  const translatedCache = new Map();

  let observer = null;
  let isTranslating = false;
  let rafId = null;

  function translateString(text) {
    if (!text || !text.trim()) return text;
    if (translatedCache.has(text)) return translatedCache.get(text);

    let out = text.replace(/\s+/g, " ");
    for (let i = 0; i < compiledRules.length; i++) {
      out = out.replace(compiledRules[i].regex, compiledRules[i].en);
    }

    out = out
      .replace(/\bAdı ve Soyadı\b/g, "Full Name")
      .replace(/\bAd Soyad\b/g, "Full Name")
      .replace(/\bAnne Adı\b/g, "Mother's Name")
      .replace(/\bDoğum Tarihi\b/g, "Date of Birth")
      .replace(/\bDoğum Ülkesi\b/g, "Birth Country")
      .replace(/\bDoğum Şehri\b/g, "Birth City")
      .replace(/\bDoğum Yeri\b/g, "Birth Place")
      .replace(/\bDoğum Saati\b/g, "Birth Time")
      .replace(/\bYıldızname\b/gi, "Star Chart")
      .replace(/\bYildizname\b/gi, "Star Chart")
      .replace(/\bYıldız\b/gi, "Star")
      .replace(/\bLütfen\s+([^\n]+?)\s+alanlarını doldurun\.?/g, "Please fill in $1.")
      .replace(/\bLütfen\s+([^\n]+?)\s+alanlarını doldur\.?/g, "Please fill in $1.")
      .replace(/\band\s+(?=Doğum|Ad|Anne)/g, "and ");

    translatedCache.set(text, out);
    return out;
  }

  function updateSwitcherUI(lang) {
    const btns = document.querySelectorAll(".neriah-lang-btn");
    for (let i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("active", btns[i].dataset.lang === lang);
    }
  }

  function applyLanguage(lang) {
    const normalizedLang = lang === "en" ? "en" : "tr";
    localStorage.setItem(STORAGE_KEY, normalizedLang);
    window.NERIAH_LANG = normalizedLang;
    document.documentElement.lang = normalizedLang;

    if (observer) observer.disconnect();
    isTranslating = true;

    try {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentNode;
        if (!parent) continue;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA") continue;
        if (parent.closest && parent.closest(".neriah-lang-switch")) continue;

        if (!originalTexts.has(node)) {
          originalTexts.set(node, node.nodeValue);
        }

        const original = originalTexts.get(node);
        if (normalizedLang === "en") {
          const translated = translateString(original);
          if (node.nodeValue !== translated) node.nodeValue = translated;
        } else {
          if (node.nodeValue !== original) node.nodeValue = original;
        }
      }

      const inputs = document.querySelectorAll("input[placeholder], textarea[placeholder]");
      for (let i = 0; i < inputs.length; i++) {
        const el = inputs[i];
        if (!originalPlaceholders.has(el)) {
          originalPlaceholders.set(el, el.getAttribute("placeholder"));
        }
        const orig = originalPlaceholders.get(el);
        const next = normalizedLang === "en" ? translateString(orig) : orig;
        if (el.getAttribute("placeholder") !== next) {
          el.setAttribute("placeholder", next);
        }
      }

      const options = document.querySelectorAll("select option");
      for (let i = 0; i < options.length; i++) {
        const opt = options[i];
        if (!originalTexts.has(opt)) {
          originalTexts.set(opt, opt.textContent);
        }
        const origOpt = originalTexts.get(opt);
        const nextOpt = normalizedLang === "en" ? translateString(origOpt) : origOpt;
        if (opt.textContent !== nextOpt) {
          opt.textContent = nextOpt;
        }
      }

      updateSwitcherUI(normalizedLang);
      applyExtraScreenFixes(normalizedLang);

    } finally {
      isTranslating = false;
      if (observer && document.body) {
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
      }
    }
  }
  function applyExtraScreenFixes(lang) {
    const isEn = lang === "en";
    const wandTitle = document.querySelector(".wand-ask-title");
    if (wandTitle) {
      if (!wandTitle.dataset.trText) wandTitle.dataset.trText = wandTitle.textContent.trim();
      wandTitle.textContent = isEn ? "ASK YOUR QUESTION AND TAP THE STAR." : wandTitle.dataset.trText;
    }

    const wandInput = document.getElementById("wandQuestion");
    if (wandInput) {
      if (!wandInput.dataset.trPh) wandInput.dataset.trPh = wandInput.getAttribute("placeholder") || "";
      wandInput.setAttribute("placeholder", isEn ? "Write your question here..." : wandInput.dataset.trPh);
    }
  }

  function createSwitcher() {
    if (document.querySelector(".neriah-lang-switch")) return;
    const wrap = document.createElement("div");
    wrap.className = "neriah-lang-switch";
    wrap.innerHTML = `
      <button type="button" class="neriah-lang-btn" data-lang="tr">TR</button>
      <button type="button" class="neriah-lang-btn" data-lang="en">EN</button>
    `;
    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".neriah-lang-btn");
      if (!btn) return;
      if (rafId) cancelAnimationFrame(rafId);
      applyLanguage(btn.dataset.lang);
    });
    document.body.appendChild(wrap);
  }

  function init() {
    injectStyles();
    createSwitcher();
    const saved = localStorage.getItem(STORAGE_KEY) || "tr";

    observer = new MutationObserver(() => {
      if (isTranslating) return;
      if ((localStorage.getItem(STORAGE_KEY) || "tr") !== "en") return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if ((localStorage.getItem(STORAGE_KEY) || "tr") !== "en") return;
        applyLanguage("en");
      });
    });

    applyLanguage(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
