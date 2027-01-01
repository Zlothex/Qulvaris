/* ---------------------------------------------------------------
   Sitenin bütün içeriği bu dosyada. Yeni oyun eklemek için
   OYUNLAR içindeki bir bloğu kopyalayıp bilgilerini değiştir.
   Oyun bitince erkenErisim satırını sil: not ve filigran kalkar.
   --------------------------------------------------------------- */

const AYARLAR = {
  // Firebase Realtime Database adresi. Boşsa yorumlar kapalı görünür.
  // Örnek: "https://proje-adi-default-rtdb.europe-west1.firebasedatabase.app"
  firebase: "https://qulvaris-default-rtdb.europe-west1.firebasedatabase.app",
  // Firebase web ayarı (herkese açık; gizli anahtar değildir). Giriş için kullanılır.
  giris: {
    apiKey: "AIzaSyANzx6f8avnoBPbiwEM2vbwZtAQ_gzRIRc",
    authDomain: "qulvaris.firebaseapp.com",
    databaseURL: "https://qulvaris-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "qulvaris",
    storageBucket: "qulvaris.firebasestorage.app",
    messagingSenderId: "711408033699",
    appId: "1:711408033699:web:1da27d24b2606447e10416"
  },
  // Aynı tarayıcıdan aynı oyuna kaç saatte bir yorum yazılabilir
  yorumBekleme: 24
};

