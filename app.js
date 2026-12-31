import { anahtar, oku, yaz, rastgele, kimlik } from './veri.js?v=3';

// ---------- Sorular ----------
const SORU = [['s1', 'Grupta en çok kim ses kaydı atar?'], ['s2', '“Yoldayım” deyip hâlâ evde olan kim?'], ['s3', 'Mesajı görüp cevap yazmayı en çok kim unutur?'], ['s4', '2027’de en çok kim gezer?'], ['s5', '2027’de bizi en çok kim şaşırtır?']];
const YILBASI = new Date(2027, 0, 1), KAPANIS = Date.UTC(2027, 0, 2);
const simdi = () => Date.now(), kapandi = () => simdi() >= KAPANIS;

const kok = document.getElementById('app'), DEPO = `yilbasi2-${anahtar.slice(0, 6)}`;
const h = (ad, oz = {}, ...ic) => { const e = document.createElement(ad); for (const [k, v] of Object.entries(oz)) { if (v === false || v == null) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : v); } e.append(...ic.flat(3).filter((x) => x != null && x !== false)); return e; };
const sakla = () => { try { const { foto, ...x } = c; localStorage.setItem(DEPO, JSON.stringify(x)); } catch { /* gizli sekme */ } };
let c = (() => { try { return JSON.parse(localStorage.getItem(DEPO) || '{}'); } catch { return {}; } })(), dolduran = [], sayacZ, yenileZ;

