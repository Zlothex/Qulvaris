/* ---------------------------------------------------------------
   Sitenin bütün içeriği bu dosyada. Yeni oyun eklemek için
   OYUNLAR içindeki bir bloğu kopyalayıp bilgilerini değiştir.
   Oyun bitince erkenErisim satırını sil: not ve filigran kalkar.
   --------------------------------------------------------------- */

const AYARLAR = {
  // Firebase Realtime Database adresi. Boşsa yorumlar kapalı görünür.
  // Örnek: "https://proje-adi-default-rtdb.europe-west1.firebasedatabase.app"
  firebase: "https://qulvaris-default-rtdb.europe-west1.firebasedatabase.app",
  // Aynı tarayıcıdan aynı oyuna kaç saatte bir yorum yazılabilir
  yorumBekleme: 24
};

const OYUNLAR = [
  {
    id: "fast-lane-kings",
    erkenErisim: true,
    ad: "Fast Lane Kings",
    turler: ["Yarış"],
    adres: "https://zlothex.github.io/Fast-Lane-Kings/",
    kapak: "img/flk-kapak.webp",
    kisa: "500 dolar ve paslı bir Hurda 84 ile başla, şehrin beş çetesini yen.",
    uzun: "Açık haritada gez, sokak yarışlarına gir, kazandığın parayla arabanı topla. Drift, drag, sprint ve polis kovalamacaları seni bekliyor. Patronu yenersen bölge senin olur.",
    ozellikler: [
      "5 bölümlük kariyer, 30 sokak yarışı ve 5 patron",
      "19 semt, 4 köprü ve bir tünelden oluşan harita",
      "14 araba, her birinin kendi motor sesi ve kokpiti var",
      "Boya, jant, turbo, nitro ve gövde kitleri",
      "Yağmur, kar, sis ve gece-gündüz döngüsü",
      "Tekrar izleme ve foto modu"
    ],
    tuslar: [["Gaz, fren", "W S"], ["Direksiyon", "A D"], ["Drift", "Boşluk"], ["Nitro", "Shift"], ["Kamera", "C"], ["Arkaya bak", "R"], ["Etkileşim", "E"], ["Harita", "M"], ["Yola dön", "T"], ["Vites düşür, yükselt", "Z X"], ["Duraklat", "P"]],
    diller: "Türkçe, İngilizce",
    kol: true,
    resimler: ["img/flk-1.webp", "img/flk-2.webp", "img/flk-3.webp", "img/flk-4.webp"]
  },
  {
    id: "peron-11",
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
    ad: "Five Days on Titanic",
    turler: ["Hikâye"],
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

/* Yakında bölümü. Liste boşsa bölüm sitede görünmez. Çıkış günü belli olunca tarih: "2027-02-01" yaz,
   geri sayım kendiliğinden görünür. */
const YAKINDA = [
  // { ad: "Oyun adı", kapak: "img/resim.webp", kisa: "Tek cümlelik tanıtım.", tarih: "2027-02-01" }
];
