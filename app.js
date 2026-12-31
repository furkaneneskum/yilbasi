import { anahtar, oku, yaz, rastgele, kimlik } from './veri.js';

// ---------- Sorular ----------
const SORU = [['s1', 'Grupta en çok kim ses kaydı atar?'], ['s2', '“Yoldayım” deyip hâlâ evde olan kim?'], ['s3', 'Mesajı görüp cevap yazmayı en çok kim unutur?'], ['s4', '2027’de en çok kim gezer?'], ['s5', '2027’de bizi en çok kim şaşırtır?']];
const YILBASI = new Date(2027, 0, 1), KAPANIS = Date.UTC(2027, 0, 2), ACILIS = Date.UTC(2027, 11, 31, 17);
const simdi = () => Date.now(), acildi = () => simdi() >= ACILIS, kapandi = () => simdi() >= KAPANIS;

const kok = document.getElementById('app'), DEPO = `kapsul-${anahtar.slice(0, 6)}`;
const h = (ad, oz = {}, ...ic) => { const e = document.createElement(ad); for (const [k, v] of Object.entries(oz)) { if (v === false || v == null) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : v); } e.append(...ic.flat(3).filter((x) => x != null && x !== false)); return e; };
const sakla = () => { try { const { foto, ...x } = c; localStorage.setItem(DEPO, JSON.stringify(x)); } catch { /* gizli sekme */ } };
let c = (() => { try { return JSON.parse(localStorage.getItem(DEPO) || '{}'); } catch { return {}; } })(), kisiler = [], dolduran = [], sayacZ, yenileZ;

// ---------- Sus: cevap verdikce dolan kapsul ----------
const RENK = ['#f3b63f', '#8fd3c4', '#fff6e6', '#f08a7a', '#f3b63f', '#8fd3c4', '#fff6e6', '#f08a7a', '#f3b63f'], YER = [[88, 178], [118, 184], [148, 180], [102, 158], [133, 160], [76, 156], [160, 156], [118, 137], [92, 134]];
const sus = (n, muhur) => { const k = h('div', { class: 'sus' + (muhur ? ' muhurlu' : ''), 'aria-hidden': 'true' }); k.innerHTML = `<svg viewBox="0 0 236 224"><path d="M118 0v34" stroke="#f3b63f" stroke-width="2"/><g class="govde"><circle cx="118" cy="132" r="80" fill="#d92b3a"/><circle cx="118" cy="132" r="66" fill="#a81a2c"/>${YER.slice(0, n).map(([x, y], i) => `<rect class="${i === n - 1 ? 'dus' : ''}" x="${x - 11}" y="${y - 8}" width="22" height="16" fill="${RENK[i]}" transform="rotate(${(i * 37) % 50 - 25} ${x} ${y})"/>`).join('')}<path d="M70 92q14-26 42-30" fill="none" stroke="#fff6e6" stroke-width="7" stroke-linecap="round" opacity=".55"/></g><g class="kapak"><rect x="96" y="38" width="44" height="22" fill="#f3b63f"/><path d="M96 45h44M96 53h44" stroke="#c98a1c" stroke-width="2"/><circle cx="118" cy="34" r="7" fill="none" stroke="#f3b63f" stroke-width="4"/></g>${muhur ? '<g class="muhur"><path d="M40 118q78 34 156 0v34q-78 34-156 0z" fill="#f3b63f"/><text x="118" y="158" text-anchor="middle">31.12.2027</text></g>' : ''}</svg>`; return k; };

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
async function kisiEkle(ad) { ad = adGecerli(ad); if (!ad) return null; const v = kisiler.find((k) => kimlik(k) === kimlik(ad)); if (v) return v; try { await yaz([['kisi', kimlik(ad), { ad }]]); } catch (e) { if (e.kod !== 409) throw e; } kisiler.push(ad); return ad; }
const isimler = (sec, { secili, haric, ekle = 'İsim ekle' } = {}) => {
  const hata = h('p', { class: 'hata', role: 'alert' }), g = h('input', { type: 'text', maxlength: 24, placeholder: ekle, 'aria-label': ekle, autocomplete: 'off', enterkeyhint: 'done' });
  const f = h('form', { class: 'ekle', onsubmit: async (e) => { e.preventDefault(); if (!g.value.trim()) return g.focus(); f.inert = true; try { sec(await kisiEkle(g.value)); } catch { hata.textContent = 'Eklenemedi. İnternetini kontrol edip yeniden dene.'; } f.inert = false; } }, g, h('button', {}, 'Ekle'));
  return [h('div', { class: 'isimler' }, kisiler.filter((k) => k !== haric).sort((a, b) => a.localeCompare(b, 'tr')).map((k) => h('button', { class: secili === k ? 'secili' : '', onclick: () => sec(k) }, k))), f, hata];
};