const OYUNLAR = [
  {
    id: "fast-lane-kings",
    fragman: "video/fast-lane-kings.mp4",
    erkenErisim: true,
    ad: "Fast Lane Kings",
    turler: ["Yarış"],
    adres: "https://zlothex.github.io/Fast-Lane-Kings/",
    kapak: "img/flk-kapak.webp",
    kisa: "500 dolar ve bir Cingöz 124 ile başla, şehrin beş çetesini yen.",
    uzun: "Cingöz 124'ünle şehre çık, sokak yarışlarına gir, kazandığın parayla arabanı güçlendir. Tur, sprint, drag ve drift yarışları seni bekliyor. Patronu yenersen bölge senin olur.",
    ozellikler: [
      "5 bölümlük kariyer, 30 sokak yarışı ve 5 patron",
      "19 semt, 4 köprü ve bir tünelden oluşan harita",
      "Cingöz 124: iç mekânı, sürücüsü ve gerçekçi motor sesiyle",
      "Boya, jant, kaput, tampon, egzoz, turbo ve nitro",
      "Yayalar, trafik ışıkları ve sinyal veren araçlarla canlı şehir",
      "Serbest gezinti, hızlı yarış ve araba galerisi yakında açılacak"
    ],
    tuslar: [["Gaz, fren", "W S"], ["Direksiyon", "A D"], ["Drift", "Boşluk"], ["Nitro", "Shift"], ["Kamera", "C"], ["Arkaya bak", "R"], ["Sinyal", "Q F"], ["Etkileşim", "E"], ["Harita", "M"], ["Yola dön", "T"], ["Vites düşür, yükselt", "Z X"], ["Duraklat", "P"]],
    diller: "Türkçe, İngilizce",
    kol: true,
    resimler: ["img/flk-1.webp", "img/flk-2.webp", "img/flk-3.webp", "img/flk-4.webp"]
  },
  {
    id: "peron-11",
    fragman: "https://youtu.be/WtpsLc7SNa8",
    // Hareketli kapak: 1280x720 sahne. Bantlar yana akar, sn = bir turun süresi.
    sahne: {
      bantlar: [
        { resim: "img/hareket/peron-a.webp", en: 1280, boy: 720, ust: 0, sn: 87 },
        { resim: "img/hareket/peron-b.webp", en: 1240, boy: 280, ust: 320, sn: 31.35 },
        { resim: "img/hareket/peron-c.webp", en: 1200, boy: 160, ust: 560, sn: 26.09 }
      ],
      kisi: { resim: "img/hareket/peron-yolcu.webp", en: 228, boy: 498, sol: 790, ust: 186, sutun: 8, satir: 4, sn: 1.164 },
      buhar: true
    },
    ad: "Peron 11",
    turler: ["Hikâye", "Bulmaca"],
    adres: "https://zlothex.github.io/Peron11/",
    kapak: "img/peron-kapak.webp",
    kisa: "1961. Tahta bir bavul, bir tren, kayıp bir ağabey.",
    uzun: "Elif, dedesi Yusuf'un tavan arasında kilitli bir bavul bulur. Kilit açılınca 1961'e dönersin: Sirkeci'den Münih'e giden trene yetişecek, dilini bilmediğin bir ülkede yolunu bulacaksın.",
    ozellikler: [
      "Bulmaca ve koşu dolu 5 bölümlük hikâye",
      "Dönemden gerçek fotoğraflar ve 8 mm filmlerle dolu hatıra defteri",
      "Pasaportunda toplanacak 18 damga",
      "Finalden sonra kendi hatıra kartpostalın",
      "Bir kez açtıktan sonra internetsiz oynanır"
    ],
    tuslar: [["Yürü", "← →"], ["Etkileşim", "Boşluk"], ["Koşuda zıpla", "Boşluk"], ["Koşuda kay", "↓"], ["Yana geç", "X"]],
    diller: "Türkçe, Almanca, İngilizce",
    kol: true,
    resimler: ["img/peron-1.webp", "img/peron-2.webp", "img/peron-3.webp", "img/peron-4.webp"]
  },
  {
    id: "bring-it-broken",
    fragman: "video/bring-it-broken.mp4",
    erkenErisim: true,
    ad: "Bring It Broken",
    turler: ["Simülasyon"],
    adres: "https://zlothex.github.io/Bring-It-Broken/",
    kapak: "img/bib-kapak.webp",
    kisa: "Küçük bir tamir dükkânı işlet. Sök, temizle, lehimle, müşteriyle pazarlık et.",
    uzun: "Bozuk telefonlar, saatler ve bilgisayarlar tezgâhına geliyor. Cihazı çevir, vidaları sök, arızalı parçayı bul ve yenisini tak. Müşterinin yüzünü oku, fiyatta anlaş, akşam dükkânı kilitleyip eve dön.",
    ozellikler: [
      "Her markanın içi farklı: üç kameralı telefonun kapağının altında gerçekten üç kamera var",
      "Su hasarı, lehim, mikroskop altında çip değişimi",
      "Oyun bilgisayarı topla, vitrine koy ve sat",
      "Karşı sokaktaki rakip dükkânla yarış",
      "Mahalle haritasından evlere tamire git",
      "Bir kez açtıktan sonra internetsiz oynanır"
    ],
    tuslar: [["Tut, çevir, sök", "Fare"], ["Oyun kolu", "Düğmeler ekranda görünür"]],
    diller: "Türkçe, İngilizce, Almanca",
    kol: true,
    resimler: ["img/bib-1.webp", "img/bib-2.webp", "img/bib-3.webp", "img/bib-4.webp"]
  },
  {
    id: "the-drained",
    fragman: "video/the-drained.mp4",
    erkenErisim: true,
    ad: "The Drained",
    turler: ["Korku", "Hikâye"],
    adres: "https://zlothex.github.io/The-Drained/",
    kapak: "img/drained-kapak.webp",
    kisa: "312 kişi bir gecede kayboldu. Göl çekildi, kasaba geri geldi.",
    uzun: "11 Ekim 1987, saat 21.47. Cedar Hollow'da kilise çanı bir kez çaldı ve bütün ışıklar söndü. Sabah kasabada kimse yoktu. Yıllar sonra göl boşaltıldı. Sen gazeteci Dean Walker'sın, deden de o gece kaybolanlardan biriydi.",
    ozellikler: [
      "Gerçek gölge düşüren el feneri; her gölgenin bir sahibi yok",
      "10 bölümlük hikâye ve üç farklı son",
      "Topladığın ipuçlarını kanıt panosunda birleştir",
      "Dolaba saklan, ayak sesleri durunca nefesini tut",
      "Sesin geldiği yönü duyarsın; kulaklıkla oyna"
    ],
    tuslar: [["Yürü", "W A S D"], ["Bak", "Fare"], ["Koş", "Shift"], ["Etkileşim, saklan", "E"], ["El feneri", "F"], ["Flaş", "C"], ["Ateş et", "Sol tık"], ["Şarjör", "R"], ["İlk yardım", "Q"], ["Zıpla, nefes tut", "Boşluk"], ["Duraklat", "P"]],
    diller: "Türkçe, İngilizce",
    kol: true,
    uyari: "Korku, ani irkiltmeler, yanıp sönen ışıklar ve kan içerir. Küçük çocuklar ve ışığa duyarlı epilepsisi olanlar için uygun değildir.",
    resimler: ["img/drained-1.webp", "img/drained-2.webp", "img/drained-3.webp", "img/drained-4.webp"]
  },
  {
    id: "snip-glow",
    fragman: "video/snip-glow.mp4",
    erkenErisim: true,
    ad: "Snip & Glow",
    turler: ["Simülasyon"],
    adres: "https://zlothex.github.io/Snip-Glow/",
    kapak: "img/snip-kapak.webp",
    kisa: "Kendi kuaför, güzellik ve makyaj salonunu kur.",
    uzun: "Saçı istediğin yerden kes, pigment karıştırıp boya, makyajı ve tırnakları tamamla. Müşteriyle pazarlık et, bahşişini topla ve salonunu dilediğin gibi döşe.",
    ozellikler: [
      "Serbest kesen makas, tel tel boyama, fön ve maşa",
      "Cilt bakımı, tıraş, makyaj ve tırnak tasarımı",
      "28 eşyayla 3D salon dekoru",
      "Gelin, mezuniyet ve defile müşterileri",
      "Önce ve sonra karşılaştırması, fotoğraf albümü",
      "Baskısız oynamak için serbest stil modu"
    ],
    tuslar: [["Bütün aletler", "Fare"]],
    diller: "Türkçe, İngilizce",
    kol: false,
    resimler: ["img/snip-1.webp", "img/snip-2.webp", "img/snip-3.webp", "img/snip-4.webp"]
  },
  {
    id: "five-days-on-titanic",
    fragman: "video/five-days-on-titanic.mp4",
    ad: "Five Days on Titanic",
    turler: ["Hikâye", "Bulmaca"],
    adres: "https://zlothex.github.io/FiveDaysOnTitanic/",
    kapak: "img/titanic-kapak.webp",
    kisa: "1912. Beş gün, yirmi filika, bir şans.",
    uzun: "Gemi kalkmadan limana yetiş, sonra beş günü gemide yaşa. Günün görevlerini bitir, insanlarla konuş ve verdiğin kararlarla son geceye hazırlan.",
    ozellikler: [
      "İki karakter: gemi işçisi ve çocuk bakıcısı",
      "25 hikâye olayı ve farklı sonlar",
      "Sıradaki işi gösteren görev defteri",
      "Geminin gerçek hikâyesini anlatan bölüm"
    ],
    tuslar: [["Yürü", "← →"], ["Zıpla", "Boşluk"], ["Etkileşim", "E"], ["Harita", "M"], ["Defter", "J"]],
    diller: "Türkçe, İngilizce, Almanca, Fransızca, İspanyolca",
    kol: true,
    resimler: ["img/titanic-1.webp", "img/titanic-2.webp", "img/titanic-3.webp", "img/titanic-4.webp"]
  },
  {
    id: "korean-game",
    fragman: "video/korean-game.mp4",
    erkenErisim: true,
    ad: "Korean Game",
    turler: ["Hikâye"],
    adres: "https://zlothex.github.io/Korean-Game/",
    kapak: "img/korean-kapak.webp",
    kisa: "Yüz borçlu, on gün, on oyun. Maskelerden biri kardeşin.",
    uzun: "Üç kış önce kardeşin Haru karlı bir gecede evden çıktı ve dönmedi. Kırmızı mühürlü bir mektup seni Dalbit Adası'na götüren son vapura bindiriyor. On gün, on oyun: sonuncu kalanın borcu silinir.",
    ozellikler: [
      "Sabır, denge, ritim ve hafıza isteyen on oyun",
      "Kendi karakterini tasarla: yüz, saç, kıyafet, kol bandı",
      "Üç son ve gizli bir dördüncüsü",
      "Oda koduyla arkadaşlarınla oyna",
      "Kâbus dahil dört zorluk seviyesi"
    ],
    tuslar: [["Yürü", "W A S D"], ["Etkileşim", "E"], ["Koş", "Shift"], ["Nişan al, çiz", "Fareyi basılı tut"], ["Duraklat", "Esc"]],
    diller: "Türkçe, İngilizce, Almanca",
    kol: true,
    resimler: ["img/korean-1.webp", "img/korean-2.webp"]
  }
];