// ---------- Sus: her cevapta geyigin boynuzuna bir sus asilir ----------
const RENK = ['#d92b3a', '#f3b63f', '#7fc7b2', '#f7f2e8', '#d92b3a', '#f3b63f', '#7fc7b2', '#f7f2e8', '#d92b3a'], YER = [[62, 60], [238, 60], [34, 84], [266, 84], [88, 30], [212, 30], [50, 24], [250, 24], [112, 74]];
const BOYNUZ = '<path d="M122 112C112 92 84 92 66 78S44 44 46 16M100 95C98 74 92 54 90 26M72 82C58 84 42 82 30 70M50 50C40 48 28 42 22 32"/>';
const sus = (n, bitti) => { const k = h('div', { class: 'sus' + (bitti ? ' bitti' : ''), 'aria-hidden': 'true' }); k.innerHTML = `<svg viewBox="0 0 300 268"><g fill="none" stroke="#c79a6b" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">${BOYNUZ}<g transform="matrix(-1 0 0 1 300 0)">${BOYNUZ}</g></g>${YER.slice(0, n).map(([x, y], i) => `<g class="${i === n - 1 && !bitti ? 'as' : ''}"><path d="M${x} ${y - 8}v12" stroke="#f7f2e8" stroke-width="1.5"/><rect x="${x - 3.5}" y="${y + 2}" width="7" height="5" fill="#f3d58a"/><circle class="top" cx="${x}" cy="${y + 17}" r="11" fill="${RENK[i]}"/><path d="M${x - 6} ${y + 15}q2-5 6-6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></g>`).join('')}
<g class="kulak"><path d="M104 136C80 118 56 120 46 134c12 20 38 26 60 20z" fill="#8a5a3c"/><path d="M98 138c-14-9-28-10-38-3 10 10 24 13 38 11z" fill="#e2b592"/></g><g class="kulak sag"><path d="M196 136c24-18 48-16 58-2-12 20-38 26-60 20z" fill="#8a5a3c"/><path d="M202 138c14-9 28-10 38-3-10 10-24 13-38 11z" fill="#e2b592"/></g>
<path d="M100 236h100l22 32H78z" fill="#8a5a3c"/><path d="M150 100c34 0 52 20 52 50 0 24-10 36-14 58-4 20-18 32-38 32s-34-12-38-32c-4-22-14-34-14-58 0-30 18-50 52-50z" fill="#9c6845"/><path d="M150 102c12 0 18 14 14 34-3 16-8 24-14 24s-11-8-14-24c-4-20 2-34 14-34z" fill="#b98560"/><ellipse cx="150" cy="206" rx="33" ry="29" fill="#e9c6a5"/><ellipse cx="150" cy="191" rx="15" ry="10.5" fill="#33201a"/><ellipse cx="145" cy="187.500" rx="4.500" ry="2.500" fill="#fff" opacity=".55"/><path d="M150 202v8M136 211q14 11 28 0" fill="none" stroke="#6b4030" stroke-width="3.500" stroke-linecap="round"/>
<g class="goz" fill="#231612"><ellipse cx="121" cy="158" rx="7" ry="9"/><ellipse cx="179" cy="158" rx="7" ry="9"/><circle cx="123.500" cy="154" r="2.500" fill="#fff"/><circle cx="181.500" cy="154" r="2.500" fill="#fff"/></g>
<path d="M84 238q66 26 132 0l8 22q-74 28-148 0z" fill="#d92b3a"/><path d="M96 243l5 22M118 249l3 22M182 249l-3 22M204 243l-5 22" stroke="#f7f2e8" stroke-width="4"/>${bitti ? '<text x="150" y="267" text-anchor="middle">2027</text>' : ''}</svg>`; return k; };

// ---------- Sayac ----------
const iki = (n) => String(n).padStart(2, '0');
function sayac(hedef, bitti) { const e = h('p', { class: 'sayac', role: 'timer' }), yazdir = () => { const k = hedef - simdi(); if (k <= 0) { clearInterval(sayacZ); bitti(e); return; } const s = Math.floor(k / 1000), g = Math.floor(s / 86400); e.textContent = `${g ? `${g} gün ` : ''}${iki(Math.floor(s / 3600) % 24)}:${iki(Math.floor(s / 60) % 60)}:${iki(s % 60)}`; }; clearInterval(sayacZ); sayacZ = setInterval(yazdir, 1000); yazdir(); return e; }

// ---------- Akis ----------
const goster = (...ic) => { clearInterval(sayacZ); clearInterval(yenileZ); kok.replaceChildren(...ic.flat(2).filter(Boolean)); scrollTo(0, 0); };
const ADIM = [...SORU.map(([k, s]) => () => kimSorusu(k, s)), kelimeSorusu, hedefSorusu, fotoSorusu, notSorusu];
let adim = 0;
const ileri = () => { adim++; sakla(); adim < ADIM.length ? ADIM[adim]() : muhurle(); }, geri = () => { if (adim) { adim--; ADIM[adim](); } else ben(); };
const ekran = (soru, ...ic) => goster(h('header', { class: 'ust' }, h('button', { class: 'geri', onclick: geri }, 'Geri'), h('span', {}, `${adim + 1} / ${ADIM.length}`)), sus(adim), h('h1', { class: 'soru' }, soru), ...ic);
const adGecerli = (a) => a.trim().replace(/\s+/g, ' ').slice(0, 24);
function giris() {
  goster(sus(0), h('h1', { class: 'baslik' }, '2027 Zaman Kapsülü'),
    kapandi() ? h('p', { class: 'alt' }, 'Kapsül kapandı.') : [h('p', { class: 'alt' }, simdi() < YILBASI ? 'Yeni yıla' : 'Mutlu yıllar!'), simdi() < YILBASI && h('p', { class: 'sayac yer' }), h('p', { class: 'aciklama' }, '9 soru, 2 dakika. Bitirince grubun cevaplarını, hedeflerini, fotoğraflarını ve notlarını görürsün. Seninkileri de grup görür.'), h('button', { class: 'ana', onclick: ben }, 'Kapsülü doldur')],
    kapandi() && h('button', { class: 'ana', onclick: sonuc }, 'Sonuçları gör'), dolduran.length > 0 && h('p', { class: 'kucuk' }, `${dolduran.length} kişi doldurdu`));
  kok.querySelector('.yer')?.replaceWith(sayac(YILBASI, (e) => { e.previousSibling.textContent = 'Mutlu yıllar!'; e.remove(); kutla(); }));
}
function ben() {
  adim = 0; const hata = h('p', { class: 'hata', role: 'alert' }), g = h('input', { type: 'text', maxlength: 24, placeholder: 'Adını yaz', 'aria-label': 'Adın', autocomplete: 'given-name', enterkeyhint: 'next' }), b = h('button', { class: 'ana', disabled: !c.ben }, 'Devam'); g.value = c.ben || '';
  g.addEventListener('input', () => { b.disabled = !g.value.trim(); hata.textContent = ''; });
  goster(h('header', { class: 'ust' }, h('button', { class: 'geri', onclick: giris }, 'Geri')), h('h1', { class: 'soru' }, 'Adın ne?'), h('form', { class: 'metin', onsubmit: (e) => {
    e.preventDefault(); const ad = adGecerli(g.value); if (!ad) return;
    if (dolduran.some((d) => kimlik(d) === kimlik(ad))) { hata.textContent = `${ad} kapsülü zaten doldurdu. Aynı isimde biriysen soyadının ilk harfini ekle.`; return; }
    c.ben = ad; sakla(); ADIM[0]();
  } }, g, b), hata); g.focus();
}
function kimSorusu(k, s) { ekran(s, metin(k, { ad: s, ornek: 'Cevabını yaz', en: 24 }, 'Devam', true)); }
const metin = (alan, oz, dugme, zorunlu) => { const g = h(oz.uzun ? 'textarea' : 'input', { maxlength: oz.en, placeholder: oz.ornek, 'aria-label': oz.ad, rows: oz.uzun ? 4 : null, autocomplete: 'off' }), b = h('button', { class: 'ana', disabled: zorunlu && !c[alan] }, dugme); g.value = c[alan] || ''; g.addEventListener('input', () => { c[alan] = g.value.trim().replace(/\s+/g, ' '); b.disabled = zorunlu && !c[alan]; }); return h('form', { class: 'metin', onsubmit: (e) => { e.preventDefault(); ileri(); } }, g, b); };
function kelimeSorusu() { ekran('2026’yı tek kelimeyle anlat', metin('kelime', { ad: 'Kelime', ornek: 'Bir kelime', en: 20 }, 'Devam', true), h('p', { class: 'kucuk' }, 'Bu kelime sonuçlarda isimsiz görünür.')); }
function hedefSorusu() { ekran('2027’de mutlaka yapacağın tek şey ne?', metin('hedef', { ad: 'Hedefin', ornek: 'Grup da görecek', en: 200, uzun: true }, 'Devam', true)); }

// ---------- Fotograf: telefonda kucultulur ----------
async function kucult(f) { const u = URL.createObjectURL(f), r = new Image(); r.src = u; await r.decode(); let w = 1100, d; const t = h('canvas'); for (const q of [0.8, 0.7, 0.6, 0.5, 0.4]) { const o = Math.min(1, w / Math.max(r.naturalWidth, r.naturalHeight)); t.width = Math.round(r.naturalWidth * o); t.height = Math.round(r.naturalHeight * o); t.getContext('2d').drawImage(r, 0, 0, t.width, t.height); d = t.toDataURL('image/jpeg', q); if (d.length < 480000) break; w *= 0.85; } URL.revokeObjectURL(u); if (d.length > 690000) throw 0; return d; }
function fotoSorusu() {
  const hata = h('p', { class: 'hata', role: 'alert' }), g = h('input', { type: 'file', accept: 'image/*', id: 'foto', class: 'gizli', onchange: async () => { const f = g.files[0]; if (!f) return; hata.textContent = 'Hazırlanıyor…'; try { c.foto = await kucult(f); fotoSorusu(); } catch { hata.textContent = 'Bu dosya açılamadı. Başka bir fotoğraf seç.'; } } });
  ekran('2026’dan bir fotoğraf bırak', c.foto && h('figure', { class: 'foto' }, h('img', { src: c.foto, alt: 'Seçtiğin fotoğraf' })), g, h('label', { for: 'foto', class: c.foto ? 'ikinci' : 'ana' }, c.foto ? 'Başka fotoğraf seç' : 'Fotoğraf seç'), hata, c.foto ? h('button', { class: 'ana', onclick: ileri }, 'Devam') : h('button', { class: 'ikinci', onclick: ileri }, 'Fotoğrafsız geç'));
}
function notSorusu() {
  const kime = h('input', { maxlength: 24, placeholder: 'Kime', 'aria-label': 'Kime', autocomplete: 'off' }), not = h('textarea', { maxlength: 400, rows: 4, placeholder: 'Notun. Grup da görecek', 'aria-label': 'Notun' }), b = h('button', { class: 'ana' }, 'Devam'), bak = () => { c.kime = kime.value.trim().replace(/\s+/g, ' '); c.not = not.value.trim(); b.disabled = !(c.kime && c.not); };
  kime.value = c.kime || ''; not.value = c.not || ''; kime.addEventListener('input', bak); not.addEventListener('input', bak); bak();
  ekran('Bir arkadaşına not bırak', h('form', { class: 'metin', onsubmit: (e) => { e.preventDefault(); if (!b.disabled) ileri(); } }, kime, not, b), h('button', { class: 'ikinci', onclick: () => { c.not = ''; c.kime = ''; ileri(); } }, 'Notsuz geç'));
}

// ---------- Muhur ----------
function muhurle() {
  const hata = h('p', { class: 'hata', role: 'alert' }), b = h('button', { class: 'ana', onclick: async () => {
    b.disabled = true; b.textContent = 'Gönderiliyor…'; hata.textContent = '';
    try {
      c.no ||= rastgele(); sakla();
      await yaz([['dolduran', kimlik(c.ben), { ad: c.ben }], ['oy', c.no, { ...Object.fromEntries(SORU.map(([k]) => [k, c[k]])), kelime: c.kelime.slice(0, 20) }], ['kilitli', c.no, { ad: c.ben, hedef: c.hedef, foto: c.foto, ...(c.kime && c.not && { kime: c.kime, not: c.not }) }]]);
      bitti();
    } catch (e) {
      // Baglanti cevap gelmeden koptuysa kayit yazilmis olabilir: kendi oyumuz listede mi bak.
      try { if ((await oku('oy')).some((x) => x.id === c.no)) return bitti(); } catch { /* baglanti yok */ }
      hata.textContent = e.kod === 409 ? `${c.ben} adıyla kapsül zaten doldurulmuş.` : e.kod === 403 ? 'Kapsül artık yeni kayıt almıyor.' : 'Gönderilemedi. Cevapların duruyor, internetini kontrol edip yeniden dene.'; b.disabled = false; b.textContent = 'Gönder';
    }
  } }, 'Gönder');
  goster(h('header', { class: 'ust' }, h('button', { class: 'geri', onclick: () => { adim = ADIM.length - 1; ADIM[adim](); } }, 'Geri')), sus(9), h('h1', { class: 'soru' }, 'Kapsülün hazır'), h('p', { class: 'aciklama' }, 'Gönderince cevapların gruba açılır ve değiştirilemez.'), b, hata);
}
function bitti() { c = { ben: c.ben, no: c.no, bitti: true }; sakla(); goster(sus(9, true), h('h1', { class: 'baslik' }, 'Gönderildi')); kutla(); setTimeout(sonuc, 2200); }

// ---------- Sonuclar ----------
const adYaz = (s) => s?.toLocaleLowerCase('tr').replace(/(^|[\s-])(\S)/g, (_, b, x) => b + x.toLocaleUpperCase('tr'));
const say = (l) => { const m = new Map(); for (const x of l) if (x) { const k = x.toLocaleLowerCase('tr'); m.set(k, [x, (m.get(k)?.[1] || 0) + 1]); } return [...m.values()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'tr')); };
async function sonuc() {
  goster(sus(9, true), h('h1', { class: 'baslik' }, 'Sonuçlar'), h('p', { class: 'aciklama' }, 'Yükleniyor…')); let oylar, birakilan = [];
  const ciz = () => {
    const n = oylar.length, blok = SORU.map(([k, s]) => { const l = say(oylar.map((o) => adYaz(o[k]))), en = l[0]?.[1]; return h('section', { class: 'sonuc' }, h('h2', {}, s), h('ol', {}, l.slice(0, 5).map(([ad, x]) => h('li', { class: x === en ? 'ilk' : '' }, h('span', {}, ad), h('span', {}, `%${Math.round(x / n * 100)}`), h('i', {}, h('b', { style: `width:${x / n * 100}%` }))))), l.length > 5 && h('p', { class: 'kucuk' }, `ve ${l.length - 5} kişi daha`)); });
    const kel = say(oylar.map((o) => o.kelime)), enk = kel[0]?.[1] || 1, y = scrollY;
    ic.replaceChildren(...(n ? [h('p', { class: 'aciklama' }, `${n} kişi cevapladı.`), ...blok, h('section', { class: 'sonuc' }, h('h2', {}, '2026 bizim için'), h('p', { class: 'kelimeler' }, kel.map(([k, x]) => h('span', { style: `font-size:${22 + 18 * (x - 1) / Math.max(1, enk - 1)}px` }, x > 1 ? `${k} ×${x}` : k))))] : [h('p', { class: 'aciklama' }, 'Henüz kimse doldurmadı.')]), ...(gorur ? gruptan(birakilan) : n ? [h('section', { class: 'sonuc' }, h('p', {}, 'Hedefleri, fotoğrafları ve notları görmek için önce kapsülü doldur.'))] : []), h('section', { class: 'sonuc' }, h('h2', {}, 'Kapsülü dolduranlar'), h('p', {}, dolduran.join(', ') || 'Kimse yok'))); scrollTo(0, y);
  };
  const gorur = c.bitti || kapandi(), ic = h('div'), cek = async () => { let g; [oylar, dolduran, g] = await Promise.all([oku('oy'), oku('dolduran').then((l) => l.map((d) => d.ad)), gorur && birakilan.length === 0 ? oku('kilitli') : null]); if (gorur) { if (!g && birakilan.length !== oylar.length) g = await oku('kilitli'); if (g) birakilan = g.sort((a, b) => a.ad.localeCompare(b.ad, 'tr')); } };
  try { await cek(); } catch { goster(sus(9, true), h('h1', { class: 'baslik' }, 'Sonuçlar'), h('p', { class: 'hata' }, 'Sonuçlar yüklenemedi.'), h('button', { class: 'ana', onclick: sonuc }, 'Yeniden dene')); return; }
  const paylas = async () => { const m = `2027 Zaman Kapsülü\n${SORU.map(([k, s]) => { const l = say(oylar.map((o) => adYaz(o[k]))), e = l.filter((x) => x[1] === l[0][1]).map((x) => x[0]); return `${s} ${e.join(', ')}`; }).join('\n')}\n\n${location.href}`; try { if (navigator.share) await navigator.share({ text: m }); else { await navigator.clipboard.writeText(m); p.textContent = 'Kopyalandı'; } } catch { /* vazgecti */ } }, p = h('button', { class: 'ana', onclick: paylas }, 'Sonuçları gruba at');
  goster(sus(9, true), h('h1', { class: 'baslik' }, 'Sonuçlar'), ic, oylar.length > 0 && p, !c.bitti && !kapandi() && h('button', { class: 'ikinci', onclick: giris }, 'Kapsülü doldur')); ciz();
  yenileZ = setInterval(async () => { if (document.hidden || !ic.isConnected) return; const o = oylar.length; try { await cek(); if (oylar.length !== o) ciz(); } catch { /* sonra yine denenir */ } }, 15000);
}
const gruptan = (l) => [
  l.some((x) => x.not) && h('section', { class: 'sonuc' }, h('h2', {}, 'Notlar'), l.filter((x) => x.not).map((x) => h('blockquote', {}, h('b', {}, `${adYaz(x.kime)},`), h('p', {}, x.not), h('cite', {}, x.ad)))),
  l.length > 0 && h('section', { class: 'sonuc' }, h('h2', {}, '2027’de mutlaka'), l.map((x) => h('article', {}, h('h3', {}, x.ad), h('p', {}, x.hedef)))),
  l.some((x) => x.foto) && h('section', { class: 'sonuc' }, h('h2', {}, '2026’dan kalanlar'), l.filter((x) => x.foto?.startsWith('data:image/jpeg')).map((x) => h('figure', { class: 'foto' }, h('img', { src: x.foto, alt: `${x.ad} bıraktı`, loading: 'lazy' }), h('figcaption', {}, x.ad)))),
].filter(Boolean);

// ---------- Kar ve kutlama ----------
const t = document.getElementById('kar'), x = t.getContext('2d'), az = matchMedia('(prefers-reduced-motion:reduce)').matches; let G, Y, tane = [], konfeti = [];
const boyut = () => { const o = Math.min(2, devicePixelRatio || 1); G = innerWidth; Y = innerHeight; t.width = G * o; t.height = Y * o; x.setTransform(o, 0, 0, o, 0, 0); }; addEventListener('resize', boyut); boyut();
tane = Array.from({ length: Math.min(70, Math.round(G / 7)) }, () => ({ x: Math.random() * G, y: Math.random() * Y, r: 1 + Math.random() * 2.4, h: 0.25 + Math.random() * 0.6, f: Math.random() * 6 }));
function kutla() { if (az) return; konfeti = Array.from({ length: 130 }, (_, i) => ({ x: G / 2, y: Y * 0.32, a: (Math.random() - 0.5) * 11, b: -Math.random() * 11 - 2, d: Math.random() * 6, r: ['#f3b63f', '#d92b3a', '#fff6e6', '#8fd3c4'][i % 4], s: 5 + Math.random() * 6 })); if (!donuyor) dongu(); }
let donuyor = false; const cizKar = () => { x.clearRect(0, 0, G, Y); x.fillStyle = 'rgba(255,246,230,.7)'; for (const k of tane) { x.beginPath(); x.arc(k.x, k.y, k.r, 0, 7); x.fill(); } for (const k of konfeti) { x.save(); x.translate(k.x, k.y); x.rotate(k.d); x.fillStyle = k.r; x.fillRect(-k.s / 2, -k.s / 3, k.s, k.s / 1.6); x.restore(); } };
function dongu() { donuyor = true; for (const k of tane) { k.y += k.h; k.f += 0.01; k.x += Math.sin(k.f) * 0.25; if (k.y > Y + 4) { k.y = -4; k.x = Math.random() * G; } } for (const k of konfeti) { k.b += 0.24; k.x += k.a; k.y += k.b; k.a *= 0.985; k.d += 0.12; } konfeti = konfeti.filter((k) => k.y < Y + 20); cizKar(); requestAnimationFrame(dongu); }
az ? cizKar() : dongu();

// ---------- Baslangic ----------
async function basla() {
  if (!anahtar) return goster(sus(0), h('h1', { class: 'baslik' }, 'Bu kapsül gizli'), h('p', { class: 'aciklama' }, 'Yalnızca gruba atılan linkle açılır. Linki sana gönderen kişiden iste.'));
  goster(sus(0), h('p', { class: 'aciklama' }, 'Yükleniyor…'));
  try { dolduran = (await oku('dolduran')).map((k) => k.ad); } catch (e) { return goster(sus(0), h('h1', { class: 'baslik' }, e.kod === 403 ? 'Link eksik ya da yanlış' : 'Bağlantı kurulamadı'), h('p', { class: 'aciklama' }, e.kod === 403 ? 'Gruptaki linke yeniden dokun ya da linki baştan sona kopyala.' : 'İnternetini kontrol et.'), h('button', { class: 'ana', onclick: basla }, 'Yeniden dene')); }
  c.bitti ? sonuc() : giris();
}
addEventListener('hashchange', () => location.reload()); basla();