function giris() {
  goster(sus(0), h('h1', { class: 'baslik' }, '2027 Zaman Kapsülü'),
    kapandi() ? h('p', { class: 'alt' }, 'Kapsül mühürlendi.') : [h('p', { class: 'alt' }, simdi() < YILBASI ? 'Yeni yıla' : 'Mutlu yıllar!'), simdi() < YILBASI && h('p', { class: 'sayac yer' }), h('p', { class: 'aciklama' }, '9 soru, 2 dakika. Oylamanın sonucu hemen çıkar. Hedefin, fotoğrafın ve gizli notun 31 Aralık 2027’ye kadar kilitli kalır.'), h('button', { class: 'ana', onclick: ben }, 'Kapsülü doldur')],
    kapandi() && h('button', { class: 'ana', onclick: sonuc }, 'Sonuçları gör'), dolduran.length > 0 && h('p', { class: 'kucuk' }, `${dolduran.length} kişi doldurdu`));
  kok.querySelector('.yer')?.replaceWith(sayac(YILBASI, (e) => { e.previousSibling.textContent = 'Mutlu yıllar!'; e.remove(); kutla(); }));
}
function ben() {
  adim = 0; goster(h('header', { class: 'ust' }, h('button', { class: 'geri', onclick: giris }, 'Geri')), h('h1', { class: 'soru' }, 'Sen kimsin?'), ...isimler((ad) => { if (dolduran.some((d) => kimlik(d) === kimlik(ad))) { const p = kok.querySelector('.hata'); p.textContent = `${ad} kapsülü zaten doldurdu. Aynı isimde biriysen soyadının ilk harfini ekle.`; return; } c.ben = ad; sakla(); grup(); }, { secili: c.ben, ekle: 'Adını yaz' }));
}
function grup() {
  if (kisiler.length >= 4) return ADIM[0]();
  goster(h('header', { class: 'ust' }, h('button', { class: 'geri', onclick: ben }, 'Geri')), h('h1', { class: 'soru' }, 'Grupta başka kim var?'), h('p', { class: 'aciklama' }, 'Sorularda bu isimlerden seçeceksiniz. Bir kez eklenen isim herkeste görünür.'), ...isimler((ad) => { if (ad) { grupDevam(); } }, {}), h('button', { class: 'ana', disabled: kisiler.length < 2, onclick: () => ADIM[0]() }, 'Sorulara geç'));
}
const grupDevam = () => { const l = kisiler.length; if (l < 4) grup(); else { goster(h('header', { class: 'ust' }, h('button', { class: 'geri', onclick: ben }, 'Geri')), h('h1', { class: 'soru' }, 'Grupta başka kim var?'), ...isimler(grupDevam, {}), h('button', { class: 'ana', onclick: () => ADIM[0]() }, 'Sorulara geç')); } kok.querySelector('input').focus(); };
function kimSorusu(k, s) { ekran(s, ...isimler((ad) => { c[k] = ad; ileri(); }, { secili: c[k] })); }
const metin = (alan, oz, dugme, zorunlu) => { const g = h(oz.uzun ? 'textarea' : 'input', { maxlength: oz.en, placeholder: oz.ornek, 'aria-label': oz.ad, rows: oz.uzun ? 4 : null, autocomplete: 'off' }), b = h('button', { class: 'ana', disabled: zorunlu && !c[alan] }, dugme); g.value = c[alan] || ''; g.addEventListener('input', () => { c[alan] = g.value.trim(); b.disabled = zorunlu && !c[alan]; }); return h('form', { class: 'metin', onsubmit: (e) => { e.preventDefault(); ileri(); } }, g, b); };
function kelimeSorusu() { ekran('2026’yı tek kelimeyle anlat', metin('kelime', { ad: 'Kelime', ornek: 'Bir kelime', en: 20 }, 'Devam', true), h('p', { class: 'kucuk' }, 'Bu kelime sonuçlarda isimsiz görünür.')); }
function hedefSorusu() { ekran('2027’de mutlaka yapacağın tek şey ne?', metin('hedef', { ad: 'Hedefin', ornek: 'Yazdığın kilitlenir', en: 200, uzun: true }, 'Kapsüle koy', true)); }

