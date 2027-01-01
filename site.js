(() => {
  /* Site Blogger'dan açılsa da resimler bu dosyanın yanından gelir */
  const taban = document.currentScript.src, tam = y => new URL(y, taban).href;
  for (const o of [...OYUNLAR, ...YAKINDA]) { o.kapak = tam(o.kapak); if (o.resimler) o.resimler = o.resimler.map(tam) }
  const NOTLAR = typeof YENILIKLER === 'undefined' ? [] : YENILIKLER;
  const CEV = typeof CEVIRI === 'undefined' ? {} : CEVIRI;
  const $ = (s, k = document) => k.querySelector(s);
  const ana = $('#icerik'), ara = $('#ara'), buyut = $('#buyut'), ust = $('.ust');
  const DB = AYARLAR.firebase.replace(/\/+$/, '');
  const kacis = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const oku = k => { try { return localStorage.getItem(k) } catch { return null } };
  const yaz = (k, v) => { try { localStorage.setItem(k, v) } catch {} };
  const OYNA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13L14 8z"/></svg>';

  /* ---------- Dil ---------- */
  const METIN = {
    tr: {
      baslik: 'Qulvaris: tarayıcıda oynanan oyunlar', atla: 'İçeriğe geç', oyunlar: 'Oyunlar', yenilikler: 'Yenilikler', rozetler: 'Rozetler', yakinda: 'Yakında', ara: 'Oyun ara', dil: 'Dil', haklar: 'Tüm hakları saklıdır.',
      slogan: 'Oyununu seç, hemen oyna', altSlogan: 'Hepsi tarayıcıda açılır. Kurulum ve üyelik yok.', tumu: 'Tümü', tur: 'Oyun türü', git: 'Oyuna git', bos: 'Aramana uyan oyun yok. Başka bir ad dene ya da türü "Tümü" yap.', sonuc: n => `${n} oyun gösteriliyor`, kaldi: n => `${n} gün kaldı`,
      erken: 'Erken erişim', dipnot: 'Erken erişim etiketli oyunlar hâlâ yapım aşamasında. Oynarken hatalarla karşılaşabilirsin.', erkenUzun: 'Bu oyun hâlâ yapım aşamasında. Oynarken hatalarla karşılaşabilirsin, bazı bölümler değişebilir.',
      devam: 'Devam et', sonOynama: z => `En son ${z} oynadın`, butun: 'Bütün oyunlar', oyna: 'Oyna', tamOyna: 'Tam ekran oyna', kapat: 'Oyunu kapat', tam: 'Tam ekran', paylas: 'Bağlantıyı kopyala', kopyalandi: 'Bağlantı kopyalandı', kopyalanamadi: 'Kopyalanamadı, adres çubuğundan al', sekme: 'Yeni sekmede aç', hataBildir: 'Hata bildir',
      hakkinda: 'Oyun hakkında', neler: 'Neler var', kontroller: 'Kontroller', bilgiler: 'Bilgiler', diller: 'Diller', kol: 'Oyun kolu', kolVar: 'Destekleniyor', kolYok: 'Yok', yapimci: 'Yapımcı', fragman: 'Fragman', goruntuler: 'Ekran görüntüleri', goruntu: i => `${i}. görüntüyü büyüt`, surum: s => `Sürüm ${s}`,
      yorumlar: 'Yorumlar', yorumKapali: 'Yorumlar henüz açılmadı.', puan: 'Puanın', yildiz: p => `${p} yıldız`, bes: p => `5 üzerinden ${p} yıldız`, ad: 'Adın', bosBirak: 'İstersen boş bırak', yorumun: 'Yorumun', gonderYorum: 'Yorumu gönder', yukleniyor: 'Yorumlar yükleniyor', yorumYok: 'Henüz yorum yok. İlk yorumu sen yaz.', yorumHata: 'Yorumlar yüklenemedi. Bağlantını kontrol edip sayfayı yenile.', yorumSay: n => `${n} yorum`, misafir: 'Misafir', onceYildiz: 'Önce yıldız seç.', kisaYorum: 'Yorumun en az 3 harf olsun.', bekleYorum: 'Bu oyuna yakın zamanda yorum yazdın. Yarın tekrar yazabilirsin.', gonderiliyor: 'Gönderiliyor', yorumTamam: 'Yorumun yayınlandı.', gonderilemedi: 'Gönderilemedi. Bağlantını kontrol edip tekrar dene.',
      hataBaslik: a => `${a}: ne oldu?`, hataTur: ['Oyun dondu', 'Ekran karardı', 'Görev ilerlemiyor', 'Ses sorunu', 'Kontroller çalışmıyor', 'Başka bir şey'], hataAnlat: 'Ne yaparken oldu?', hataBilgi: 'Tarayıcının adı ve oyunun sürümü de gönderilir.', hataGonder: 'Hatayı gönder', hataSec: 'Önce ne olduğunu seç.', hataTamam: 'Teşekkürler, hatan bize ulaştı.', hataBekle: 'Az önce bir hata gönderdin. Bir dakika sonra tekrar dene.', vazgec: 'Kapat',
      yenilikAlt: 'Oyunlara son eklenenler.', rozetAlt: 'Oynadıkça açılır. Rozetlerin bu tarayıcıda saklanır.', rozetSay: (a, b) => `${b} rozetten ${a} tanesi sende`, rozetKazan: 'Yeni rozet', kazanildi: 'Kazanıldı', kilitli: 'Kilitli', onceki: 'Önceki görüntü', sonraki: 'Sonraki görüntü', kapatD: 'Kapat', resim: (a, i) => `${a}, ${i}. ekran görüntüsü`
    },
    en: {
      baslik: 'Qulvaris: games in your browser', atla: 'Skip to content', oyunlar: 'Games', yenilikler: "What's new", rozetler: 'Badges', yakinda: 'Coming soon', ara: 'Search games', dil: 'Language', haklar: 'All rights reserved.',
      slogan: 'Pick a game and play', altSlogan: 'Everything runs in your browser. No install, no sign-up.', tumu: 'All', tur: 'Genre', git: 'View game', bos: 'No games match your search. Try another name or set the genre to "All".', sonuc: n => `Showing ${n} games`, kaldi: n => `${n} days left`,
      erken: 'Early access', dipnot: 'Games marked early access are still in development. You may run into bugs.', erkenUzun: 'This game is still in development. You may run into bugs, and some parts may change.',
      devam: 'Continue', sonOynama: z => `Last played ${z}`, butun: 'All games', oyna: 'Play', tamOyna: 'Play full screen', kapat: 'Close game', tam: 'Full screen', paylas: 'Copy link', kopyalandi: 'Link copied', kopyalanamadi: 'Could not copy, use the address bar', sekme: 'Open in new tab', hataBildir: 'Report a bug',
      hakkinda: 'About the game', neler: "What's in it", kontroller: 'Controls', bilgiler: 'Details', diller: 'Languages', kol: 'Gamepad', kolVar: 'Supported', kolYok: 'No', yapimci: 'Developer', fragman: 'Trailer', goruntuler: 'Screenshots', goruntu: i => `Enlarge screenshot ${i}`, surum: s => `Version ${s}`,
      yorumlar: 'Reviews', yorumKapali: 'Reviews are not open yet.', puan: 'Your rating', yildiz: p => `${p} stars`, bes: p => `${p} out of 5 stars`, ad: 'Your name', bosBirak: 'Optional', yorumun: 'Your review', gonderYorum: 'Post review', yukleniyor: 'Loading reviews', yorumYok: 'No reviews yet. Write the first one.', yorumHata: 'Reviews could not be loaded. Check your connection and reload the page.', yorumSay: n => n === 1 ? '1 review' : `${n} reviews`, misafir: 'Guest', onceYildiz: 'Choose a star rating first.', kisaYorum: 'Write at least 3 letters.', bekleYorum: 'You reviewed this game recently. You can write again tomorrow.', gonderiliyor: 'Sending', yorumTamam: 'Your review is posted.', gonderilemedi: 'Not sent. Check your connection and try again.',
      hataBaslik: a => `${a}: what happened?`, hataTur: ['The game froze', 'The screen went black', 'A task is stuck', 'Sound problem', 'Controls not working', 'Something else'], hataAnlat: 'What were you doing?', hataBilgi: 'Your browser name and the game version are sent too.', hataGonder: 'Send report', hataSec: 'Choose what happened first.', hataTamam: 'Thank you, we received your report.', hataBekle: 'You just sent a report. Try again in a minute.', vazgec: 'Close',
      yenilikAlt: 'The latest additions to the games.', rozetAlt: 'They unlock as you play. Your badges are kept in this browser.', rozetSay: (a, b) => `You have ${a} of ${b} badges`, rozetKazan: 'New badge', kazanildi: 'Unlocked', kilitli: 'Locked', onceki: 'Previous screenshot', sonraki: 'Next screenshot', kapatD: 'Close', resim: (a, i) => `${a}, screenshot ${i}`
    },
    de: {
      baslik: 'Qulvaris: Spiele im Browser', atla: 'Zum Inhalt', oyunlar: 'Spiele', yenilikler: 'Neuigkeiten', rozetler: 'Abzeichen', yakinda: 'Demnächst', ara: 'Spiel suchen', dil: 'Sprache', haklar: 'Alle Rechte vorbehalten.',
      slogan: 'Spiel aussuchen, sofort spielen', altSlogan: 'Alles läuft im Browser. Ohne Installation und Anmeldung.', tumu: 'Alle', tur: 'Genre', git: 'Zum Spiel', bos: 'Kein Spiel passt zu deiner Suche. Versuch einen anderen Namen oder stell das Genre auf „Alle“.', sonuc: n => `${n} Spiele werden angezeigt`, kaldi: n => `Noch ${n} Tage`,
      erken: 'Early Access', dipnot: 'Spiele mit Early-Access-Hinweis sind noch in Arbeit. Es können Fehler auftreten.', erkenUzun: 'Dieses Spiel ist noch in Arbeit. Es können Fehler auftreten und manche Teile ändern sich noch.',
      devam: 'Weiterspielen', sonOynama: z => `Zuletzt ${z} gespielt`, butun: 'Alle Spiele', oyna: 'Spielen', tamOyna: 'Im Vollbild spielen', kapat: 'Spiel schließen', tam: 'Vollbild', paylas: 'Link kopieren', kopyalandi: 'Link kopiert', kopyalanamadi: 'Nicht kopiert, nimm die Adresszeile', sekme: 'In neuem Tab öffnen', hataBildir: 'Fehler melden',
      hakkinda: 'Über das Spiel', neler: 'Das steckt drin', kontroller: 'Steuerung', bilgiler: 'Infos', diller: 'Sprachen', kol: 'Gamepad', kolVar: 'Unterstützt', kolYok: 'Nein', yapimci: 'Entwickler', fragman: 'Trailer', goruntuler: 'Screenshots', goruntu: i => `Screenshot ${i} vergrößern`, surum: s => `Version ${s}`,
      yorumlar: 'Bewertungen', yorumKapali: 'Bewertungen sind noch nicht offen.', puan: 'Deine Wertung', yildiz: p => `${p} Sterne`, bes: p => `${p} von 5 Sternen`, ad: 'Dein Name', bosBirak: 'Freiwillig', yorumun: 'Deine Bewertung', gonderYorum: 'Bewertung senden', yukleniyor: 'Bewertungen werden geladen', yorumYok: 'Noch keine Bewertungen. Schreib die erste.', yorumHata: 'Bewertungen konnten nicht geladen werden. Prüfe die Verbindung und lade die Seite neu.', yorumSay: n => n === 1 ? '1 Bewertung' : `${n} Bewertungen`, misafir: 'Gast', onceYildiz: 'Wähle zuerst Sterne aus.', kisaYorum: 'Schreib mindestens 3 Buchstaben.', bekleYorum: 'Du hast dieses Spiel vor Kurzem bewertet. Morgen geht es wieder.', gonderiliyor: 'Wird gesendet', yorumTamam: 'Deine Bewertung ist online.', gonderilemedi: 'Nicht gesendet. Prüfe die Verbindung und versuch es noch einmal.',
      hataBaslik: a => `${a}: Was ist passiert?`, hataTur: ['Spiel eingefroren', 'Bildschirm schwarz', 'Aufgabe geht nicht weiter', 'Tonproblem', 'Steuerung geht nicht', 'Etwas anderes'], hataAnlat: 'Was hast du gerade gemacht?', hataBilgi: 'Browsername und Spielversion werden mitgesendet.', hataGonder: 'Fehler senden', hataSec: 'Wähle zuerst aus, was passiert ist.', hataTamam: 'Danke, deine Meldung ist angekommen.', hataBekle: 'Du hast gerade etwas gemeldet. Versuch es in einer Minute noch einmal.', vazgec: 'Schließen',
      yenilikAlt: 'Das ist zuletzt dazugekommen.', rozetAlt: 'Du schaltest sie beim Spielen frei. Sie bleiben in diesem Browser gespeichert.', rozetSay: (a, b) => `Du hast ${a} von ${b} Abzeichen`, rozetKazan: 'Neues Abzeichen', kazanildi: 'Freigeschaltet', kilitli: 'Gesperrt', onceki: 'Vorheriger Screenshot', sonraki: 'Nächster Screenshot', kapatD: 'Schließen', resim: (a, i) => `${a}, Screenshot ${i}`
    }
  };
  /* Türler, tuş adları ve diller: Türkçe → [İngilizce, Almanca] */
  const SOZLUK = {
    'Yarış': ['Racing', 'Rennen'], 'Hikâye': ['Story', 'Geschichte'], 'Bulmaca': ['Puzzle', 'Rätsel'], 'Simülasyon': ['Simulation', 'Simulation'], 'Korku': ['Horror', 'Horror'],
    'Türkçe': ['Turkish', 'Türkisch'], 'İngilizce': ['English', 'Englisch'], 'Almanca': ['German', 'Deutsch'], 'Fransızca': ['French', 'Französisch'], 'İspanyolca': ['Spanish', 'Spanisch'],
    'Gaz, fren': ['Gas, brake', 'Gas, Bremse'], 'Direksiyon': ['Steer', 'Lenken'], 'Drift': ['Drift', 'Drift'], 'Nitro': ['Nitro', 'Nitro'], 'Kamera': ['Camera', 'Kamera'], 'Sinyal': ['Turn signals', 'Blinker'], 'Arkaya bak': ['Look back', 'Nach hinten schauen'], 'Etkileşim': ['Interact', 'Interagieren'], 'Harita': ['Map', 'Karte'], 'Yola dön': ['Back to road', 'Zurück auf die Straße'], 'Vites düşür, yükselt': ['Shift down, up', 'Runter-, hochschalten'], 'Duraklat': ['Pause', 'Pause'],
    'Yürü': ['Walk', 'Gehen'], 'Koşuda zıpla': ['Jump while running', 'Beim Laufen springen'], 'Koşuda kay': ['Slide while running', 'Beim Laufen rutschen'], 'Yana geç': ['Step aside', 'Ausweichen'], 'Tut, çevir, sök': ['Hold, turn, take apart', 'Halten, drehen, zerlegen'], 'Oyun kolu': ['Gamepad', 'Gamepad'], 'Düğmeler ekranda görünür': ['Buttons shown on screen', 'Tasten werden angezeigt'], 'Fare': ['Mouse', 'Maus'],
    'Bak': ['Look', 'Umsehen'], 'Koş': ['Run', 'Rennen'], 'Etkileşim, saklan': ['Interact, hide', 'Interagieren, verstecken'], 'El feneri': ['Flashlight', 'Taschenlampe'], 'Flaş': ['Camera flash', 'Blitz'], 'Ateş et': ['Fire', 'Schießen'], 'Sol tık': ['Left click', 'Linksklick'], 'Şarjör': ['Reload', 'Nachladen'], 'İlk yardım': ['First aid', 'Erste Hilfe'], 'Zıpla, nefes tut': ['Jump, hold breath', 'Springen, Atem anhalten'], 'Bütün aletler': ['All tools', 'Alle Werkzeuge'], 'Zıpla': ['Jump', 'Springen'], 'Defter': ['Journal', 'Tagebuch'], 'Nişan al, çiz': ['Aim, draw', 'Zielen, zeichnen'], 'Fareyi basılı tut': ['Hold the mouse button', 'Maustaste halten'], 'Boşluk': ['Space', 'Leertaste'], 'Yakında': ['Coming soon', 'Demnächst']
  };
  const DILLER = ['tr', 'en', 'de'];
  let dil = oku('qulvaris-dil');
  if (!DILLER.includes(dil)) { const t = (navigator.language || '').slice(0, 2); dil = DILLER.includes(t) ? t : 'en' }
  let M = METIN[dil];
  const cev = s => dil === 'tr' ? s : SOZLUK[s]?.[dil === 'en' ? 0 : 1] || s;
  const cevListe = l => l.map(cev).join(', ');
  const metin = (o, alan) => CEV[o.id]?.[dil]?.[alan] ?? o[dil]?.[alan] ?? o[alan];
  const kucult = s => s.toLocaleLowerCase(dil);
  const sayi = n => n.toLocaleString(dil, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const tarih = t => new Date(t).toLocaleDateString(dil, { day: 'numeric', month: 'long', year: 'numeric' });

  let tur = '', onbellek = {}, sonSayfa = null, otomatik = false, dilBekliyor = false;
  const filigran = o => o.erkenErisim ? `<span class="filigran">${M.erken}</span>` : '';

  /* ---------- Hareketli kapak ---------- */
  const kapakCiz = o => `<img src="${o.kapak}" alt="">` + (o.sahne ? `<div class="canli" data-canli="${o.id}" aria-hidden="true"></div>` : '');
  const birim = n => `calc(${n} * var(--u))`;
  function canlandir(kok) {
    for (const k of kok.querySelectorAll('.canli:empty')) {
      const s = OYUNLAR.find(o => o.id === k.dataset.canli).sahne, c = s.kisi;
      const kutu = (sinif, x, ek) => `<i class="${sinif}" style="width:${birim(x.en)};height:${birim(x.boy)};top:${birim(x.ust)};${ek}"></i>`;
      const html = `<div class="kadraj">${s.bantlar.map(b => kutu('bant', { ...b, en: b.en * 3 }, `background-image:url(${tam(b.resim)});background-size:${birim(b.en)} 100%;--kay:${birim(-b.en)};animation-duration:${b.sn}s`)).join('')}
        ${s.buhar ? [0, 1, 2, 3, 4, 5, 6].map(i => `<i class="buhar" style="left:${birim(i * 200 - 60)};animation-delay:${-i * 3.1 % 8.3}s"></i>`).join('') : ''}
        ${c ? kutu('kisi', c, `left:${birim(c.sol)};background-image:url(${tam(c.resim)});background-size:${c.sutun * 100}% ${c.satir * 100}%;--sx:${birim(-c.en * c.sutun)};--sy:${birim(-c.boy * c.satir)};animation-duration:${c.sn / c.satir}s,${c.sn}s;animation-timing-function:steps(${c.sutun}),steps(${c.satir})`) : ''}</div>`;
      /* Resimler inmeden gösterme: o ana kadar düz kapak durur */
      Promise.all([...s.bantlar.map(b => b.resim), ...(c ? [c.resim] : [])].map(y => { const i = new Image(); i.src = tam(y); return i.decode() }))
        .then(() => { k.innerHTML = html; k.classList.add('hazir') }, () => {});
    }
  }

  /* ---------- Üst menü, alt yazı ---------- */
  const nav = $('nav', ust);
  const dilKutu = document.createElement('div');
  dilKutu.className = 'dil'; dilKutu.setAttribute('role', 'group'); ust.append(dilKutu);

  /* ---------- Giriş (Google). Modül ilk açılışta yüklenir, oturum hatırlanır. ---------- */
  const girisDugme = document.createElement('button');
  girisDugme.type = 'button'; girisDugme.className = 'giris';
  ust.insertBefore(girisDugme, dilKutu);
  const GIRIS = { tr: ['Giriş yap', 'Çıkış yap'], en: ['Sign in', 'Sign out'], de: ['Anmelden', 'Abmelden'] };
  let oturum = null, kullanici = null;
  function girisCiz() {
    const g = GIRIS[dil] || GIRIS.en;
    girisDugme.textContent = kullanici ? (kullanici.displayName || kullanici.email || g[0]) : g[0];
    girisDugme.title = kullanici ? g[1] : g[0];
    girisDugme.classList.toggle('acik', !!kullanici);
  }
  async function girisHazirla() {
    if (oturum) return oturum;
    const m = await import('./giris.js');
    oturum = m.baslat(AYARLAR.giris, dil, u => { kullanici = u; girisCiz(); });
    return oturum;
  }
  girisDugme.onclick = async () => {
    try {
      const o = await girisHazirla();
      if (kullanici) await o.cik(); else await o.gir();
    } catch (e) {
      if (e && (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request')) return;
      bildirim.innerHTML = `<span><b>${dil === 'tr' ? 'Giriş yapılamadı, tekrar dene.' : dil === 'de' ? 'Anmeldung fehlgeschlagen.' : 'Sign-in failed, try again.'}</b></span>`;
      bildirim.classList.add('gor'); clearTimeout(bildirimSaat); bildirimSaat = setTimeout(() => bildirim.classList.remove('gor'), 3800);
    }
  };
  girisHazirla().catch(() => {});
  dilKutu.onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.dil !== dil) dilSec(b.dataset.dil) };
  function cerceve() {
    document.documentElement.lang = dil;
    nav.innerHTML = [['', M.oyunlar], ['yenilikler', M.yenilikler], ['rozetler', M.rozetler], ...(YAKINDA.length ? [['yakinda', M.yakinda]] : [])]
      .map(([y, a]) => `<a href="#/${y}" data-yol="${y}">${a}</a>`).join('');
    dilKutu.setAttribute('aria-label', M.dil);
    dilKutu.innerHTML = [['tr', 'Türkçe'], ['en', 'English'], ['de', 'Deutsch']].map(([k, a]) => `<button type="button" data-dil="${k}" lang="${k}" aria-label="${a}" title="${a}" aria-pressed="${k === dil}">${k.toUpperCase()}</button>`).join('');
    ara.placeholder = M.ara; $('.ara .gizli').textContent = M.ara;
    girisCiz();
    const atla = $('.atla'); if (atla) atla.textContent = M.atla;
    $('.alt span').textContent = `© 2027 Qulvaris Studios. ${M.haklar}`;
    $('[data-is=onceki]', buyut).setAttribute('aria-label', M.onceki); $('[data-is=sonraki]', buyut).setAttribute('aria-label', M.sonraki); $('[data-is=kapat]', buyut).setAttribute('aria-label', M.kapatD);
  }
  function dilSec(d) {
    dil = d; M = METIN[d]; yaz('qulvaris-dil', d); cerceve();
    /* Açık oyun varsa kapanmasın: sayfa, oyun kapatılınca çevrilir */
    if ($('.sahne iframe')) { dilBekliyor = true; isaretle(); } else { sonSayfa = null; yol(true) }
    $(`[data-dil=${d}]`, dilKutu).focus();
  }

  /* ---------- Oyuncu: son oynanan ve rozetler ---------- */
  let oyuncu = { son: null, oyun: {}, gunler: [], rozet: {} };
  try { const v = JSON.parse(oku('qulvaris-oyuncu')); if (v && v.oyun && v.rozet && Array.isArray(v.gunler)) oyuncu = v } catch {}
  const oynadi = id => !!oyuncu.oyun[id];
  const cizim = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ROZET = [
    { id: 'ilk', cizim: '<path d="M8 5v14l11-7z"/>', tr: ['İlk adım', 'Bir oyun aç'], en: ['First step', 'Open a game'], de: ['Erster Schritt', 'Öffne ein Spiel'], kosul: () => OYUNLAR.some(o => oynadi(o.id)) },
    { id: 'kasif', cizim: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>', tr: ['Kâşif', 'Üç farklı oyun oyna'], en: ['Explorer', 'Play three different games'], de: ['Entdecker', 'Spiele drei verschiedene Spiele'], kosul: () => OYUNLAR.filter(o => oynadi(o.id)).length >= 3 },
    { id: 'hepsi', cizim: '<circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="9.5"/>', tr: ['Bütün yörünge', 'Sitedeki her oyunu oyna'], en: ['Full orbit', 'Play every game on the site'], de: ['Ganze Umlaufbahn', 'Spiele jedes Spiel der Seite'], kosul: () => OYUNLAR.every(o => oynadi(o.id)) },
    { id: 'gece', cizim: '<path d="M19 14.5A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.5z"/>', tr: ['Gece kuşu', 'Gece yarısı ile 5 arasında oyna'], en: ['Night owl', 'Play between midnight and 5 AM'], de: ['Nachteule', 'Spiele zwischen Mitternacht und 5 Uhr'], kosul: () => oyuncu.gece },
    { id: 'oncu', cizim: '<path d="M6 21V4h12l-3 4 3 4H6"/>', tr: ['Öncü', 'Erken erişimdeki bir oyunu dene'], en: ['Pioneer', 'Try an early access game'], de: ['Pionier', 'Probiere ein Early-Access-Spiel'], kosul: () => OYUNLAR.some(o => o.erkenErisim && oynadi(o.id)) },
    { id: 'yolcu', cizim: '<rect x="4" y="8" width="16" height="11" rx="1.5"/><path d="M9 8V5h6v3M8 8v11M16 8v11"/>', tr: ['Yolcu', 'Peron 11 ve Five Days on Titanic oyna'], en: ['Traveller', 'Play Peron 11 and Five Days on Titanic'], de: ['Reisender', 'Spiele Peron 11 und Five Days on Titanic'], kosul: () => oynadi('peron-11') && oynadi('five-days-on-titanic') },
    { id: 'sadik', cizim: '<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 10h16M8.5 3v4M15.5 3v4M9 15l2 2 4-4"/>', tr: ['Müdavim', 'Üç ayrı günde oyna'], en: ['Regular', 'Play on three different days'], de: ['Stammgast', 'Spiele an drei verschiedenen Tagen'], kosul: () => oyuncu.gunler.length >= 3 },
    { id: 'elestirmen', cizim: '<path d="M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4"/>', tr: ['Eleştirmen', 'Bir oyuna yorum yaz'], en: ['Critic', 'Review a game'], de: ['Kritiker', 'Bewerte ein Spiel'], kosul: () => oyuncu.yorum },
    { id: 'dedektif', cizim: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>', tr: ['Dedektif', 'Bir hata bildir'], en: ['Detective', 'Report a bug'], de: ['Detektiv', 'Melde einen Fehler'], kosul: () => oyuncu.hata }
  ];
  function rozetBak() {
    const yeni = ROZET.filter(r => !oyuncu.rozet[r.id] && r.kosul());
    for (const r of yeni) oyuncu.rozet[r.id] = Date.now();
    yaz('qulvaris-oyuncu', JSON.stringify(oyuncu));
    yeni.forEach((r, i) => setTimeout(() => bildir(r), i * 4200));
  }
  const bildirim = document.createElement('div');
  bildirim.className = 'bildirim'; bildirim.setAttribute('aria-live', 'polite'); document.body.append(bildirim);
  let bildirimSaat;
  function bildir(r) {
    (document.fullscreenElement || document.body).append(bildirim);
    bildirim.innerHTML = `<span class="madalya acik">${cizim(r.cizim)}</span><span><small>${M.rozetKazan}</small><b>${kacis(r[dil][0])}</b></span>`;
    bildirim.classList.add('gor'); clearTimeout(bildirimSaat);
    bildirimSaat = setTimeout(() => bildirim.classList.remove('gor'), 3800);
  }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) document.body.append(bildirim) });
  function oynandi(o) {
    const s = new Date(), g = `${s.getFullYear()}-${s.getMonth() + 1}-${s.getDate()}`;
    oyuncu.oyun[o.id] = Date.now(); oyuncu.son = o.id;
    if (!oyuncu.gunler.includes(g)) oyuncu.gunler = [...oyuncu.gunler, g].slice(-10);
    if (s.getHours() < 5) oyuncu.gece = true;
    rozetBak();
  }
  function neZaman(t) {
    const g = x => new Date(x).setHours(0, 0, 0, 0), fark = Math.round((g(t) - g(Date.now())) / 864e5);
    return new Intl.RelativeTimeFormat(dil, { numeric: 'auto' }).format(fark, 'day');
  }

  /* ---------- Yorum verisi ---------- */
  function yorumlariGetir(id) {
    if (!DB) return Promise.resolve([]);
    return onbellek[id] ||= fetch(`${DB}/yorumlar/${id}.json?orderBy="$key"&limitToLast=200`)
      .then(r => { if (!r.ok) throw Error(r.status); return r.json() })
      .then(v => Object.values(v || {}).filter(y => y && y.puan >= 1 && y.puan <= 5).sort((a, b) => b.zaman - a.zaman))
      .catch(h => { delete onbellek[id]; throw h });
  }
  const gonder = (yer, veri) => fetch(`${DB}/${yer}.json`, { method: 'POST', body: JSON.stringify({ ...veri, zaman: { '.sv': 'timestamp' } }) }).then(r => { if (!r.ok) throw Error(r.status) });
  const ortalama = l => l.reduce((t, y) => t + y.puan, 0) / l.length;
  const yildizlar = p => `<span class="yildizlar" role="img" aria-label="${M.bes(p)}">${'★'.repeat(p)}<i>${'★'.repeat(5 - p)}</i></span>`;

  /* ---------- Vitrin ---------- */
  function vitrin() {
    const turler = ['', ...new Set(OYUNLAR.flatMap(o => o.turler))], son = OYUNLAR.find(o => o.id === oyuncu.son);
    ana.innerHTML = `
      ${son ? `<a class="devam" href="#/oyun/${son.id}"><img src="${son.kapak}" alt=""><span><b>${kacis(son.ad)}</b><small>${M.sonOynama(neZaman(oyuncu.oyun[son.id]))}</small></span><span class="dugme">${OYNA}${M.devam}</span></a>` : ''}
      <div class="acilis"><div><h1>${M.slogan}</h1><p>${M.altSlogan}</p></div>
      <div class="turler" role="group" aria-label="${M.tur}">${turler.map(t => `<button type="button" data-tur="${t}" aria-pressed="${t === tur}">${t ? kacis(cev(t)) : M.tumu}</button>`).join('')}</div></div>
      <div id="liste"></div><p class="gizli" id="sonuc" aria-live="polite"></p>
      ${OYUNLAR.some(o => o.erkenErisim) ? `<p class="dipnot">${M.dipnot}</p>` : ''}
      ${!YAKINDA.length ? '' : `<section id="yakinda" aria-labelledby="yb"><h2 class="baslik" id="yb">${M.yakinda}</h2><div class="gelecek">${YAKINDA.map(y => `
        <article><div class="kapak"><img src="${y.kapak}" alt="" loading="lazy"><span>${sayac(y.tarih)}</span></div>
        <h3>${kacis(y.ad)}</h3><p>${kacis(metin(y, 'kisa'))}</p></article>`).join('')}</div></section>`}`;
    const d = $('.devam'); if (d) d.onclick = () => { otomatik = true };
    $('.turler').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      tur = b.dataset.tur;
      for (const x of $('.turler').children) x.setAttribute('aria-pressed', x === b);
      listele();
    };
    listele();
  }
  function sayac(t) {
    const gun = t ? Math.ceil((new Date(t + 'T00:00') - Date.now()) / 864e5) : 0;
    return gun > 0 ? M.kaldi(gun) : M.yakinda;
  }
  function listele() {
    const q = kucult(ara.value.trim());
    const l = OYUNLAR.filter(o => (!tur || o.turler.includes(tur)) && kucult([o.ad, metin(o, 'kisa'), ...o.turler.map(cev)].join(' ')).includes(q));
    const mozaik = !q && !tur && l.length > 3;
    $('#liste').innerHTML = l.length ? `<div class="vitrin${mozaik ? ' mozaik' + (l.length === 4 ? ' dort' : l.length > 5 ? ' son' + (l.length - 5) % 4 : '') : ''}">${l.map(o => `
      <a class="oyun" href="#/oyun/${o.id}">${kapakCiz(o)}${filigran(o)}<div class="yazi"><h2>${kacis(o.ad)}</h2>
      <div class="bilgi"><span>${kacis(cevListe(o.turler))}</span><span class="yildiz" data-puan="${o.id}"></span></div>
      <p class="kisa">${kacis(metin(o, 'kisa'))}</p><span class="dugme" aria-hidden="true">${OYNA}${M.git}</span></div></a>`).join('')}</div>`
      : `<p class="bos">${M.bos}</p>`;
    canlandir($('#liste'));
    $('#sonuc').textContent = M.sonuc(l.length);
    for (const o of l) yorumlariGetir(o.id).then(y => {
      const e = $(`[data-puan="${o.id}"]`); if (e && y.length) e.textContent = `★ ${sayi(ortalama(y))}`;
    }).catch(() => {});
  }

  /* ---------- Yenilikler ve rozetler ---------- */
  const notCiz = (n, ad) => `<article class="not">${ad}<ul class="ozellik">${(n[dil] || n.tr).map(x => `<li>${kacis(x)}</li>`).join('')}</ul></article>`;
  const surumYazi = n => `<p class="surum">${n.surum ? `<b>${M.surum(kacis(n.surum))}</b>` : ''}<time datetime="${n.tarih}">${tarih(n.tarih + 'T12:00')}</time></p>`;
  function yenilikSayfasi() {
    ana.innerHTML = `<div class="acilis"><div><h1>${M.yenilikler}</h1><p>${M.yenilikAlt}</p></div></div><div class="notlar">${NOTLAR.map(n => {
      const o = OYUNLAR.find(x => x.id === n.oyun); if (!o) return '';
      return `<div class="satir"><a class="resim" href="#/oyun/${o.id}" tabindex="-1" aria-hidden="true"><img src="${o.kapak}" alt="" loading="lazy"></a>${notCiz(n, `<h2><a href="#/oyun/${o.id}">${kacis(o.ad)}</a></h2>${surumYazi(n)}`)}</div>`;
    }).join('')}</div>`;
  }
  function rozetSayfasi() {
    const n = ROZET.filter(r => oyuncu.rozet[r.id]).length;
    ana.innerHTML = `<div class="acilis"><div><h1>${M.rozetler}</h1><p>${M.rozetAlt}</p></div><p class="toplam">${M.rozetSay(n, ROZET.length)}</p></div>
      <ul class="rozetler">${ROZET.map(r => { const z = oyuncu.rozet[r.id]; return `<li class="${z ? 'acik' : ''}"><span class="madalya ${z ? 'acik' : ''}">${cizim(r.cizim)}</span><div><h2>${kacis(r[dil][0])}</h2><p>${kacis(r[dil][1])}</p><small>${z ? `${M.kazanildi}: ${tarih(z)}` : M.kilitli}</small></div></li>` }).join('')}</ul>`;
  }

  /* ---------- Oyun sayfası ---------- */
  function fragmanCiz(o) {
    if (!o.fragman) return '';
    const yt = o.fragman.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
    return `<h2 class="baslik">${M.fragman}</h2><div class="fragman">${yt
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="${kacis(o.ad)}, ${M.fragman}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`
      : `<video src="${tam(o.fragman)}" poster="${o.kapak}" controls preload="none" playsinline aria-label="${kacis(o.ad)}, ${M.fragman}"></video>`}</div>`;
  }
  function oyunSayfasi(o) {
    const notlar = NOTLAR.filter(n => n.oyun === o.id), uyari = o.uyari && metin(o, 'uyari');
    ana.innerHTML = `
      <a class="geri" href="#/">‹ ${M.butun}</a>
      <div class="sahne"></div>
      <div class="cubuk"><span class="durum">${kacis(cevListe(o.turler))}</span>
        <button type="button" data-is="kapat" hidden>${M.kapat}</button>
        <button type="button" data-is="tam">${M.tam}</button>
        ${DB ? `<button type="button" data-is="hata">${M.hataBildir}</button>` : ''}
        <button type="button" data-is="paylas">${M.paylas}</button>
        <a href="${o.adres}" target="_blank" rel="noopener">${M.sekme}</a></div>
      ${o.erkenErisim ? `<p class="erken"><strong>${M.erken}</strong> ${M.erkenUzun}</p>` : ''}
      <div class="ayrinti"><div><h2>${M.hakkinda}</h2><p>${kacis(metin(o, 'uzun'))}</p>
        ${uyari ? `<p class="uyari">${kacis(uyari)}</p>` : ''}
        <h2>${M.neler}</h2><ul class="ozellik">${metin(o, 'ozellikler').map(x => `<li>${kacis(x)}</li>`).join('')}</ul></div>
        <div><h2>${M.kontroller}</h2><dl>${o.tuslar.map(([a, t]) => `<dt>${kacis(cev(a))}</dt><dd>${/^[A-ZŞ←→↓↑]( [A-Z←→↓↑])*$|^(Shift|Boşluk|Esc)$/.test(t) ? t.split(' ').map(k => `<kbd>${kacis(cev(k))}</kbd>`).join('') : kacis(cev(t))}</dd>`).join('')}</dl>
        <h2>${M.bilgiler}</h2><dl><dt>${M.diller}</dt><dd>${kacis(cevListe(o.diller.split(', ')))}</dd><dt>${M.kol}</dt><dd>${o.kol ? M.kolVar : M.kolYok}</dd><dt>${M.yapimci}</dt><dd>Qulvaris Studios</dd></dl></div></div>
      ${fragmanCiz(o)}
      <h2 class="baslik">${M.goruntuler}</h2>
      <div class="resimler">${o.resimler.map((r, i) => `<button type="button" data-no="${i}" aria-label="${M.goruntu(i + 1)}"><img src="${r}" alt="" loading="lazy"></button>`).join('')}</div>
      ${notlar.length ? `<h2 class="baslik">${M.yenilikler}</h2><div class="oyunnot">${notlar.map(n => notCiz(n, surumYazi(n))).join('')}</div>` : ''}
      <h2 class="baslik" id="yorum-baslik">${M.yorumlar}</h2><section class="yorumlar" aria-labelledby="yorum-baslik"></section>`;

    const sahne = $('.sahne'), kapat = $('[data-is=kapat]', ana);
    const perde = () => {
      sahne.innerHTML = `${kapakCiz(o)}${filigran(o)}<div class="perde"><h1>${kacis(o.ad)}</h1><p>${kacis(metin(o, 'kisa'))}</p>
        <div class="sira"><button class="dugme" type="button" data-oyna="">${OYNA}${M.oyna}</button><button class="dugme ikinci" type="button" data-oyna="tam">${M.tamOyna}</button></div></div>`;
      kapat.hidden = true; canlandir(sahne);
    };
    const baslat = () => {
      if ($('iframe', sahne)) return;
      $('.fragman video')?.pause();
      const f = document.createElement('iframe');
      f.src = o.adres; f.title = o.ad;
      f.allow = 'fullscreen; gamepad; autoplay; pointer-lock; clipboard-write; web-share';
      f.allowFullscreen = true;
      f.onload = () => { if (!document.querySelector('dialog[open]')) f.focus() };
      sahne.innerHTML = filigran(o); sahne.prepend(f); kapat.hidden = false;
      oynandi(o);
    };
    const tamEkran = () => {
      baslat();
      if (sahne.requestFullscreen) sahne.requestFullscreen().then(() => $('iframe', sahne)?.focus(), () => {});
      else open(o.adres, '_blank', 'noopener');
    };
    perde();
    sahne.onclick = e => {
      const b = e.target.closest('[data-oyna]'); if (!b) return;
      b.dataset.oyna ? tamEkran() : baslat();
    };
    kapat.onclick = () => {
      if (dilBekliyor) { sonSayfa = null; yol(true) } else perde();
      $('.sahne [data-oyna]').focus();
    };
    $('[data-is=tam]', ana).onclick = tamEkran;
    const hb = $('[data-is=hata]', ana); if (hb) hb.onclick = () => hataFormu(o);
    $('[data-is=paylas]', ana).onclick = async e => {
      const b = e.currentTarget;
      try { await navigator.clipboard.writeText(location.href); b.textContent = M.kopyalandi }
      catch { b.textContent = M.kopyalanamadi }
      setTimeout(() => b.textContent = M.paylas, 2500);
    };
    $('.resimler').onclick = e => { const b = e.target.closest('button'); if (b) goster(o, +b.dataset.no) };
    yorumBolumu(o);
    if (otomatik) baslat();
  }

  /* ---------- Görüntü büyütme ---------- */
  function goster(o, i) {
    const n = o.resimler.length;
    const git = x => { i = (x + n) % n; $('img', buyut).src = o.resimler[i]; $('img', buyut).alt = M.resim(o.ad, i + 1) };
    git(i);
    buyut.onclick = e => {
      const is = e.target.dataset.is;
      if (is === 'onceki') git(i - 1); else if (is === 'sonraki') git(i + 1);
      else if (is === 'kapat' || e.target === buyut) buyut.close();
    };
    buyut.onkeydown = e => { if (e.key === 'ArrowLeft') git(i - 1); if (e.key === 'ArrowRight') git(i + 1) };
    buyut.showModal();
  }

  /* ---------- Hata bildir ---------- */
  const hataKutu = document.createElement('dialog');
  hataKutu.className = 'hatakutu'; hataKutu.setAttribute('aria-labelledby', 'hata-baslik'); document.body.append(hataKutu);
  function hataFormu(o) {
    hataKutu.innerHTML = `<form novalidate><h2 id="hata-baslik">${kacis(M.hataBaslik(o.ad))}</h2>
      <div class="secenek" role="radiogroup" aria-labelledby="hata-baslik">${M.hataTur.map((t, i) => `<label><input type="radio" name="tur" value="${i}"><span>${kacis(t)}</span></label>`).join('')}</div>
      <label>${M.hataAnlat}<textarea name="metin" maxlength="500"></textarea></label><small>${M.hataBilgi}</small>
      <p class="mesaj" aria-live="polite"></p>
      <div class="sira"><button class="dugme">${M.hataGonder}</button><button class="dugme ikinci" type="button" data-is="vazgec">${M.vazgec}</button></div></form>`;
    const f = $('form', hataKutu), m = $('.mesaj', f), soyle = (t, c) => { m.textContent = t; m.className = 'mesaj ' + c };
    $('[data-is=vazgec]', f).onclick = () => hataKutu.close();
    hataKutu.onclick = e => { if (e.target === hataKutu) hataKutu.close() };
    f.onsubmit = async e => {
      e.preventDefault();
      if (f.tur.value === '') return soyle(M.hataSec, 'hata');
      if (Date.now() - (+oku('qulvaris-hata') || 0) < 6e4) return soyle(M.hataBekle, 'hata');
      const b = $('.dugme', f); if (b.dataset.mesgul) return; b.dataset.mesgul = 1; soyle(M.gonderiliyor, '');
      const veri = { tur: METIN.tr.hataTur[+f.tur.value], tarayici: navigator.userAgent.slice(0, 300) };
      const t = f.metin.value.trim(), s = NOTLAR.find(n => n.oyun === o.id)?.surum;
      if (t) veri.metin = t; if (s) veri.surum = s;
      try {
        await gonder('hatalar/' + o.id, veri);
        yaz('qulvaris-hata', Date.now()); f.reset(); soyle(M.hataTamam, 'tamam'); oyuncu.hata = true; rozetBak();
      } catch { soyle(M.gonderilemedi, 'hata') }
      delete b.dataset.mesgul;
    };
    hataKutu.showModal();
  }

  /* ---------- Yorum ve yıldız ---------- */
  function yorumBolumu(o) {
    const k = $('.yorumlar');
    if (!DB) { k.innerHTML = `<p class="kapali">${M.yorumKapali}</p>`; return }
    k.innerHTML = `
      <form novalidate><fieldset><legend>${M.puan}</legend><div class="puanla">${[5, 4, 3, 2, 1].map(p => `<input type="radio" name="puan" id="p${p}" value="${p}"><label for="p${p}" aria-label="${M.yildiz(p)}">★</label>`).join('')}</div></fieldset>
      <label>${M.ad} <small>${M.bosBirak}</small><input type="text" name="ad" maxlength="24" autocomplete="nickname"></label>
      <label>${M.yorumun}<textarea name="metin" maxlength="500"></textarea></label>
      <input class="tuzak" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="dugme">${M.gonderYorum}</button><p class="mesaj" aria-live="polite"></p></form>
      <div class="liste"><p class="bos">${M.yukleniyor}</p></div>`;
    const f = $('form', k), m = $('.mesaj', f), liste = $('.liste', k), anahtar = 'qulvaris-yorum-' + o.id;
    const soyle = (t, c) => { m.textContent = t; m.className = 'mesaj ' + c };
    const ciz = () => yorumlariGetir(o.id).then(l => {
      liste.innerHTML = l.length ? `<div class="ozet"><b>${sayi(ortalama(l))}</b><span>${yildizlar(Math.round(ortalama(l)))}<br>${M.yorumSay(l.length)}</span></div>` +
        l.map(y => `<article class="yorum"><header><strong>${kacis(y.ad || M.misafir)}</strong>${yildizlar(Math.round(y.puan))}<time>${tarih(y.zaman)}</time></header><p>${kacis(y.metin)}</p></article>`).join('')
        : `<p class="bos">${M.yorumYok}</p>`;
    }).catch(() => { liste.innerHTML = `<p class="bos">${M.yorumHata}</p>` });
    ciz();
    f.onsubmit = async e => {
      e.preventDefault();
      if (f.web.value) return;
      const puan = +f.puan.value, metni = f.metin.value.trim(), ad = f.ad.value.trim();
      if (!puan) return soyle(M.onceYildiz, 'hata');
      if (metni.length < 3) { soyle(M.kisaYorum, 'hata'); return f.metin.focus() }
      if (Date.now() - (+oku(anahtar) || 0) < AYARLAR.yorumBekleme * 36e5) return soyle(M.bekleYorum, 'hata');
      const b = $('button', f); if (b.dataset.mesgul) return; b.dataset.mesgul = 1; soyle(M.gonderiliyor, '');
      try {
        await gonder('yorumlar/' + o.id, ad ? { puan, metin: metni, ad } : { puan, metin: metni });
        yaz(anahtar, Date.now()); f.reset(); soyle(M.yorumTamam, 'tamam'); oyuncu.yorum = true; rozetBak();
        delete onbellek[o.id]; ciz();
      } catch { soyle(M.gonderilemedi, 'hata') }
      delete b.dataset.mesgul;
    };
  }

  /* ---------- Sayfa geçişi ---------- */
  function isaretle() {
    const h = location.hash.replace(/^#\/?/, ''), y = ['yenilikler', 'rozetler', 'yakinda'].includes(h) ? h : '';
    for (const a of nav.children) a.dataset.yol === y ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  }
  function yol(yerinde) {
    if (location.hash === '#icerik') return ana.focus();
    const h = location.hash.replace(/^#\/?/, '');
    if (buyut.open) buyut.close(); if (hataKutu.open) hataKutu.close();
    const o = h.startsWith('oyun/') && OYUNLAR.find(x => x.id === h.slice(5));
    const sayfa = o ? 'oyun/' + o.id : ['yenilikler', 'rozetler'].includes(h) ? h : 'vitrin', ilk = sonSayfa === null;
    if (sayfa !== sonSayfa) {
      dilBekliyor = false;
      if (o) oyunSayfasi(o); else if (sayfa === 'yenilikler') yenilikSayfasi(); else if (sayfa === 'rozetler') rozetSayfasi(); else vitrin();
    }
    otomatik = false;
    document.title = o ? `${o.ad} | Qulvaris` : sayfa === 'vitrin' ? M.baslik : `${M[sayfa]} | Qulvaris`;
    isaretle();
    if (yerinde !== true) {
      if (h === 'yakinda' && $('#yakinda')) $('#yakinda').scrollIntoView(); else scrollTo({ top: 0, behavior: 'instant' });
      if (!ilk && sayfa !== sonSayfa) ana.focus({ preventScroll: true });
    }
    sonSayfa = sayfa;
  }
  ara.oninput = () => { if (sonSayfa !== 'vitrin') { history.pushState(null, '', '#/'); yol(); ara.focus() } else listele() };
  addEventListener('hashchange', yol); addEventListener('popstate', yol);
  cerceve(); yol();
})();