/* fragman: video dosyası ya da YouTube linki olabilir. */

/* Yakında bölümü. Liste boşsa bölüm sitede görünmez. Çıkış günü belli olunca tarih: "2027-02-01" yaz,
   geri sayım kendiliğinden görünür. */
const YAKINDA = [
  // { ad: "Oyun adı", kapak: "img/resim.webp", kisa: "Tek cümlelik tanıtım.", tarih: "2027-02-01" }
];

/* Yenilikler sayfası. En yeni güncellemeyi en üste ekle. */
const YENILIKLER = [
  { oyun: "fast-lane-kings", surum: "4.2.0", tarih: "2026-12-31",
    tr: ["Yeni araba: Cingöz 124", "Sürücü, sinyaller ve geri vites lambası", "Yayalar ve trafik ışıklarıyla canlı şehir", "Yeni motor sesi ve ağırlığa göre çarpışma"],
    en: ["New car: Cingöz 124", "A driver, turn signals and reversing light", "A living city with pedestrians and traffic lights", "New engine sound and weight-based crashes"],
    de: ["Neues Auto: Cingöz 124", "Fahrer, Blinker und Rückfahrlicht", "Lebendige Stadt mit Fußgängern und Ampeln", "Neuer Motorsound und Unfälle nach Gewicht"] },
  { oyun: "peron-11", surum: "", tarih: "2026-12-31",
    tr: ["Pasaport damgaları ve hatıra defteri", "Jetonlu telefon ve yaz yolu", "Finalden sonra kişisel kartpostal", "Koşuda daha akıcı kayma ve zıplama"],
    en: ["Passport stamps and a keepsake book", "Coin phone and the summer road", "A personal postcard after the ending", "Smoother sliding and jumping while running"],
    de: ["Passstempel und ein Erinnerungsbuch", "Münztelefon und die Sommerstrecke", "Eigene Postkarte nach dem Finale", "Flüssigeres Rutschen und Springen beim Laufen"] },
  { oyun: "fast-lane-kings", surum: "3.3.0", tarih: "2026-12-29",
    tr: ["Karanlık garaj stüdyosu ve yeni menüler", "Daha gerçekçi gece şehri ve ıslak yol", "Dükkânlara arabayla içeri girme", "Kazada kopan tampon ve kaput"],
    en: ["Dark garage studio and new menus", "More realistic night city and wet roads", "Drive straight into the shops", "Bumpers and hoods that break off in a crash"],
    de: ["Dunkles Garagenstudio und neue Menüs", "Realistischere Nachtstadt und nasse Straßen", "Mit dem Auto direkt in die Läden fahren", "Stoßstangen und Hauben, die beim Unfall abreißen"] },
  { oyun: "five-days-on-titanic", surum: "1.8", tarih: "2026-12-29",
    tr: ["Almanca, İspanyolca ve Fransızca", "İlk gün için ipuçları", "Animasyonlu mini oyun sahneleri", "Kaptanla tanışma, dans ve yemek saatleri"],
    en: ["German, Spanish and French", "Tips for the first day", "Animated mini-game scenes", "Meet the captain, dancing and meal times"],
    de: ["Deutsch, Spanisch und Französisch", "Tipps für den ersten Tag", "Animierte Minispiel-Szenen", "Treffen mit dem Kapitän, Tanz und Essenszeiten"] },
  { oyun: "bring-it-broken", surum: "0.34", tarih: "2026-12-28",
    tr: ["Ustanın önlüğüyle daha zengin hikâye", "Çırağa görev verme", "Gün sonu özeti ve azalan stok uyarısı", "Çökme düzeltmeleri"],
    en: ["A richer story around the master's apron", "Tasks for your apprentice", "Day summary and low-stock warning", "Crash fixes"],
    de: ["Mehr Geschichte rund um die Schürze des Meisters", "Aufgaben für deinen Lehrling", "Tagesübersicht und Warnung bei wenig Vorrat", "Abstürze behoben"] },
  { oyun: "snip-glow", surum: "1.2.0", tarih: "2026-12-28",
    tr: ["Daha doğal saç ve sakal", "Yeni güncelleme ekranı"],
    en: ["More natural hair and beards", "New update screen"],
    de: ["Natürlichere Haare und Bärte", "Neuer Update-Bildschirm"] },
  { oyun: "fast-lane-kings", surum: "3.1.0", tarih: "2026-12-28",
    tr: ["Araba sınıfları ve karşılaştırma", "Zorluk seçimi ve sürüş yardımı", "Günün yarışı ve arkadaşla kapışma kodları"],
    en: ["Car classes and comparison", "Difficulty levels and driving assist", "Race of the day and challenge codes for friends"],
    de: ["Fahrzeugklassen und Vergleich", "Schwierigkeitsgrade und Fahrhilfe", "Rennen des Tages und Codes für Duelle mit Freunden"] },
  { oyun: "the-drained", surum: "4.6", tarih: "2026-12-24",
    tr: ["Gerçekçi mobilyalar", "Baştan yapılan fırtına", "Yenilenen yaratıklar"],
    en: ["Realistic furniture", "Rebuilt storms", "Remade creatures"],
    de: ["Realistische Möbel", "Neu gebaute Stürme", "Überarbeitete Kreaturen"] },
  { oyun: "korean-game", surum: "4.1", tarih: "2026-12-24",
    tr: ["Modern Kore şehri", "Vapurda tanışma sahneleri", "Üç yeni karakter"],
    en: ["A modern Korean city", "Introductions on the ferry", "Three new characters"],
    de: ["Eine moderne koreanische Stadt", "Kennenlernen auf der Fähre", "Drei neue Figuren"] }
];

