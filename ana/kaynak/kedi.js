// Kedi: pervazda uyur, çorap gelince uyanır. Bakarken önünden kıpırdayarak geçen patiyi yer ve geri uçar. Ortak yumağın ipine asılıp sallarsa kedi ona döner, yol açılır.
// Harita verisi: m.kedi = { c:[x,y,z], enz: önündeki şeridin yarı boyu, uyan: uyanma uzaklığı }. Yumak kolu: tutamakta kol:'yumak' (duzenek.js durum.yumak'ı yazar).
// durum.kedi (0 uyur, 1 uyanık) ve durum.pati (vuruşun ilerleyişi) burada yazılır. Vuruş kararını herkes kendi çorabı için verir, ortağa yalnız patinin görüntüsü gider.
export const KD = { SABIR: .32, HIZ: 1, VUR: [0, 6.2, 8.5], SURE: .45, DAL: 5 };
const DIL = {
  tr: { uyan: 'Şşşt… kedi uyandı! Bakarken kıpırdama.', vur: 'PATİ! Biriniz yumağı sallasın, öteki geçsin.', oyala: 'Kedi yumağa daldı, GEÇ GEÇ GEÇ!' },
  en: { uyan: 'Shh… the cat woke up! Freeze while it stares.', vur: 'SWAT! One of you dangle the yarn, the other sneaks by.', oyala: 'The cat is on the yarn, GO GO GO!' },
  de: { uyan: 'Pst… die Katze ist wach! Nicht bewegen, wenn sie guckt.', vur: 'PFOTE! Einer wackelt mit dem Wollknäuel, der andere schleicht vorbei.', oyala: 'Die Katze jagt das Knäuel, LOS LOS LOS!' },
};
const dil = () => { try { return DIL[JSON.parse(localStorage.getItem('ct-dil'))] || DIL.tr; } catch { return DIL.tr; } };
export function kediYap(K) {
  const V = K.m.kedi; if (!V) return null; const { c, D, ses, ui } = K, d = D.durum; d.kedi = d.pati = 0;
  const kus = [0, 0], yan = [1, 1], soy = {}; let saat = 0, yok = 99, vur = 0, oy = false; const yaz = (k, ara) => { if (saat - (soy[k] ?? -99) < ara) return; soy[k] = saat; ui?.toast?.(dil()[k]); };
  const pati = () => { vur = KD.SURE; ses?.play?.('vacuum_caught', { pos: V.c, volume: .7, rate: 1.7 }); };
  return {
    once(i, g, dt) {
      const b = c[i], z = b.p[2] - V.c[2], y = b.p[1] - V.c[1], on = Math.abs(b.p[0] - V.c[0]) < 3 && y > -1 && y < 2.2; if (Math.abs(z) > V.enz || !on) { if (on) yan[i] = Math.sign(z) || 1; kus[i] = 0; return; }
      const gorur = d.kedi > .8 && !(d.yumak >= .5) && !b.sers && !b.topla, h = Math.hypot(b.v[0], b.v[2]); kus[i] = gorur && h > KD.HIZ ? kus[i] + dt : Math.max(0, kus[i] - dt * 2);
      if (kus[i] > KD.SABIR) { kus[i] = 0; b.sers = .8; b.tut = null; b.sapan = 0; b.yer = false; b.ucus = 0; b.v = [KD.VUR[0], KD.VUR[1], yan[i] * KD.VUR[2]]; b.olay.push('carpti'); pati(); K.yolla?.({ p: 1 }); yaz('vur', 5); }
    },
    adim(dt) {
      saat += dt; const yakin = c.some(b => Math.hypot(b.p[0] - V.c[0], b.p[2] - V.c[2]) < V.uyan && Math.abs(b.p[1] - V.c[1]) < 4); yok = yakin ? 0 : yok + dt;
      if (yakin && d.kedi < .1) { yaz('uyan', 60); ses?.play?.('sock_scared', { pos: V.c, volume: .5 }); } d.kedi = Math.max(0, Math.min(1, d.kedi + (yok < KD.DAL ? dt / .6 : -dt / 1.5)));
      const o = d.yumak >= .5 && d.kedi > .8; if (o && !oy) yaz('oyala', 12); oy = o; vur = Math.max(0, vur - dt); d.pati = vur ? 1 - vur / KD.SURE : 0;
    },
    al(o) { if (o?.p === 1) pati(); }, don() { kus[0] = kus[1] = 0; vur = 0; }, at() { d.kedi = d.pati = 0; },
  };
}