// ---------- Fotograf: telefonda kucultulur ----------
async function kucult(f) { const u = URL.createObjectURL(f), r = new Image(); r.src = u; await r.decode(); let w = 1100, d; const t = h('canvas'); for (const q of [0.8, 0.7, 0.6, 0.5, 0.4]) { const o = Math.min(1, w / Math.max(r.naturalWidth, r.naturalHeight)); t.width = Math.round(r.naturalWidth * o); t.height = Math.round(r.naturalHeight * o); t.getContext('2d').drawImage(r, 0, 0, t.width, t.height); d = t.toDataURL('image/jpeg', q); if (d.length < 480000) break; w *= 0.85; } URL.revokeObjectURL(u); if (d.length > 690000) throw 0; return d; }
function fotoSorusu() {
  const hata = h('p', { class: 'hata', role: 'alert' }), g = h('input', { type: 'file', accept: 'image/*', id: 'foto', class: 'gizli', onchange: async () => { const f = g.files[0]; if (!f) return; hata.textContent = 'Hazırlanıyor…'; try { c.foto = await kucult(f); fotoSorusu(); } catch { hata.textContent = 'Bu dosya açılamadı. Başka bir fotoğraf seç.'; } } });
  ekran('2026’dan bir fotoğraf bırak', c.foto && h('figure', { class: 'foto' }, h('img', { src: c.foto, alt: 'Seçtiğin fotoğraf' })), g, h('label', { for: 'foto', class: c.foto ? 'ikinci' : 'ana' }, c.foto ? 'Başka fotoğraf seç' : 'Fotoğraf seç'), hata, c.foto ? h('button', { class: 'ana', onclick: ileri }, 'Kapsüle koy') : h('button', { class: 'ikinci', onclick: ileri }, 'Fotoğrafsız geç'));
}
function notSorusu() {
  if (!c.kime) return ekran('Kime gizli not bırakıyorsun?', ...isimler((ad) => { c.kime = ad; sakla(); notSorusu(); }, { haric: c.ben }), h('button', { class: 'ikinci', onclick: () => { c.not = ''; ileri(); } }, 'Notsuz geç'));
  ekran(`${c.kime} için gizli not`, metin('not', { ad: 'Notun', ornek: 'Bir yıl sonra okuyacak', en: 400, uzun: true }, 'Kapsüle koy', true), h('button', { class: 'ikinci', onclick: () => { c.kime = ''; notSorusu(); } }, 'Başka birini seç'));
}