/* Oyun metinlerinin İngilizce ve Almancası. Çevirisi olmayan metin Türkçe görünür. */
const CEVIRI = {
  "fast-lane-kings": {
    en: { kisa: "Start with 500 dollars and a Cingöz 124, then beat the city's five crews.",
      uzun: "Take your Cingöz 124 into the city, enter street races and put your winnings into upgrades. Lap, sprint, drag and drift races are waiting. Beat the boss and the district is yours.",
      ozellikler: ["A 5-chapter career with 30 street races and 5 bosses", "A map with 19 districts, 4 bridges and a tunnel", "The Cingöz 124 with a full interior, a driver and realistic engine sound", "Paint, rims, hood, bumper, exhaust, turbo and nitro", "A living city with pedestrians, traffic lights and cars that signal", "Free roam, quick race and the car gallery open soon"] },
    de: { kisa: "Starte mit 500 Dollar und einem Cingöz 124 und besiege die fünf Crews der Stadt.",
      uzun: "Fahr mit deinem Cingöz 124 in die Stadt, gewinne Straßenrennen und steck das Preisgeld in dein Auto. Rundkurs, Sprint, Drag und Drift warten. Besiegst du den Boss, gehört das Viertel dir.",
      ozellikler: ["Karriere in 5 Kapiteln mit 30 Straßenrennen und 5 Bossen", "Karte mit 19 Vierteln, 4 Brücken und einem Tunnel", "Der Cingöz 124 mit Innenraum, Fahrer und realistischem Motorsound", "Lack, Felgen, Haube, Stoßstange, Auspuff, Turbo und Nitro", "Lebendige Stadt mit Fußgängern, Ampeln und blinkenden Autos", "Freie Fahrt, Schnellrennen und Autogalerie öffnen bald"] } },
  "peron-11": {
    en: { kisa: "1961. A wooden suitcase, a train, a missing older brother.",
      uzun: "In the attic of her grandfather Yusuf, Elif finds a locked suitcase. When it opens you are back in 1961: catch the train from Sirkeci to Munich and find your way in a country whose language you don't speak.",
      ozellikler: ["A 5-chapter story full of puzzles and running", "A keepsake book with real period photos and 8 mm films", "18 stamps to collect in your passport", "Your own postcard after the ending", "Plays offline once you have opened it"] },
    de: { kisa: "1961. Ein Holzkoffer, ein Zug, ein verschwundener großer Bruder.",
      uzun: "Auf dem Dachboden ihres Großvaters Yusuf findet Elif einen verschlossenen Koffer. Als er aufgeht, bist du im Jahr 1961: Erwische den Zug von Sirkeci nach München und finde dich in einem Land zurecht, dessen Sprache du nicht sprichst.",
      ozellikler: ["Geschichte in 5 Kapiteln voller Rätsel und Laufszenen", "Erinnerungsbuch mit echten Fotos und 8-mm-Filmen aus der Zeit", "18 Stempel für deinen Pass", "Deine eigene Postkarte nach dem Finale", "Nach dem ersten Öffnen auch offline spielbar"] } },
  "bring-it-broken": {
    en: { kisa: "Run a small repair shop. Take things apart, clean, solder and haggle with customers.",
      uzun: "Broken phones, watches and computers land on your bench. Turn the device, undo the screws, find the faulty part and fit a new one. Read the customer's face, agree on a price, then lock up and head home at night.",
      ozellikler: ["Every brand is different inside: a three-camera phone really has three cameras under the cover", "Water damage, soldering and chip swaps under the microscope", "Build gaming PCs, put them in the window and sell them", "Compete with the rival shop across the street", "Drive to home repairs with the neighbourhood map", "Plays offline once you have opened it"] },
    de: { kisa: "Führe eine kleine Reparaturwerkstatt. Zerlegen, reinigen, löten und mit Kunden feilschen.",
      uzun: "Kaputte Handys, Uhren und Computer landen auf deiner Werkbank. Dreh das Gerät, löse die Schrauben, finde das defekte Teil und bau ein neues ein. Lies im Gesicht des Kunden, einigt euch auf einen Preis und schließ abends ab.",
      ozellikler: ["Jede Marke sieht innen anders aus: Ein Handy mit drei Kameras hat wirklich drei unter dem Deckel", "Wasserschäden, Löten und Chiptausch unter dem Mikroskop", "Baue Gaming-PCs, stell sie ins Schaufenster und verkaufe sie", "Konkurrenz mit der Werkstatt gegenüber", "Hausbesuche über die Karte des Viertels", "Nach dem ersten Öffnen auch offline spielbar"] } },
  "the-drained": {
    en: { kisa: "312 people vanished in one night. The lake was drained and the town came back.",
      uzun: "October 11, 1987, 9:47 PM. The church bell of Cedar Hollow rang once and every light went out. By morning the town was empty. Years later the lake was drained. You are the journalist Dean Walker, and your grandfather was one of the missing.",
      ozellikler: ["A flashlight that casts real shadows, and not every shadow belongs to somebody", "A 10-chapter story with three endings", "Connect your clues on the evidence board", "Hide in a wardrobe and hold your breath when the footsteps stop", "You can hear where sounds come from, so wear headphones"],
      uyari: "Contains horror, jump scares, flashing lights and blood. Not suitable for young children or people with photosensitive epilepsy." },
    de: { kisa: "312 Menschen verschwanden in einer Nacht. Der See wurde abgelassen und die Stadt kam zurück.",
      uzun: "11. Oktober 1987, 21:47 Uhr. Die Kirchenglocke von Cedar Hollow schlug einmal und alle Lichter gingen aus. Am Morgen war die Stadt leer. Jahre später wurde der See abgelassen. Du bist der Journalist Dean Walker, und dein Großvater ist einer der Vermissten.",
      ozellikler: ["Eine Taschenlampe mit echten Schatten, und nicht jeder Schatten gehört jemandem", "Geschichte in 10 Kapiteln mit drei Enden", "Verbinde deine Hinweise an der Beweistafel", "Versteck dich im Schrank und halt den Atem an, wenn die Schritte verstummen", "Du hörst, woher Geräusche kommen: am besten mit Kopfhörern"],
      uyari: "Enthält Horror, Schreckmomente, blinkende Lichter und Blut. Nicht geeignet für kleine Kinder und Menschen mit lichtempfindlicher Epilepsie." } },
  "snip-glow": {
    en: { kisa: "Build your own hair, beauty and makeup salon.",
      uzun: "Cut hair wherever you like, mix pigments for the colour and finish the makeup and nails. Haggle with customers, collect your tips and decorate the salon your way.",
      ozellikler: ["Free-cutting scissors, strand-by-strand colouring, blow-dryer and curling iron", "Skin care, shaving, makeup and nail design", "3D salon decor with 28 items", "Brides, graduates and fashion show customers", "Before and after comparison and a photo album", "Free style mode to play without pressure"] },
    de: { kisa: "Bau deinen eigenen Friseur-, Beauty- und Make-up-Salon auf.",
      uzun: "Schneide Haare, wo du willst, mische Pigmente für die Farbe und mach Make-up und Nägel fertig. Feilsche mit den Kunden, sammle Trinkgeld und richte den Salon nach deinem Geschmack ein.",
      ozellikler: ["Frei schneidende Schere, Färben Strähne für Strähne, Föhn und Lockenstab", "Hautpflege, Rasur, Make-up und Nageldesign", "3D-Einrichtung mit 28 Gegenständen", "Kundschaft für Hochzeit, Abschlussfeier und Modenschau", "Vorher-nachher-Vergleich und Fotoalbum", "Freier Modus zum Spielen ohne Druck"] } },
  "five-days-on-titanic": {
    en: { kisa: "1912. Five days, twenty lifeboats, one chance.",
      uzun: "Reach the dock before the ship leaves, then live on board for five days. Finish each day's tasks, talk to people and prepare for the last night with the choices you make.",
      ozellikler: ["Two characters: a shipbuilder and a nanny", "25 story events and different endings", "A journal that shows what to do next", "A section on the real history of the ship"] },
    de: { kisa: "1912. Fünf Tage, zwanzig Rettungsboote, eine Chance.",
      uzun: "Erreiche das Dock, bevor das Schiff ablegt, und verbringe fünf Tage an Bord. Erledige die Aufgaben des Tages, sprich mit den Leuten und bereite dich mit deinen Entscheidungen auf die letzte Nacht vor.",
      ozellikler: ["Zwei Figuren: ein Werftarbeiter und ein Kindermädchen", "25 Ereignisse und verschiedene Enden", "Ein Tagebuch, das die nächste Aufgabe zeigt", "Ein Teil über die wahre Geschichte des Schiffs"] } },
  "korean-game": {
    en: { kisa: "A hundred debtors, ten days, ten games. One of the masks is your brother.",
      uzun: "Three winters ago your brother Haru left the house on a snowy night and never came back. A letter with a red seal puts you on the last ferry to Dalbit Island. Ten days, ten games: the last one left owes nothing.",
      ozellikler: ["Ten games of patience, balance, rhythm and memory", "Design your own character: face, hair, clothes, armband", "Three endings and a secret fourth", "Play with friends using a room code", "Four difficulty levels, including Nightmare"] },
    de: { kisa: "Hundert Schuldner, zehn Tage, zehn Spiele. Eine der Masken ist dein Bruder.",
      uzun: "Vor drei Wintern ging dein Bruder Haru in einer verschneiten Nacht aus dem Haus und kam nie zurück. Ein Brief mit rotem Siegel bringt dich auf die letzte Fähre zur Insel Dalbit. Zehn Tage, zehn Spiele: Wer übrig bleibt, hat keine Schulden mehr.",
      ozellikler: ["Zehn Spiele für Geduld, Gleichgewicht, Rhythmus und Gedächtnis", "Gestalte deine eigene Figur: Gesicht, Haare, Kleidung, Armbinde", "Drei Enden und ein geheimes viertes", "Spiel mit Freunden über einen Raumcode", "Vier Schwierigkeitsgrade, darunter Albtraum"] } }
};
