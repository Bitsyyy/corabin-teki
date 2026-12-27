// Ek parçalar: oyun.js ve fizik.js'e dokunmadan oyuna bağlanan modüller. Bağlantı kuralı: SOZLESME.md, "Ek parçalar".
// Yeni parça: dosyanı kaynak/ içine koy, LISTE'ye bir satır ekle (birleştirmeyi ana başlık yapar). Sıra önemlidir: durum en başta.
import { duzenekYap } from './duzenek.js'; import { cekmecelerYap } from './cekmeceler.js'; import { islakYap } from './islak.js'; import { hareketYap } from './hareket.js'; import { kovalamaYap } from './kovalama.js'; import { finalYap } from './final.js'; import { kisilikYap } from './kisilik.js'; import { acilisYap } from './acilis.js'; import { kolYap } from './kol.js'; import { ucurtmaYap } from './ucurtma.js'; import { kediYap } from './kedi.js'; import { firtinaYap } from './firtina.js'; import { fenerYap } from './fener.js'; import { tozYap } from './toz.js';
export const LISTE = [
  ['duzenek', duzenekYap], ['cekmeceler', cekmecelerYap], ['islak', islakYap], ['hareket', hareketYap], ['kol', kolYap], ['ucurtma', ucurtmaYap], ['kedi', kediYap], ['firtina', firtinaYap], ['kovalama', kovalamaYap], ['final', finalYap], ['fener', fenerYap], ['toz', tozYap], ['kisilik', kisilikYap], ['acilis', acilisYap],
];
export function eklerKur(K, liste = LISTE) {
  const E = []; for (const [ad, yap] of liste) { const e = yap({ ...K, ek: a => E.find(x => x.ad === a)?.e, yolla: o => K.yolla({ ad, o }) }); if (e) E.push({ ad, e }); }
  const hepsi = (f, ...a) => { for (const { e } of E) e[f]?.(...a); }, biri = (f, ...a) => { for (const { e } of E) { const r = e[f]?.(...a); if (r) return r; } return null; };
  return {
    once: (i, g, dt) => { let atla = false; for (const { e } of E) if (e.once?.(i, g, dt)) atla = true; return atla; }, // true: bu adımda çorabın fiziği işlemez
    adim: dt => hepsi('adim', dt), ciz: dt => hepsi('ciz', dt), poz: (i, s) => { hepsi('poz', i, s); return s; }, sonra: dt => hepsi('sonra', dt),
    olay: (i, ad, uzaktan) => hepsi('olay', i, ad, uzaktan), don: () => hepsi('don'), cp: n => hepsi('cp', n), bitti: () => hepsi('bitti'), hepsi: () => hepsi('hepsi'),
    al: m => E.find(x => x.ad === m.ad)?.e.al?.(m.o), kamera: (q, i, dt) => !!biri('kamera', q, i, dt), kilit: () => !!biri('kilit'), engel: n => !!biri('engel', n), ipucu: i => biri('ipucu', i), kovala: () => Math.max(0, ...E.map(x => x.e.kovala?.() || 0)), at: () => hepsi('at'),
  };
}