// ---------- Muhur ----------
function muhurle() {
  const hata = h('p', { class: 'hata', role: 'alert' }), b = h('button', { class: 'ana', onclick: async () => {
    b.disabled = true; b.textContent = 'Mühürleniyor…'; hata.textContent = '';
    try {
      c.no ||= rastgele(); sakla();
      await yaz([['dolduran', kimlik(c.ben), { ad: c.ben }], ['oy', c.no, { ...Object.fromEntries(SORU.map(([k]) => [k, c[k]])), kelime: c.kelime.slice(0, 20) }], ['kilitli', c.no, { ad: c.ben, hedef: c.hedef, foto: c.foto, ...(c.kime && c.not && { kime: c.kime, not: c.not }) }]]);
      bitti();
    } catch (e) {
      // Baglanti cevap gelmeden koptuysa kayit yazilmis olabilir: kendi oyumuz listede mi bak.
      try { if ((await oku('oy')).some((x) => x.id === c.no)) return bitti(); } catch { /* baglanti yok */ }
      hata.textContent = e.kod === 409 ? `${c.ben} adıyla kapsül zaten doldurulmuş.` : e.kod === 403 ? 'Kapsül artık yeni kayıt almıyor.' : 'Gönderilemedi. Cevapların duruyor, internetini kontrol edip yeniden dene.'; b.disabled = false; b.textContent = 'Mührü bas';
    }
  } }, 'Mührü bas');
  goster(h('header', { class: 'ust' }, h('button', { class: 'geri', onclick: () => { adim = ADIM.length - 1; ADIM[adim](); } }, 'Geri')), sus(9), h('h1', { class: 'soru' }, 'Kapsülün hazır'), h('p', { class: 'aciklama' }, 'Mühürledikten sonra cevaplarını değiştiremezsin.'), b, hata);
}
function bitti() { c = { ben: c.ben, no: c.no, bitti: true }; sakla(); goster(sus(9, true), h('h1', { class: 'baslik' }, 'Mühürlendi')); kutla(); setTimeout(sonuc, 2200); }

