(function () {
  const STORAGE_KEY = "neriah_lang";

  // Stil dosyasını otomatik ekle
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

  // Çeviri Sözlüğü (Türkçe büyük/küçük harf duyarsız)
  const dict = [
    // --- ÜST BAR & MENÜ ---
    ["Spiritüel Rehberlik Platformu", "Spiritual Guidance Platform"],
    ["Anasayfa", "Home"],
    ["Kahve Falı", "Coffee Reading"],
    ["El Falı", "Palm Reading"],
    ["Tarot Destesi", "Tarot Deck"],
    ["Doğum Haritası", "Birth Chart"],
    ["Yıldızname", "Yildizname (Star Chart)"],
    ["İlişki / Sinastri", "Relationship / Synastry"],
    ["Numeroloji", "Numerology"],
    ["Katina Falı", "Katina Reading"],
    ["Sihirli Değnek", "Magic Wand"],
    ["Rüya Tabiri", "Dream Interpretation"],
    ["Bakım Arşivim", "My Readings"],
    ["KREDİLER", "CREDITS"],
    ["ÖZEL BAKIM", "PRIVATE READING"],
    ["Üye Bilgileri", "Member Info"],
    ["Kredi Bakiyesi", "Credit Balance"],
    ["Profilim", "My Profile"],
    ["Kredi Yükle", "Top Up Credits"],
    ["Çıkış Yap", "Log Out"],

    // --- ANASAYFA KARŞILAMA ---
    ["HOŞ GELDİN,", "WELCOME,"],
    [
      "Astroloji, yıldızname, tarot, kahve falı, el falı, numeroloji ve rüya tabiri alanlarında size özel hazırlanan analizlerle yolculuğunuza ışık tutuyoruz.",
      "We illuminate your journey with personalized analyses in astrology, yildizname, tarot, coffee reading, palm reading, numerology, and dream interpretation."
    ],
    ["Tüm yorumlar arka planda", "All readings are carefully prepared behind the scenes by a"],
    ["gerçek bir ekip", "real team"],
    ["tarafından titizlikle ele alınır ve kişisel gizliliğiniz en üst düzeyde korunur.", "and your personal privacy is protected at the highest level."],

    // --- HİZMETLER ---
    ["Verdiğimiz Hizmetler", "Our Services"],
    [
      "Aşağıdaki kartlara dokunarak doğrudan ilgili bakım sekmesine geçebilirsiniz. Yeni üyelerimiz için",
      "Tap any card below to go directly to that reading tab. For our new members,"
    ],
    ["Kahve Falı ve Sihirli Değnek", "Coffee Reading and Magic Wand"],
    ["ilk kullanımda ücretsizdir.", "are free on first use."],
    ["İlk Hak Ücretsiz", "First Reading Free"],
    ["Özel Hizmet", "Exclusive"],
    ["Ücretsiz", "Free"],
    ["Mitoloji", "Mythology"],
    ["Özel Bakım", "Private Reading"],

    // --- HİZMET KART AÇIKLAMALARI ---
    [
      "4 farklı açıdan fincan ve tabak fotoğraflarınız niyetinizle birlikte incelenir.",
      "Photos of your cup and saucer from 4 different angles are analyzed along with your intention."
    ],
    [
      "Aklınızdaki soruyu sorun; doğrudan sorunuzun özüne inen detaylı bir yanıt ve tavsiye alın.",
      "Ask the question on your mind and receive a detailed answer and guidance straight to the heart of your issue."
    ],
    [
      "Büyük ve Küçük Arkana kartlarıyla pozisyon bazlı derinlikli tarot açılımı ve yorum.",
      "In-depth, position-based tarot spread and interpretation using Major and Minor Arcana cards."
    ],
    [
      "Burcuna göre hangi mitolojik karaktersin ?",
      "Which mythological character are you based on your zodiac sign?"
    ],
    [
      "Sağ ve sol elinizin avuç içi çizgileri karakter ve yaşam akışı odağında yorumlanır.",
      "The palm lines of your right and left hands are interpreted with a focus on character and life flow."
    ],
    [
      "Güneş, Yükselen (ASC) ve Tepe Noktası (MC) yerleşimleriyle kapsamlı harita analizi.",
      "Comprehensive chart analysis covering your Sun, Rising (ASC), and Midheaven (MC) placements."
    ],
    [
      "Klasik ilm-i nücum, büyük ebced, mizaç analizi ve 3 özel soru hakkıyla tam rapor.",
      "Full report including classical Ilm al-Nujum, major abjad calculation, temperament analysis, and 3 custom questions."
    ],
    [
      "Ad soyad ve doğum tarihinizle yaşam yolu, kader ve ruh arzusu sayılarınızın analizi.",
      "Analysis of your life path, destiny, and soul urge numbers using your full name and birth date."
    ],
    [
      "İki kişinin doğum haritası, gezegen açıları, mizaç, ebced ve numeroloji uyumuyla kapsamlı ilişki analizi.",
      "Comprehensive relationship analysis combining both birth charts, planetary aspects, temperament, abjad, and numerology compatibility."
    ],
    [
      "Aşk, kalp bağları ve yakın gelecek için kadim Katina destesinden kart açılımı.",
      "Card spread from the ancient Katina deck for love, emotional bonds, and the near future."
    ],
    [
      "Yazılı veya sesli olarak anlattığınız rüyaların yazılı ve sesli mistik tabiri.",
      "Written and audio mystical interpretation of dreams you share by text or voice."
    ],
    [
      "Birebir ve kapsamlı özel danışmanlık talepleriniz için WhatsApp üzerinden doğrudan iletişim.",
      "Direct communication via WhatsApp for one-on-one, comprehensive private consultation requests."
    ],

    // --- ALT BÖLÜM: GERÇEK EKİP ---
    ["Arka Planda Gerçek Bir Ekip", "A Real Team Behind the Scenes"],
    [
      "NERİAH olarak size sıradan, kopyala-yapıştır ya da otomatik kalıp cümleler sunmuyoruz. Her bir bakım talebiniz; arka planda",
      "At NERİAH, we do not give you generic, copy-pasted, or automated templates. Every single reading request is prepared behind the scenes in"
    ],
    ["astroloji, yıldızname, tarot, kahve falı ve enerji yorumculuğu", "astrology, yildizname, tarot, coffee reading, and energy reading"],
    ["alanında çalışan", "by a"],
    ["tarafından incelenerek size özel olarak hazırlanır.", "exclusively for you."],
    ["Kişiye Özel İnceleme", "Personalized Review"],
    [
      "Gönderdiğiniz fotoğraf, soru ve doğum bilgileriniz yalnızca sizin için okunur.",
      "Your submitted photos, questions, and birth details are read exclusively for you."
    ],
    ["Uzman Bakış Açısı", "Expert Perspective"],
    [
      "Geleneksel kaynaklar ve modern yorumlama dili dengeli bir üslupla birleştirilir.",
      "Traditional sources and modern interpretive language are blended in a balanced tone."
    ],
    ["Şeffaf ve Güvenilir Süreç", "Transparent & Reliable Process"],
    ["Tüm bakımlarınıza dilediğiniz zaman", "You can access all your readings anytime from the"],
    ["sekmesinden ulaşabilirsiniz.", "tab."],

    // --- ALT BÖLÜM: GİZLİLİK ---
    ["Gizliliğiniz Bizim İçin Çok Önemli", "Your Privacy Matters to Us"],
    [
      "Kişisel verilerinizi, fotoğraflarınızı ve bizimle paylaştığınız özel konularınızı korumak en büyük önceliğimizdir.",
      "Protecting your personal data, photos, and private matters shared with us is our highest priority."
    ],
    ["Üçüncü Şahıslarla Paylaşılmaz", "Never Shared With Third Parties"],
    [
      "Adınız, iletişim bilgileriniz, fincan/el fotoğraflarınız ve sorduğunuz sorular hiçbir kişi veya kurumla kesinlikle paylaşılmaz.",
      "Your name, contact details, cup/palm photos, and questions are strictly never shared with any person or organization."
    ],
    ["Tamamen Size Özel Alan", "Completely Private Space"],
    [
      "Girdiğiniz her bilgi yalnızca sizin bakımınız için işlenir; başka üyelerin kayıtları veya analizleriyle asla karıştırılmaz.",
      "Every piece of information you enter is processed solely for your reading and is never mixed with other members' records or analyses."
    ],
    ["Kontrol Her Zaman Sizde", "You Are Always in Control"],
    ["Profil sayfanızdan veya", "You can permanently delete your past records and account at any time from your profile page or the"],
    [
      "bölümünden geçmiş kayıtlarınızı ve hesabınızı istediğiniz an kalıcı olarak silebilirsiniz.",
      "section."
    ],

    // --- KREDİ UYARI MODALI ---
    ["Kredi Gerekli", "Credits Required"],
    ["Kredi Satın Al", "Buy Credits"],
    ["Kilidi Aç", "Unlock"],
    ["Kapat", "Close"],
    ["Tek kullanımlık hizmetten sonra sekme tekrar kilitlenecektir.", "The tab will lock again after this single-use reading."],
    ["Mevcut bakiyeniz:", "Current balance:"],

    // --- EL FALI SEKMESİ ---
    ["El Falı Analizi", "Palm Reading Analysis"],
    [
      "Sağ ve sol elinizin avuç içi fotoğraflarını kamera ile çekerek veya galeriden seçerek yükleyin.",
      "Upload palm photos of your right and left hands by taking a photo or choosing from your gallery."
    ],
    ["+ Sağ Elinizin Avuç İçi Fotoğrafını Yükleyin", "+ Upload Right Palm Photo"],
    ["+ Sol Elinizin Avuç İçi Fotoğrafını Yükleyin", "+ Upload Left Palm Photo"],
    ["Kamera veya Galeri", "Camera or Gallery"],
    ["El falına şimdi baktır", "Get Palm Reading Now"],

    // --- KAHVE FALI SEKMESİ ---
    ["4 Açıdan Kahve Falı", "Coffee Reading (4 Angles)"],
    [
      "Yalnızca kahve fincanının veya fincan tabağının 4 farklı açısından fotoğrafını yükle ve niyetini yaz.",
      "Upload 4 photos of your coffee cup or saucer from different angles and write your intention."
    ],
    ["+ Fincan / Tabak Fotoğrafı Yükle", "+ Upload Cup / Saucer Photo"],
    ["Niyetin veya odaklandığın konu", "Your intention or focus topic"],
    ["Örn: Aşk hayatım ve yeni iş görüşmem...", "e.g., My love life and upcoming job interview..."],
    ["Kahve Falımı Yorumla", "Interpret My Coffee Reading"],
    [
      "Yalnızca kahve fincanı veya fincan tabağı fotoğraflarını yükleyerek kahve falı yorumunu alabilirsin.",
      "You can get your reading by uploading photos of your coffee cup or saucer only."
    ],

    // --- TAROT SEKMESİ ---
    ["78 Kartlık Tam Tarot Açılımı", "Full 78-Card Tarot Reading"],
    [
      "Büyük Arkana (22 kart) ve Küçük Arkana (56 kart: Asalar, Kupalar, Kılıçlar, Tılsımlar) ile düz ve ters kart destekli gerçek tarot deneyimi.",
      "Authentic tarot experience with Major Arcana (22 cards) and Minor Arcana (56 cards: Wands, Cups, Swords, Pentacles) supporting upright and reversed cards."
    ],
    ["Açılım Tipi", "Spread Type"],
    ["Odak Konusu", "Focus Topic"],
    ["3 Kartlık Açılım", "3-Card Spread"],
    ["Genel Yaşam", "General Life"],
    ["Niyetiniz veya Sorunuz (İsteğe bağlı)", "Your Intention or Question (Optional)"],
    ["Örn: Önümüzdeki 3 ayda ilişkim / kariyerim", "e.g., My relationship / career in the next 3 months"],
    ["Ters kartları (Reversed) dahil et", "Include reversed cards"],
    ["Seçilen Kart:", "Selected Cards:"],
    ["Desteyi Karıştır & Yenile", "Shuffle & Reset Deck"],

    // --- DOĞUM HARİTASI SEKMESİ ---
    [
      "Doğum tarihi, doğum saati ve doğum yeri bilgilerini gir; yapay zeka üzerinden en doğru ve en detaylı doğum haritası analizini al.",
      "Enter your birth date, time, and place to receive an accurate and detailed AI birth chart analysis."
    ],
    ["Doğum Tarihi *", "Birth Date *"],
    ["Doğum Saati *", "Birth Time *"],
    ["Ülke *", "Country *"],
    ["İl *", "City / State *"],
    ["İlçe *", "District *"],
    ["Örn: Türkiye", "e.g., Türkiye"],
    ["Örn: İstanbul", "e.g., Istanbul"],
    ["Örn: Bakırköy", "e.g., Bakirkoy"],
    ["Doğum Haritamı Hesapla ve Yorumla", "Calculate & Interpret My Birth Chart"],
    [
      "Doğum tarihi, doğum saati ve doğum yeri bilgilerini girerek haritandaki tüm yerleşimlerin detaylı yapay zeka analizini alabilirsin.",
      "Enter your birth date, time, and place to get a detailed AI analysis of all placements in your chart."
    ]
  ];

  const exactSingleWords = new Map([["yeni", "New"]]);
  const originalTexts = new WeakMap();
  const originalPlaceholders = new WeakMap();

  function trLower(s) {
    return s.toLocaleLowerCase("tr-TR");
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function translateString(text) {
    if (!text || !text.trim()) return text;
    let result = text;

    result = result.replace(/\b(\d+)\.(\d+)\s*(Kredi|Credits)\b/gi, "$1,$2 Credits");
    result = result.replace(/\b(\d+)\s*kredi\b/gi, "$1 Credits");
    result = result.replace(/kilitlidir\.\s*Kilidi açmak için\s*(\d[\d.,]*\s*Credits)\s*gerekiyor\./gi, "is locked. You need $1 to unlock it.");
    result = result.replace(/kilidini açmak için\s*(\d[\d.,]*\s*Credits)\s*düşülecektir\./gi, "will deduct $1 to unlock.");

    const trimmed = result.trim();
    const lowerTrimmed = trLower(trimmed);
    if (exactSingleWords.has(lowerTrimmed)) {
      return result.replace(trimmed, exactSingleWords.get(lowerTrimmed));
    }

    const sorted = [...dict].sort((a, b) => b[0].length - a[0].length);
    for (const [tr, en] of sorted) {
      if (trLower(result).includes(trLower(tr))) {
        const re = new RegExp(escapeRegExp(tr), "gi");
        result = result.replace(re, en);
      }
    }

    return result;
  }

  function applyLanguage(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      const parentTag = node.parentNode && node.parentNode.tagName;
      if (parentTag === "SCRIPT" || parentTag === "STYLE") continue;
      if (node.parentNode && node.parentNode.closest(".neriah-lang-switch")) continue;

      if (!originalTexts.has(node)) {
        originalTexts.set(node, node.nodeValue);
      }

      const original = originalTexts.get(node);
      if (lang === "en") {
        const translated = translateString(original);
        if (node.nodeValue !== translated) node.nodeValue = translated;
      } else {
        if (node.nodeValue !== original) node.nodeValue = original;
      }
    }

    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
      if (!originalPlaceholders.has(el)) {
        originalPlaceholders.set(el, el.getAttribute("placeholder"));
      }
      const orig = originalPlaceholders.get(el);
      if (lang === "en") {
        el.setAttribute("placeholder", translateString(orig));
      } else {
        el.setAttribute("placeholder", orig);
      }
    });

    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.querySelectorAll(".neriah-lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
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
      applyLanguage(btn.dataset.lang);
    });
    document.body.appendChild(wrap);
  }

  function init() {
    injectStyles();
    createSwitcher();
    const saved = localStorage.getItem(STORAGE_KEY) || "tr";
    applyLanguage(saved);

    const observer = new MutationObserver(() => {
      if ((localStorage.getItem(STORAGE_KEY) || "tr") === "en") {
        applyLanguage("en");
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
