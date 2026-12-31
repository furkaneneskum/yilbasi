// Kayitlar Firestore'da durur. Adresteki gizli anahtar olmadan ne okunur ne yazilir.
const PROJE = 'portfoy01-73596', API = 'AIzaSyDVI9OJvfzWNE0tzzLTMD6bopS7ZMLVWuI';
const YOL = `projects/${PROJE}/databases/(default)/documents`, KOK = `https://firestore.googleapis.com/v1/${YOL}`;
// Bu andan once yazilanlar deneme sayilir, hic gosterilmez.
const SIFIR = '2026-12-31T14:24:22';
export const anahtar = location.hash.slice(1).split('?')[0];
const coz = (d) => ({ id: d.name.split('/').pop(), ...Object.fromEntries(Object.entries(d.fields || {}).map(([k, v]) => [k, v.stringValue])) });
export async function oku(bolum) {
  const l = []; let s = '';
  do { const y = await fetch(`${KOK}/kapsul/${anahtar}/${bolum}?pageSize=300&key=${API}${s && `&pageToken=${encodeURIComponent(s)}`}`); if (!y.ok) throw Object.assign(new Error('okunamadi'), { kod: y.status }); const j = await y.json(); l.push(...(j.documents || []).filter((d) => d.createTime > SIFIR).map(coz)); s = j.nextPageToken || ''; } while (s);
  return l;
}
// Hepsi birden yazilir: biri olmazsa hicbiri yazilmaz.
export async function yaz(kayitlar) {
  const y = await fetch(`${KOK}:commit?key=${API}`, { method: 'POST', body: JSON.stringify({ writes: kayitlar.map(([bolum, id, alan]) => ({ update: { name: `${YOL}/kapsul/${anahtar}/${bolum}/${id}`, fields: Object.fromEntries(Object.entries(alan).filter(([, v]) => v).map(([k, v]) => [k, { stringValue: v }])) }, currentDocument: { exists: false } })) }) });
  if (!y.ok) { const j = await y.json().catch(() => ({})); throw Object.assign(new Error('yazilamadi'), { kod: y.status, durum: j.error?.status }); }
}
export const rastgele = () => [...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, '0')).join('');
export const kimlik = (ad) => '2-' + [...new TextEncoder().encode(ad.toLocaleLowerCase('tr'))].map((x) => x.toString(16).padStart(2, '0')).join('');
