// Uçurtma: rüzgâr kuru çorabı havada tutar, ama yalnız ıslak ortağı ipi (lastiği) sağlam tutuyorsa. Boşluk basılıyken yükselir, bırakınca süzülerek iner, yön tuşlarıyla gider. Ortak ipi bırakırsa düşer.
// Harita verisi
//   zones: { type:'ucurtma', id, c, h, tavan, yon:[x,z], it?:2, acik? }  tavan: çorabın yükselebileceği y; yon: rüzgârın sürüklediği yön; it: sürükleme hızı
//   Aynı kutuya { type:'wind', force:[0,0,0], gevsek:.08 } da konur: kuru çorabın lastiği gevşer, yoksa ip onu aşağı çeker (fizik.js).
// Herkes yalnız kendi çorabını yürütür; ortağın ıslaklığı ve tutunuşu zaten ağdan geliyor, ileti gerekmez.
import { S } from './fizik.js'; import { icinde } from './duzenek.js';
export const U = { CIK: 5.2, IN: -2.4, SUZUL: 6.2, TEPKI: 7, YAN: 9, ISLAK: .5, SAVUR: 5 };
const DIL = {
  tr: { uc: 'UÇUYORSUN! Zıpla tuşu basılıyken yükselirsin, bırakınca inersin.', tut: 'Ortağın uçurtma oldu, sakın kıpırdama!', kuru: 'İkiniz de kuru: rüzgâr ikinizi de savurur. Biriniz ıslansın!', islak: 'Islak çorap uçmaz. Kuru olan zıplasın!' },
  en: { uc: 'YOU ARE FLYING! Hold jump to rise, let go to glide down.', tut: 'Your partner is a kite now, hold still!', kuru: 'Both dry: the wind blows you both away. One of you, get wet!', islak: 'Wet socks do not fly. The dry one should jump!' },
  de: { uc: 'DU FLIEGST! Sprungtaste halten zum Steigen, loslassen zum Sinken.', tut: 'Dein Partner ist jetzt ein Drachen, halt still!', kuru: 'Beide trocken: Der Wind weht euch beide weg. Einer muss nass werden!', islak: 'Nasse Socken fliegen nicht. Die trockene soll springen!' },
};
const dil = () => { try { return DIL[JSON.parse(localStorage.getItem('ct-dil'))] || DIL.tr; } catch { return DIL.tr; } };
export const tutar = o => o.w >= U.ISLAK && (o.yer || !!o.tut?.g) && !o.sers;

export function ucurtmaYap(K) {
  const { m, D, c, ui, ses } = K, Z = (m.zones || []).filter(z => z.type === 'ucurtma'); if (!Z.length) return null;
  const ucan = [0, 0], son = {}; let saat = 0; const yaz = k => { if (saat - (son[k] ?? -99) < 9) return; son[k] = saat; ui?.toast?.(dil()[k]); };
  const bolge = b => Z.find(z => !(z.acik && !(D.durum[z.acik] >= .5)) && icinde(z, b.p));
  return {
    ucan,
    once(i, g, dt) {
      const b = c[i], o = c[1 - i], z = bolge(b); if (!z || b.tut || b.sers || b.topla || b.sapan || g.topla) { ucan[i] = 0; return; }
      const it = z.it ?? 2, y = z.yon || [0, 0];
      if (b.w >= U.ISLAK) { ucan[i] = 0; if (o.w >= U.ISLAK && !b.yer) yaz('islak'); return; }
      if (!tutar(o)) { ucan[i] = 0; if (o.w < U.ISLAK && b.ucus <= 0) { b.v[0] += y[0] * U.SAVUR * dt; b.v[2] += y[1] * U.SAVUR * dt; if (!b.yer) yaz('kuru'); } return; }
      if (b.yer || b.ucus > 0 && !g.zipBas) { ucan[i] = 0; return; } // sapanla atılan çorabın yolunu rüzgâr bozmaz
      if (!ucan[i]) { ucan[i] = 1; yaz('uc'); ses?.play?.('launch_dry', { pos: b.p, volume: .5, rate: .7 }); }
      ucan[i] += dt; b.ucus = 0; const kal = z.tavan - b.p[1], hy = g.zipBas ? Math.max(-2, Math.min(U.CIK, kal * 2)) : U.IN; // tavana yaklaşınca yavaşlar, üstünde kalmaz
      const e = 1 - Math.exp(-U.TEPKI * dt); b.v[1] += (hy - b.v[1]) * e + S.G * dt;
      const n = Math.hypot(g.x, g.z) || 1, hx = g.x / n * U.SUZUL + y[0] * it, hz = g.z / n * U.SUZUL + y[1] * it, f = Math.min(1, U.YAN * dt); b.v[0] += (hx - b.v[0]) * f * .5; b.v[2] += (hz - b.v[2]) * f * .5;
    },
    adim(dt) { saat += dt; c.forEach((b, i) => { if (!b.uz && b.yer && b.w >= U.ISLAK && !c[1 - i].yer && !c[1 - i].tut && bolge(c[1 - i])) yaz('tut'); }); },
    poz(i, s) { if (ucan[i]) { s.anim = 'launch'; s.expression = 'happy'; } },
    don() { ucan[0] = ucan[1] = 0; },
  };
}
