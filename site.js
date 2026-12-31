(() => {
  // Site Blogger'dan açılsa da resimler bu dosyanın yanından gelir
  const taban = document.currentScript.src, tam = y => new URL(y, taban).href;
  for (const o of [...OYUNLAR, ...YAKINDA]) { o.kapak = tam(o.kapak); if (o.resimler) o.resimler = o.resimler.map(tam) }
  const $ = (s, k = document) => k.querySelector(s);
  const ana = $('#icerik'), ara = $('#ara'), buyut = $('#buyut');
  const DB = AYARLAR.firebase.replace(/\/+$/, '');
  const kacis = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const kucult = s => s.toLocaleLowerCase('tr');
  const sayi = n => n.toLocaleString('tr', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const oku = k => { try { return localStorage.getItem(k) } catch { return null } };
  const yaz = (k, v) => { try { localStorage.setItem(k, v) } catch {} };
  const OYNA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13L14 8z"/></svg>';
  const filigran = o => o.erkenErisim ? '<span class="filigran">Erken erişim</span>' : '';
  let tur = 'Tümü', onbellek = {}, sonSayfa = '';

  /* ---------- Yorum verisi ---------- */
  function yorumlariGetir(id) {
    if (!DB) return Promise.resolve([]);
    return onbellek[id] ||= fetch(`${DB}/yorumlar/${id}.json?orderBy="$key"&limitToLast=200`)
      .then(r => { if (!r.ok) throw Error(r.status); return r.json() })
      .then(v => Object.values(v || {}).filter(y => y && y.puan >= 1 && y.puan <= 5).sort((a, b) => b.zaman - a.zaman))
      .catch(h => { delete onbellek[id]; throw h });
  }
  const ortalama = l => l.reduce((t, y) => t + y.puan, 0) / l.length;
  const yildizlar = p => `<span class="yildizlar" role="img" aria-label="5 üzerinden ${p} yıldız">${'★'.repeat(p)}<i>${'★'.repeat(5 - p)}</i></span>`;

  /* ---------- Vitrin ---------- */
  function vitrin() {
    const turler = ['Tümü', ...new Set(OYUNLAR.flatMap(o => o.turler))];
    ana.innerHTML = `
      <div class="acilis"><div><h1>Oyununu seç, hemen oyna</h1><p>Hepsi tarayıcıda açılır. Kurulum ve üyelik yok.</p></div>
      <div class="turler" role="group" aria-label="Oyun türü">${turler.map(t => `<button type="button" aria-pressed="${t === tur}">${kacis(t)}</button>`).join('')}</div></div>
      <div id="liste"></div><p class="gizli" id="sonuc" aria-live="polite"></p>
      <p class="dipnot">Erken erişim etiketli oyunlar hâlâ yapım aşamasında. Oynarken hatalarla karşılaşabilirsin.</p>
      ${!YAKINDA.length ? '' : `<section id="yakinda" aria-labelledby="yb"><h2 class="baslik" id="yb">Yakında</h2><div class="gelecek">${YAKINDA.map(y => `
        <article><div class="kapak"><img src="${y.kapak}" alt="" loading="lazy"><span>${sayac(y.tarih)}</span></div>
        <h3>${kacis(y.ad)}</h3><p>${kacis(y.kisa)}</p></article>`).join('')}</div></section>`}`;
    $('.turler').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      tur = b.textContent;
      for (const x of $('.turler').children) x.setAttribute('aria-pressed', x === b);
      listele();
    };
    listele();
  }
  function sayac(t) {
    const gun = t ? Math.ceil((new Date(t + 'T00:00') - Date.now()) / 864e5) : 0;
    return gun > 0 ? `${gun} gün kaldı` : 'Yakında';
  }
  function listele() {
    const q = kucult(ara.value.trim());
    const l = OYUNLAR.filter(o => (tur === 'Tümü' || o.turler.includes(tur)) && kucult([o.ad, o.kisa, ...o.turler].join(' ')).includes(q));
    const mozaik = !q && tur === 'Tümü' && l.length > 3;
    $('#liste').innerHTML = l.length ? `<div class="vitrin${mozaik ? ' mozaik' + (l.length === 4 ? ' dort' : l.length > 5 ? ' son' + (l.length - 5) % 4 : '') : ''}">${l.map(o => `
      <a class="oyun" href="#/oyun/${o.id}"><img src="${o.kapak}" alt="">${filigran(o)}<div class="yazi"><h2>${kacis(o.ad)}</h2>
      <div class="bilgi"><span>${kacis(o.turler.join(', '))}</span><span class="yildiz" data-puan="${o.id}"></span></div>
      <p class="kisa">${kacis(o.kisa)}</p><span class="dugme" aria-hidden="true">${OYNA}Oyuna git</span></div></a>`).join('')}</div>`
      : `<p class="bos">Aramana uyan oyun yok. Başka bir ad dene ya da türü "Tümü" yap.</p>`;
    $('#sonuc').textContent = `${l.length} oyun gösteriliyor`;
    for (const o of l) yorumlariGetir(o.id).then(y => {
      const e = $(`[data-puan="${o.id}"]`); if (e && y.length) e.textContent = `★ ${sayi(ortalama(y))}`;
    }).catch(() => {});
  }

  /* ---------- Oyun sayfası ---------- */
  function oyunSayfasi(o) {
    ana.innerHTML = `
      <a class="geri" href="#/">‹ Bütün oyunlar</a>
      <div class="sahne"></div>
      <div class="cubuk"><span class="durum">${kacis(o.turler.join(', '))}</span>
        <button type="button" data-is="kapat" hidden>Oyunu kapat</button>
        <button type="button" data-is="tam">Tam ekran</button>
        <button type="button" data-is="paylas">Bağlantıyı kopyala</button>
        <a href="${o.adres}" target="_blank" rel="noopener">Yeni sekmede aç</a></div>
      ${o.erkenErisim ? '<p class="erken"><strong>Erken erişim</strong> Bu oyun hâlâ yapım aşamasında. Oynarken hatalarla karşılaşabilirsin, bazı bölümler değişebilir.</p>' : ''}
      <div class="ayrinti"><div><h2>Oyun hakkında</h2><p>${kacis(o.uzun)}</p>
        ${o.uyari ? `<p class="uyari">${kacis(o.uyari)}</p>` : ''}
        <h2>Neler var</h2><ul class="ozellik">${o.ozellikler.map(x => `<li>${kacis(x)}</li>`).join('')}</ul></div>
        <div><h2>Kontroller</h2><dl>${o.tuslar.map(([a, t]) => `<dt>${kacis(a)}</dt><dd>${/^[A-ZŞ←→↓↑]( [A-Z←→↓↑])*$|^(Shift|Boşluk|Esc)$/.test(t) ? t.split(' ').map(k => `<kbd>${k}</kbd>`).join('') : kacis(t)}</dd>`).join('')}</dl>
        <h2>Bilgiler</h2><dl><dt>Diller</dt><dd>${kacis(o.diller)}</dd><dt>Oyun kolu</dt><dd>${o.kol ? 'Destekleniyor' : 'Yok'}</dd><dt>Yapımcı</dt><dd>Qulvaris Studios</dd></dl></div></div>
      <h2 class="baslik">Ekran görüntüleri</h2>
      <div class="resimler">${o.resimler.map((r, i) => `<button type="button" data-no="${i}" aria-label="${i + 1}. görüntüyü büyüt"><img src="${r}" alt="" loading="lazy"></button>`).join('')}</div>
      <h2 class="baslik" id="yorum-baslik">Yorumlar</h2><section class="yorumlar" aria-labelledby="yorum-baslik"></section>`;

    const sahne = $('.sahne'), kapat = $('[data-is=kapat]', ana);
    const perde = () => {
      sahne.innerHTML = `<img src="${o.kapak}" alt="">${filigran(o)}<div class="perde"><h1>${kacis(o.ad)}</h1><p>${kacis(o.kisa)}</p>
        <div class="sira"><button class="dugme" type="button" data-oyna="">${OYNA}Oyna</button><button class="dugme ikinci" type="button" data-oyna="tam">Tam ekran oyna</button></div></div>`;
      kapat.hidden = true;
    };
    const baslat = () => {
      if ($('iframe', sahne)) return;
      const f = document.createElement('iframe');
      f.src = o.adres; f.title = o.ad;
      f.allow = 'fullscreen; gamepad; autoplay; pointer-lock; clipboard-write; web-share';
      f.allowFullscreen = true;
      f.onload = () => f.focus();
      sahne.innerHTML = filigran(o); sahne.prepend(f); kapat.hidden = false;
    };
    const tamEkran = () => {
      baslat();
      const odak = () => $('iframe', sahne)?.focus();
      if (sahne.requestFullscreen) sahne.requestFullscreen().then(odak, () => {});
      else open(o.adres, '_blank', 'noopener');
    };
    perde();
    sahne.onclick = e => {
      const b = e.target.closest('[data-oyna]'); if (!b) return;
      b.dataset.oyna ? tamEkran() : baslat();
    };
    kapat.onclick = () => { perde(); $('[data-oyna]', sahne).focus() };
    $('[data-is=tam]', ana).onclick = tamEkran;
    $('[data-is=paylas]', ana).onclick = async e => {
      const b = e.currentTarget;
      try { await navigator.clipboard.writeText(location.href); b.textContent = 'Bağlantı kopyalandı' }
      catch { b.textContent = 'Kopyalanamadı, adres çubuğundan al' }
      setTimeout(() => b.textContent = 'Bağlantıyı kopyala', 2500);
    };
    $('.resimler').onclick = e => { const b = e.target.closest('button'); if (b) goster(o, +b.dataset.no) };
    yorumBolumu(o);
  }

  /* ---------- Görüntü büyütme ---------- */
  function goster(o, i) {
    const n = o.resimler.length;
    const git = x => { i = (x + n) % n; $('img', buyut).src = o.resimler[i]; $('img', buyut).alt = `${o.ad}, ${i + 1}. ekran görüntüsü` };
    git(i);
    buyut.onclick = e => {
      const is = e.target.dataset.is;
      if (is === 'onceki') git(i - 1); else if (is === 'sonraki') git(i + 1);
      else if (is === 'kapat' || e.target === buyut) buyut.close();
    };
    buyut.onkeydown = e => { if (e.key === 'ArrowLeft') git(i - 1); if (e.key === 'ArrowRight') git(i + 1) };
    buyut.showModal();
  }

  /* ---------- Yorum ve yıldız ---------- */
  function yorumBolumu(o) {
    const k = $('.yorumlar');
    if (!DB) { k.innerHTML = '<p class="kapali">Yorumlar henüz açılmadı. Kısa süre sonra buradan puan verip yorum yazabileceksin.</p>'; return }
    k.innerHTML = `
      <form novalidate><fieldset><legend>Puanın</legend><div class="puanla">${[5, 4, 3, 2, 1].map(p => `<input type="radio" name="puan" id="p${p}" value="${p}"><label for="p${p}" aria-label="${p} yıldız">★</label>`).join('')}</div></fieldset>
      <label>Adın <small>İstersen boş bırak</small><input type="text" name="ad" maxlength="24" autocomplete="nickname"></label>
      <label>Yorumun<textarea name="metin" maxlength="500"></textarea></label>
      <input class="tuzak" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="dugme">Yorumu gönder</button><p class="mesaj" aria-live="polite"></p></form>
      <div class="liste"><p class="bos">Yorumlar yükleniyor</p></div>`;
    const f = $('form', k), m = $('.mesaj', f), liste = $('.liste', k), anahtar = 'qulvaris-yorum-' + o.id;
    const soyle = (t, c) => { m.textContent = t; m.className = 'mesaj ' + c };
    const ciz = () => yorumlariGetir(o.id).then(l => {
      liste.innerHTML = l.length ? `<div class="ozet"><b>${sayi(ortalama(l))}</b><span>${yildizlar(Math.round(ortalama(l)))}<br>${l.length} yorum</span></div>` +
        l.map(y => `<article class="yorum"><header><strong>${kacis(y.ad || 'Misafir')}</strong>${yildizlar(Math.round(y.puan))}<time>${new Date(y.zaman).toLocaleDateString('tr', { day: 'numeric', month: 'long', year: 'numeric' })}</time></header><p>${kacis(y.metin)}</p></article>`).join('')
        : '<p class="bos">Henüz yorum yok. İlk yorumu sen yaz.</p>';
    }).catch(() => { liste.innerHTML = '<p class="bos">Yorumlar yüklenemedi. Bağlantını kontrol edip sayfayı yenile.</p>' });
    ciz();
    f.onsubmit = async e => {
      e.preventDefault();
      if (f.web.value) return;
      const puan = +f.puan.value, metin = f.metin.value.trim(), ad = f.ad.value.trim();
      if (!puan) return soyle('Önce yıldız seç.', 'hata');
      if (metin.length < 3) { soyle('Yorumun en az 3 harf olsun.', 'hata'); return f.metin.focus() }
      if (Date.now() - (+oku(anahtar) || 0) < AYARLAR.yorumBekleme * 36e5) return soyle('Bu oyuna yakın zamanda yorum yazdın. Yarın tekrar yazabilirsin.', 'hata');
      const b = $('button', f); if (b.dataset.mesgul) return; b.dataset.mesgul = 1; soyle('Gönderiliyor', '');
      try {
        const veri = { puan, metin, zaman: { '.sv': 'timestamp' } }; if (ad) veri.ad = ad;
        const r = await fetch(`${DB}/yorumlar/${o.id}.json`, { method: 'POST', body: JSON.stringify(veri) });
        if (!r.ok) throw Error(r.status);
        yaz(anahtar, Date.now()); f.reset(); soyle('Yorumun yayınlandı.', 'tamam');
        delete onbellek[o.id]; ciz();
      } catch { soyle('Yorum gönderilemedi. Bağlantını kontrol edip tekrar dene.', 'hata') }
      delete b.dataset.mesgul;
    };
  }

  /* ---------- Sayfa geçişi ---------- */
  function yol() {
    const h = location.hash.replace(/^#\/?/, '');
    if (location.hash === '#icerik') return ana.focus();
    if (buyut.open) buyut.close();
    const o = h.startsWith('oyun/') && OYUNLAR.find(x => x.id === h.slice(5));
    const sayfa = o ? o.id : 'vitrin';
    if (sayfa !== sonSayfa) { o ? oyunSayfasi(o) : vitrin(); }
    document.title = o ? `${o.ad} | Qulvaris` : 'Qulvaris: tarayıcıda oynanan oyunlar';
    const y = h === 'yakinda';
    document.querySelectorAll('.ust nav a').forEach((a, i) => (i === 1) === y ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    if (y && $('#yakinda')) $('#yakinda').scrollIntoView(); else scrollTo({ top: 0, behavior: 'instant' });
    if (sonSayfa && sayfa !== sonSayfa) ana.focus({ preventScroll: true });
    sonSayfa = sayfa;
  }
  ara.oninput = () => { if (sonSayfa !== 'vitrin') { location.hash = '#/'; yol(); ara.focus() } listele() };
  if (!YAKINDA.length) $('.ust nav a[href$="#/yakinda"]')?.remove();
  addEventListener('hashchange', yol);
  yol();
})();
