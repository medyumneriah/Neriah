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
    ["Üye Bilgileri", "Member Info"],
    ["Kredi Bakiyesi", "Credit Balance"],
    ["Profilim", "My Profile"],
    ["Kredi Yükle", "Top Up Credits"],
    ["Çıkış Yap", "Log Out"],

    // --- ANASAYFA KARŞILAMA ---
    ["HOŞ GELDİN,", "WELCOME,"],
    ["HOŞ GELDİN", "WELCOME"],
    [
      "Astroloji, yıldızname, tarot, kahve falı, el falı, numeroloji ve rüya tabiri alanlarında size özel hazırlanan analizlerle yolculuğunuza ışık tutuyoruz.",
      "We illuminate your journey with personalized analyses in astrology, star chart, tarot, coffee reading, palm reading, numerology, and dream interpretation."
    ],
    [
      "Astroloji, Yildizname (Star Chart), tarot, Coffee Reading, Palm Reading, Numerology ve Dream Interpretation alanlarında size özel hazırlanan analizlerle yolculuğunuza ışık tutuyoruz.",
      "We illuminate your journey with personalized analyses in astrology, star chart, tarot, coffee reading, palm reading, numerology, and dream interpretation."
    ],
    ["Tüm yorumlar arka planda", "All readings are carefully prepared behind the scenes by a"],
    ["gerçek bir ekip", "real team"],
    [
      "tarafından titizlikle ele alınır ve kişisel gizliliğiniz en üst düzeyde korunur.",
      "and your personal privacy is protected at the highest level."
    ],

    // --- HİZMETLER ---
    ["Verdiğimiz Hizmetler", "Our Services"],
    [
      "Aşağıdaki kartlara dokunarak doğrudan ilgili bakım sekmesine geçebilirsiniz. Yeni üyelerimiz için",
      "Tap any card below to go directly to that reading tab. For our new members,"
    ],
    ["Kahve Falı ve Sihirli Değnek", "Coffee Reading and Magic Wand"],
    ["Coffee Reading ve Magic Wand", "Coffee Reading and Magic Wand"],
    ["ilk kullanımda ücretsizdir.", "are free on first use."],
    ["İlk Hak Ücretsiz", "First Reading Free"],
    ["Özel Hizmet", "Exclusive"],
    ["Ücretsiz", "Free"],
    ["Mitoloji", "Mythology"],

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
    ["astroloji, yıldızname, tarot, kahve falı ve enerji yorumculuğu", "astrology, star chart, tarot, coffee reading, and energy reading"],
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

    // --- YÜKLEME / ANALİZ EKRANLARI ---
    ["NERİAH KAHVE FALINIZI YORUMLUYOR..", "NERİAH IS INTERPRETING YOUR COFFEE READING..."],
    ["NERİAH KAHVE FALINIZI YORUMLUYOR...", "NERİAH IS INTERPRETING YOUR COFFEE READING..."],
    ["NERİAH KAHVE FALINIZI YORUMLADI..", "NERİAH INTERPRETED YOUR COFFEE READING..."],
    ["Fincan ve tabak izleriniz niyetinizle birlikte inceleniyor...", "Your cup and saucer patterns are being analyzed with your intention..."],
    ["NERİAH EL FALINIZI YORUMLUYOR...", "NERİAH IS INTERPRETING YOUR PALM READING..."],
    ["Avuç içi çizgileriniz inceleniyor...", "Your palm lines are being analyzed..."],
    ["NERİAH TAROT KARTLARINIZI YORUMLUYOR...", "NERİAH IS INTERPRETING YOUR TAROT CARDS..."],
    ["NERİAH DOĞUM HARİTANIZI HESAPLIYOR...", "NERİAH IS CALCULATING YOUR BIRTH CHART..."],
    ["NERİAH YILDIZNAMENİZİ HAZIRLIYOR...", "NERİAH IS PREPARING YOUR STAR CHART..."],
    ["NERİAH RÜYANIZI YORUMLUYOR...", "NERİAH IS INTERPRETING YOUR DREAM..."],
    ["Yorumunuz hazırlanıyor...", "Your reading is being prepared..."],
    ["Lütfen bekleyin...", "Please wait..."],
    ["Analiz ediliyor...", "Analyzing..."],

    // --- KREDİ UYARI MODALI ---
    ["Kredi Gerekli", "Credits Required"],
    ["Kredi Satın Al", "Buy Credits"],
    ["KİLİDİ AÇ", "UNLOCK"],
    ["Kilidi Aç", "Unlock"],
    ["Kapat", "Close"],
    ["Tek kullanımlık hizmetten sonra sekme tekrar kilitlenecektir.", "The tab will lock again after this single-use reading."],
    ["Mevcut bakiyeniz:", "Current balance:"],

    // --- KREDİLER SEKMESİ ---
    ["Mevcut Bakiye:", "Current Balance:"],
    ["karşılığıdır ve PRIVATE READING erişimi için", "equals 1 TL, and for PRIVATE READING access"],
    ["karşılığıdır ve ÖZEL BAKIM erişimi için", "equals 1 TL, and for PRIVATE READING access"],
    ["1 Credits = 1 TL karşılığıdır ve PRIVATE READING erişimi için", "1 Credit = 1 TL, and for PRIVATE READING access"],
    ["1 Kredi = 1 TL karşılığıdır ve ÖZEL BAKIM erişimi için", "1 Credit = 1 TL, and for PRIVATE READING access"],
    ["gerekir.", "is required."],
    ["Kredi Seçimi (1 Credits = 1 TL)", "Select Credits (1 Credit = 1 TL)"],
    ["Kredi Seçimi (1 Kredi = 1 TL)", "Select Credits (1 Credit = 1 TL)"],
    ["Ödeme Yapan Ad Soyad *", "Payer Full Name *"],
    ["Adınız Soyadınız", "Your Full Name"],
    ["Alınacak Kredi Miktarı (1 Credits = 1 TL) *", "Credit Amount to Purchase (1 Credit = 1 TL) *"],
    ["Ödenecek Tutar:", "Amount to Pay:"],
    ["Ödeme Yap", "Make Payment"],

    // --- ÖZEL BAKIM SEKMESİ ---
    ["UYARI : Private Reading yaptırmanız için", "WARNING: You need"],
    ["UYARI : Özel Bakım yaptırmanız için", "WARNING: You need"],
    ["gereklidir.", "for a Private Reading."],
    ["Şu anki bakiyeniz", "Your current balance is"],
    ["eksik:", "short:"],
    ["Kredi almak için", "To buy credits, go to the"],
    ["kısmına gidebilirsiniz.", "section."],
    ["Krediler Kısmına Git", "Go to Credits"],
    ["Credits Al)", "Credits)"],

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
    ["Lütfen önce sağ veya sol elinizin avuç içi fotoğrafını yükleyin.", "Please upload a photo of your right or left palm first."],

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
    [
      "Önce en az bir açıdan kahve fincanı veya fincan tabağı fotoğrafı yüklemelisin.",
      "Please upload at least one photo of your coffee cup or saucer first."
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
    ["5 Kartlık Açılım", "5-Card Spread"],
    ["10 Kartlık Kelt Haçı", "10-Card Celtic Cross"],
    ["Genel Yaşam", "General Life"],
    ["Aşk & İlişkiler", "Love & Relationships"],
    ["Kariyer & İş", "Career & Work"],
    ["Para & Bereket", "Money & Abundance"],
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
    ],
    [
      "Lütfen Doğum Tarihi, Doğum Saati ve Doğum Yeri (Ülke, İl, İlçe) alanlarını doldur.",
      "Please fill in Birth Date, Birth Time, and Birth Place (Country, City, District)."
    ],

    // --- STAR CHART SEKMESİ ---
    [
      "Yildizname (Star Chart) Analizi (Klasik İlm-i Nücum, Büyük Ebced & Mizaç)",
      "Star Chart Analysis (Classical Ilm al-Nujum, Major Abjad & Temperament)"
    ],
    [
      "Yıldızname Analizi (Klasik İlm-i Nücum, Büyük Ebced & Mizaç)",
      "Star Chart Analysis (Classical Ilm al-Nujum, Major Abjad & Temperament)"
    ],
    [
      "Bilgilerinizi eksiksiz girerek size özel hazırlanan kapsamlı ve detaylı Yildizname (Star Chart) yorumunuzu alabilirsiniz.",
      "Enter your details completely to receive your comprehensive and detailed personalized Star Chart reading."
    ],
    ["Adı ve Soyadı *", "Full Name *"],
    ["Adınız ve Soyadınız", "Your Full Name"],
    ["Anne Adı *", "Mother's Name *"],
    ["Anne Adı", "Mother's Name"],
    ["Doğum Saati (Bilinmiyorsa boş bırakın)", "Birth Time (Leave blank if unknown)"],
    ["Doğum Ülkesi *", "Birth Country *"],
    ["Doğum Şehri *", "Birth City *"],
    ["Doğum İlçesi (Varsa)", "Birth District (Optional)"],
    ["Cinsiyet (İsteğe bağlı)", "Gender (Optional)"],
    ["Belirtmek istemiyorum", "Prefer not to say"],
    ["Kadın", "Female"],
    ["Erkek", "Male"],
    ["Diğer", "Other"],
    [
      "Gizlilik & Şeffaflık: Girdiğiniz bilgiler yalnızca size özel hesaplama ve yorum için kullanılır; başka üyelerin verileriyle karıştırılmaz. Doğum saati girilmezse Yükselen burç, MC/IC ve evler kesin hesaplanmış gibi sunulmaz.",
      "Privacy & Transparency: The information you enter is used solely for your personalized calculation and reading; it is never mixed with other members' data. If birth time is omitted, Rising sign, MC/IC, and houses are not presented as exact."
    ],
    ["YILDIZNAME YORUMUNU OLUŞTUR", "GENERATE STAR CHART READING"],
    [
      "Bilgilerinizi girerek size özel uzun ve detaylı Yildizname (Star Chart) yorumunuzu oluşturabilirsiniz.",
      "Enter your details to generate your long and detailed personalized Star Chart reading."
    ],
    [
      "Lütfen Adı ve Soyadı, Mother's Name, Doğum Tarihi, Doğum Ülkesi and Doğum Şehri alanlarını doldurun.",
      "Please fill in Full Name, Mother's Name, Birth Date, Birth Country, and Birth City."
    ],
    [
      "Lütfen Adı ve Soyadı, Anne Adı, Doğum Tarihi, Doğum Ülkesi ve Doğum Şehri alanlarını doldurun.",
      "Please fill in Full Name, Mother's Name, Birth Date, Birth Country, and Birth City."
    ],

    // --- İLİŞKİ / SİNASTRİ SEKMESİ ---
    ["Relationship / Synastry Analizi", "Relationship / Synastry Analysis"],
    ["İlişki / Sinastri Analizi", "Relationship / Synastry Analysis"],
    [
      "İki kişinin doğum bilgilerini ve isimlerini girin; gezegenler arası sinastri açıları, element/mizaç uyumu, büyük ebced ve Numerology rezonansıyla kapsamlı ilişki analizinizi alın.",
      "Enter both people's birth details and names to receive a comprehensive relationship analysis with synastry aspects, element/temperament compatibility, major abjad, and numerology resonance."
    ],
    ["1. KİŞİ (SİZ)", "1ST PERSON (YOU)"],
    ["2. KİŞİ (PARTNER / ADAY)", "2ND PERSON (PARTNER / CRUSH)"],
    ["Ad Soyad *", "Full Name *"],
    ["Örn: Ayşe Yılmaz", "e.g., Jane Doe"],
    ["Örn: Mehmet Kaya", "e.g., John Smith"],
    ["Doğum Saati (Opsiyonel)", "Birth Time (Optional)"],
    ["İlişki Türü *", "Relationship Type *"],
    ["Romantic Relationship / Sevgili", "Romantic Relationship"],
    ["Romantik İlişki", "Romantic Relationship"],
    ["Evlilik / Uzun Vadeli Ortaklık", "Marriage / Long-Term Partnership"],
    ["Platonik / Yeni Tanışma", "Platonic / New Connection"],
    ["Eski Partner / Yeniden Başlama", "Ex-Partner / Fresh Start"],
    ["Arkadaşlık / Dostluk", "Friendship / Companionship"],
    ["İş / Proje Ortaklığı", "Business / Project Partnership"],
    ["Özel Niyet veya Soru (Opsiyonel)", "Special Intention or Question (Optional)"],
    ["Örn: İlişkimizin geleceği", "e.g., The future of our relationship"],
    ["İLİŞKİ / SİNASTRİ ANALİZİNİ OLUŞTUR", "GENERATE RELATIONSHIP / SYNASTRY ANALYSIS"],
    [
      "İki kişinin bilgilerini girerek detaylı sinastri uyum skorunuzu, gezegen açılarını ve kapsamlı ilişki yorumunuzu oluşturabilirsiniz.",
      "Enter both people's details to generate your detailed synastry compatibility score, planetary aspects, and comprehensive relationship reading."
    ],
    [
      "Lütfen her iki kişinin de Ad Soyad, Doğum Tarihi and Doğum Şehri bilgilerini doldurun.",
      "Please fill in Full Name, Date of Birth, and Birth City for both people."
    ],
    [
      "Lütfen her iki kişinin de Ad Soyad, Doğum Tarihi ve Doğum Şehri bilgilerini doldurun.",
      "Please fill in Full Name, Date of Birth, and Birth City for both people."
    ],

    // --- NUMEROLOJİ SEKMESİ ---
    ["Numerology Analizi", "Numerology Analysis"],
    ["Numeroloji Analizi", "Numerology Analysis"],
    [
      "Ad soyadınız ve doğum tarihinizle Yaşam Yolu, İfade (Kader), Ruh Arzusu ve Kişilik sayılarınızı hesaplayıp derinlemesine yorum alın.",
      "Calculate your Life Path, Expression (Destiny), Soul Urge, and Personality numbers with your full name and birth date for an in-depth reading."
    ],
    ["Focus Topic (İsteğe bağlı)", "Focus Topic (Optional)"],
    ["Odak Konusu (İsteğe bağlı)", "Focus Topic (Optional)"],
    ["Örn: Kariyer, aşk, kişisel gelişim...", "e.g., Career, love, personal growth..."],
    ["Numerology Analysismi Oluştur", "Generate My Numerology Analysis"],
    ["Numerology Analizimi Oluştur", "Generate My Numerology Analysis"],
    [
      "Bilgilerinizi girerek sayıların hayatınızdaki rehberliğini keşfedebilirsiniz.",
      "Enter your details to discover the guidance of numbers in your life."
    ],
    [
      "Lütfen Ad Soyad and Doğum Tarihi alanlarını doldurun.",
      "Please fill in the Full Name and Date of Birth fields."
    ],
    [
      "Lütfen Ad Soyad ve Doğum Tarihi alanlarını doldurun.",
      "Please fill in the Full Name and Date of Birth fields."
    ],

    // --- KATİNA FALI SEKMESİ ---
    [
      "Katina'nın kadim aşk ve kader destesinden kartlarınızı seçerek ilişkileriniz, kalbiniz ve geleceğiniz için derin yorum alın.",
      "Select your cards from Katina's ancient deck of love and destiny for a deep reading on your relationships, heart, and future."
    ],
    ["Niyetin veya Sorun :", "Your Intention or Question :"],
    ["3 Kartlık Hızlı Açılım", "3-Card Quick Spread"],
    ["5 Kartlık Aşk & Kader Açılımı", "5-Card Love & Destiny Spread"],
    ["3 Kartlık Hızlı Aç", "3-Card Quick Spread"],
    ["Örn: Aklımdaki kişi", "e.g., The person on my mind"],
    ["Desteyi Karıştır", "Shuffle Deck"],
    [
      "Niyetinize odaklanıp desteden kartlarınızı seçerek Katina Reading yorumunuzu alabilirsiniz.",
      "Focus on your intention and select your cards from the deck to receive your Katina Reading."
    ],

    // --- SİHİRLİ DEĞNEK SEKMESİ ---
    ["SORUNUZU SORUN VE YILDIZA DOKUNUN.", "ASK YOUR QUESTION AND TAP THE STAR."],
    ["Sorunu buraya yaz...", "Write your question here..."],
    ["soru şeklinde sorunuz", "ask as a question"],

    // --- RÜYA TABİRİ SEKMESİ ---
    [
      "Gördüğünüz rüyayı tüm ayrıntılarıyla yazın veya ses kaydı olarak anlatın. Rüyanızdaki semboller, hisler ve işaretler derinlemesine yorumlansın.",
      "Write your dream in full detail or record it as a voice note. Let the symbols, feelings, and signs in your dream be deeply interpreted."
    ],
    ["Rüyanızı buraya yazın", "Write your dream here"],
    [
      "Rüyanızda neler gördünüz? Hangi duyguları hissettiniz, renkler, mekânlar, kişiler ve olayların akışı nasıldı? Ne kadar detaylı yazarsanız yorum o kadar derinleşir...",
      "What did you see in your dream? What emotions did you feel, what were the colors, places, people, and flow of events? The more detail you share, the deeper the reading..."
    ],
    ["Ses Kaydı Başlat", "Start Voice Recording"],
    ["İsterseniz rüyanızı sesli olarak anlatabilirsiniz.", "You can also tell your dream by voice if you prefer."],
    ["Rüyamı Yorumla", "Interpret My Dream"],
    ["Rüyanızı sesli yorumlatın", "Get an audio interpretation"],
    [
      "Rüyanızı yazarak veya ses kaydı bırakarak Free ve derinlemesine Dream Interpretationnizi alabilirsiniz.",
      "You can get a free, in-depth dream interpretation by writing your dream or leaving a voice recording."
    ],
    [
      "Rüyanızı yazarak veya ses kaydı bırakarak ücretsiz ve derinlemesine rüya tabirinizi alabilirsiniz.",
      "You can get a free, in-depth dream interpretation by writing your dream or leaving a voice recording."
    ],
    [
      "Lütfen önce rüyanızı yazın veya ses kaydı olarak anlatın.",
      "Please write your dream or record a voice note first."
    ],

    // --- BAKIM ARŞİVİM SEKMESİ ---
    ["Tüm Arşivi Temizle", "Clear All Archive"],
    [
      "Daha önce yaptırdığınız tüm bakımlara buradan ulaşabilir, tekrar okuyabilir, PDF olarak indirebilir, paylaşabilir veya arşivden silebilirsiniz.",
      "You can access all your past readings here, re-read them, download as PDF, share, or delete them from your archive."
    ],
    ["NERİAH PERİ SORUNUZU CEVAPLADI", "NERİAH FAIRY ANSWERED YOUR QUESTION"],
    ["Sil", "Delete"],
    ["Tekrar Oku", "Read Again"],
    ["PDF İndir", "Download PDF"],
    ["Paylaş", "Share"]
  ];

  const sortedDict = [...dict].sort((a, b) => b[0].length - a[0].length);
  const compiledRules = sortedDict.map(([tr, en]) => ({
    trLower: tr.toLocaleLowerCase("tr-TR"),
    regex: new RegExp(tr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"),
    en
  }));

  const exactSingleWords = new Map([
    ["yeni", "New"],
    ["sil", "Delete"]
  ]);

  const originalTexts = new WeakMap();
  const originalPlaceholders = new WeakMap();
  const translatedCache = new Map();

  let observer = null;
  let isTranslating = false;
  let observerTimer = null;

  function translateString(text) {
    if (!text || !text.trim()) return text;
    if (translatedCache.has(text)) return translatedCache.get(text);

    let out = text.replace(/\s+/g, " ");
    out = out.replace(/\b(\d+)\.(\d+)\s*(Kredi|Credits)\b/gi, "$1,$2 Credits");
    out = out.replace(/\b(\d+)\s*kredi\b/gi, "$1 Credits");
    out = out.replace(/kilitlidir\.\s*Kilidi açmak için\s*(\d[\d.,]*\s*Credits)\s*gerekiyor\./gi, "is locked. You need $1 to unlock it.");
    out = out.replace(/kilidini açmak için\s*(\d[\d.,]*\s*Credits)\s*düşülecektir\./gi, "will deduct $1 to unlock.");

    const trimmed = out.trim();
    const lowerTrimmed = trimmed.toLocaleLowerCase("tr-TR");
    if (exactSingleWords.has(lowerTrimmed)) {
      const res = out.replace(trimmed, exactSingleWords.get(lowerTrimmed));
      translatedCache.set(text, res);
      return res;
    }

    const outLower = out.toLocaleLowerCase("tr-TR");
    for (let i = 0; i < compiledRules.length; i++) {
      const rule = compiledRules[i];
      if (outLower.includes(rule.trLower)) {
        out = out.replace(rule.regex, rule.en);
      }
    }

    // Kalan tekil alan/bağlaç kalıntılarını temizle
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
      .replace(/\bLütfen\s+([^\n]+?)\s+alanlarını doldurun\.?/g, "Please fill in $1.")
      .replace(/\bLütfen\s+([^\n]+?)\s+alanlarını doldur\.?/g, "Please fill in $1.")
      .replace(/(\w+),\s+and\s+(\w+)/g, "$1, $2")
      .replace(/\band\b(?=\s+(?:Doğum|Mother's|Ad|Anne|Birth))/g, "and");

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
    } finally {
      isTranslating = false;
      if (observer && document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
      }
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
      clearTimeout(observerTimer);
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
      clearTimeout(observerTimer);
      observerTimer = setTimeout(() => {
        if ((localStorage.getItem(STORAGE_KEY) || "tr") !== "en") return;
        applyLanguage("en");
      }, 250);
    });

    applyLanguage(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Yapay zeka yorumlarını otomatik İngilizce isteme
  const originalFetch = window.fetch;
  window.fetch = async function (...args) {
    const lang = localStorage.getItem(STORAGE_KEY) || "tr";
    if (lang === "en" && args[1] && typeof args[1].body === "string") {
      try {
        const bodyObj = JSON.parse(args[1].body);
        const enInstruction = "\n\nIMPORTANT: Respond entirely in fluent, natural English. Do not use Turkish.";
        if (Array.isArray(bodyObj.messages)) {
          bodyObj.messages.push({ role: "system", content: enInstruction });
          args[1].body = JSON.stringify(bodyObj);
        } else if (Array.isArray(bodyObj.contents)) {
          bodyObj.contents.push({ role: "user", parts: [{ text: enInstruction }] });
          args[1].body = JSON.stringify(bodyObj);
        } else if (typeof bodyObj.prompt === "string") {
          bodyObj.prompt += enInstruction;
          args[1].body = JSON.stringify(bodyObj);
        } else if (typeof bodyObj.message === "string") {
          bodyObj.message += enInstruction;
          args[1].body = JSON.stringify(bodyObj);
        } else if (typeof bodyObj.language === "string" || bodyObj.lang !== undefined) {
          bodyObj.language = "en";
          bodyObj.lang = "en";
          args[1].body = JSON.stringify(bodyObj);
        }
      } catch (e) {}
    }
    return originalFetch.apply(this, args);
  };
})();