// ---------- Sonuclar ----------
const say = (l) => { const m = new Map(); for (const x of l) if (x) { const k = x.toLocaleLowerCase('tr'); m.set(k, [x, (m.get(k)?.[1] || 0) + 1]); } return [...m.values()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'tr')); };
async function sonuc() {
  goster(sus(9, true), h('h1', { class: 'baslik' }, 'Sonuçlar'), h('p', { class: 'aciklama' }, 'Yükleniyor…')); let oylar;
  const ciz = () => {
    const n = oylar.length, blok = SORU.map(([k, s]) => { const l = say(oylar.map((o) => o[k])), en = l[0]?.[1]; return h('section', { class: 'sonuc' }, h('h2', {}, s), h('ol', {}, l.slice(0, 5).map(([ad, x]) => h('li', { class: x === en ? 'ilk' : '' }, h('span', {}, ad), h('span', {}, `%${Math.round(x / n * 100)}`), h('i', {}, h('b', { style: `width:${x / n * 100}%` }))))), l.length > 5 && h('p', { class: 'kucuk' }, `ve ${l.length - 5} kişi daha`)); });
    const kel = say(oylar.map((o) => o.kelime)), enk = kel[0]?.[1] || 1, y = scrollY;
    ic.replaceChildren(...(n ? [h('p', { class: 'aciklama' }, `${n} kişi cevapladı.`), ...blok, h('section', { class: 'sonuc' }, h('h2', {}, '2026 bizim için'), h('p', { class: 'kelimeler' }, kel.map(([k, x]) => h('span', { style: `font-size:${22 + 18 * (x - 1) / Math.max(1, enk - 1)}px` }, x > 1 ? `${k} ×${x}` : k))))] : [h('p', { class: 'aciklama' }, 'Henüz kimse doldurmadı.')]), h('section', { class: 'sonuc' }, h('h2', {}, 'Kapsülü dolduranlar'), h('p', {}, dolduran.join(', ') || 'Kimse yok'))); scrollTo(0, y);
  };
  const ic = h('div'), cek = async () => { [oylar, dolduran] = await Promise.all([oku('oy'), oku('dolduran').then((l) => l.map((d) => d.ad))]); };
  try { await cek(); } catch { goster(sus(9, true), h('h1', { class: 'baslik' }, 'Sonuçlar'), h('p', { class: 'hata' }, 'Sonuçlar yüklenemedi.'), h('button', { class: 'ana', onclick: sonuc }, 'Yeniden dene')); return; }
  const kilit = acildi() ? h('button', { class: 'ana', onclick: ac }, 'Kapsülü aç') : [h('p', { class: 'alt' }, 'Kapsülün açılmasına'), h('p', { class: 'sayac yer' })];
  const paylas = async () => { const m = `2027 Zaman Kapsülü\n${SORU.map(([k, s]) => { const l = say(oylar.map((o) => o[k])), e = l.filter((x) => x[1] === l[0][1]).map((x) => x[0]); return `${s} ${e.join(', ')}`; }).join('\n')}\n\n${location.href}`; try { if (navigator.share) await navigator.share({ text: m }); else { await navigator.clipboard.writeText(m); p.textContent = 'Kopyalandı'; } } catch { /* vazgecti */ } }, p = h('button', { class: 'ana', onclick: paylas }, 'Sonuçları gruba at');
  goster(sus(9, true), h('h1', { class: 'baslik' }, 'Sonuçlar'), kilit, ic, !acildi() && h('button', { class: 'ikinci', onclick: takvim }, 'Açılış gününü takvime ekle'), oylar.length > 0 && p, !c.bitti && !kapandi() && h('button', { class: 'ikinci', onclick: giris }, 'Kapsülü doldur')); ciz(); kok.querySelector('.yer')?.replaceWith(sayac(ACILIS, () => sonuc()));
  yenileZ = setInterval(async () => { if (document.hidden || !ic.isConnected) return; const o = oylar.length; try { await cek(); if (oylar.length !== o) ciz(); } catch { /* sonra yine denenir */ } }, 15000);
}
function takvim() { const t = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//kapsul//TR\r\nBEGIN:VEVENT\r\nUID:kapsul-2027@zaman\r\nDTSTAMP:20261231T120000Z\r\nDTSTART:20271231T170000Z\r\nDTEND:20271231T180000Z\r\nSUMMARY:2027 Zaman Kapsülü açılıyor\r\nDESCRIPTION:${location.href}\r\nURL:${location.href}\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:Kapsül açılıyor\r\nTRIGGER:PT0S\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR`; const a = h('a', { href: URL.createObjectURL(new Blob([t], { type: 'text/calendar' })), download: 'zaman-kapsulu.ics' }); document.body.append(a); a.click(); a.remove(); }

// ---------- 31 Aralik 2027 ----------
async function ac() {
  let l; try { l = await oku('kilitli'); } catch { return; } const ad = c.ben && dolduran.includes(c.ben) ? c.ben : null;
  const ciz = (benim) => { const n = l.filter((x) => x.not && x.kime === benim); goster(h('header', { class: 'ust' }, h('button', { class: 'geri', onclick: sonuc }, 'Geri')), h('h1', { class: 'baslik' }, 'Kapsül açıldı'), benim ? h('section', { class: 'sonuc' }, h('h2', {}, `${benim}, sana bırakılan notlar`), n.length ? n.map((x) => h('blockquote', {}, x.not, h('cite', {}, x.ad))) : h('p', {}, 'Bu kez not yok.')) : [h('h2', {}, 'Notlarını okumak için adını seç'), h('div', { class: 'isimler' }, kisiler.map((k) => h('button', { onclick: () => ciz(k) }, k)))], h('section', { class: 'sonuc' }, h('h2', {}, '2027 hedefleriniz'), l.map((x) => h('article', {}, h('h3', {}, x.ad), h('p', {}, x.hedef), x.foto?.startsWith('data:image/jpeg') && h('img', { src: x.foto, alt: `${x.ad} bıraktı`, loading: 'lazy' }))))); kutla(); }; ciz(ad);
}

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
  try { [kisiler, dolduran] = await Promise.all(['kisi', 'dolduran'].map((b) => oku(b).then((l) => l.map((k) => k.ad)))); } catch (e) { return goster(sus(0), h('h1', { class: 'baslik' }, e.kod === 403 ? 'Link eksik ya da yanlış' : 'Bağlantı kurulamadı'), h('p', { class: 'aciklama' }, e.kod === 403 ? 'Gruptaki linke yeniden dokun ya da linki baştan sona kopyala.' : 'İnternetini kontrol et.'), h('button', { class: 'ana', onclick: basla }, 'Yeniden dene')); }
  c.bitti ? sonuc() : giris();
}
addEventListener('hashchange', () => location.reload()); basla();
