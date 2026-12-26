// Bekleyen ortağın işleri ve ortak durum: ağırlıkla ya da tutunarak çalışan düzenekler, fırlatan sepet, sarkan ortağı sallama.
// K.D.durum[id] (0..1) burada yazılır. Verisi olmayan haritada durum tutmaz; sallama her haritada çalışır.
//
// Harita verisi
//   zones:  { type:'agirlik', id, esik, birak? }  içinde yerde duran çorapların yükü esik'i bulunca basılır, birak'ın (yoksa esik) altına inince bırakılır. Yük: kuru 1, ıslak 2.3
//           { type:'firlat', id, hedef:[x,y,z], havada?:.8 | v:[x,y,z], an?:.2, acar?:id2 }  düzenek bırakılıp an'a kadar kapanınca içinde duran çorabı fırlatır:
//             hedef verilirse çorap nerede durursa dursun eli havada saniye sonra oraya varır (tutamağın yeri), v verilirse sabit hız. fırlatınca .6 saniye takılıp durur, çorap kendi hızıyla devam eder. Kapanma boyunun ortası (an:.6 gibi) iyidir, birini fırlattığı an durum[id2] kalıcı olarak .25 saniyede 1 olur. Bölge sepetle birlikte gitmeli
//           { type:'salla' }  içinde sarkan çorap kendi tuşuyla az sallanır, uzağa ancak ortağı sallarsa gider
//           { ..., acik:id }  durum[id] < .5 iken bölge kapalı (fizik.js)
//   grabs:  { ..., kol:id }   çorap burada asılıyken basılı sayılır
//           { ..., acik:id }  durum[id] < .5 iken buraya tutunulmaz, tutan düşer
//   agirlik bölgesine ya da kol tutamağına: sure:.9 açılma, kapanma:.45 kapanma süresi, bekle:0 kapanmadan önce bekleme, kalici:false bir kez açılınca açık kalır
// Harita hareketi: update(dt, t, durum)
import { S } from './fizik.js'; import { balonYap } from './duzenek-gorsel.js';
const kis = (v, a, b) => v < a ? a : v > b ? b : v, sayi = v => Number.isFinite(v) ? v : 0, VARSAYILAN = { sure: .9, kapanma: .45, bekle: 0, kalici: false }, BOS = [0, 0];
export const YUK = w => S.KUTLE[0] + (S.KUTLE[1] - S.KUTLE[0]) * w;
export const SALLA = { guc: 14, ters: .3, hiz: 9, alt: 2, kendi: 3.5 }; // itiş, ters yönde kalan pay, hız sınırı, en az yükseklik farkı, 'salla' bölgesinde kendi tuşunun itişi
export function icinde(z, p) { // Dunya.bolgeler ile aynı ölçü
  const [a, b, c, w] = z.q || [0, 0, 0, 1], x = p[0] - z.c[0], y = p[1] + .5 - z.c[1], s = p[2] - z.c[2], A = -a, B = -b, C = -c, tx = 2 * (B * s - C * y), ty = 2 * (C * x - A * s), tz = 2 * (A * y - B * x);
  return Math.abs(x + w * tx + B * tz - C * ty) <= z.h[0] + .2 && Math.abs(y + w * ty + C * tx - A * tz) <= z.h[1] + .45 && Math.abs(s + w * tz + A * ty - B * tx) <= z.h[2] + .2;
}
export const sarkan = (b, o) => !!o.tut?.g && !b.yer && !b.tut && !b.topla && !b.sers && b.ucus <= 0 && o.p[1] - b.p[1] > SALLA.alt && Math.hypot(b.p[0] - o.p[0], b.p[1] - o.p[1], b.p[2] - o.p[2]) > S.RAHAT * .9;

export function duzenekYap(K) {
  const { m, D, c } = K, durum = D.durum, agir = [], firlat = [], salB = (m.zones || []).filter(z => z.type === 'salla'), kapili = (m.grabs || []).filter(g => g.acik).map(g => ({ g, r: g.r ?? .4 })), k = new Map(), yuk = [{}, {}], it = [BOS, BOS];
  const uzak = () => K.mod() === 'online' ? 1 - K.aktif() : -1, balon = K.THREE ? balonYap(K) : null; let kayit = [], sonY = '', sonI = '', bekI = 0;
  const kur = (id, x = {}) => { if (!k.has(id)) { k.set(id, { ...VARSAYILAN, v: 0, tepe: 0, bek: 0, bas: false, acik: false, kilitli: false, yer: null }); durum[id] = 0; } const d = k.get(id); for (const a in VARSAYILAN) if (x[a] !== undefined) d[a] = x[a]; d.yer ||= x.p || x.c; return d; };
  for (const g of m.grabs || []) if (g.kol) kur(g.kol, g);
  for (const z of m.zones || []) if (z.type === 'agirlik') { const d = kur(z.id, z); d.esik = z.esik ?? 1; d.alt = z.birak ?? d.esik; agir.push(z); } else if (z.type === 'firlat') { kur(z.id); if (z.acar) kur(z.acar, { sure: .25, kalici: true, p: z.c }); firlat.push(z); }
  const kapi = () => { for (const { g, r } of kapili) { const a = durum[g.acik] >= .5; g.r = a ? r : -99; if (!a) c.forEach((b, i) => { if (i !== uzak() && b.tut?.g === g) { b.tut = null; b.olay.push('birakti'); } }); } }; kapi();
  const SES = { basildi: ['release', .8, .7], birakildi: ['twang', .7, .8], acildi: ['unlock', .5, 1], kapandi: ['land_hard', .5, 1.2] }, ses = (a, d) => K.ses?.play(SES[a][0], { pos: d.yer || undefined, volume: SES[a][1], rate: SES[a][2] });
  function at(b, z) { if (!b.yer || b.sers || !icinde(z, b.p)) return false; b.p[1] += .05; if (z.hedef) { const T = z.havada ?? .8, h = z.hedef; b.v = [(h[0] - b.p[0]) / T, (h[1] - .75 - b.p[1]) / T + S.G * T / 2, (h[2] - b.p[2]) / T]; } else b.v = [...z.v]; b.tut = null; b.yer = false; b.zemin = null; b.ucus = 1.6; b.coy = 0; b.sapan = 0; b.olay.push('firladi'); if (z.acar && !k.get(z.acar).kilitli) { k.get(z.acar).kilitli = true; if (uzak() >= 0) K.yolla({ a: z.acar }); } return true; }
  // Yukarıda asılı ortak yön tuşuyla aşağıda sarkanı sallar: hareketin yönünde tam, tersine az iter, yani salınım büyür
  function it1(b, x, z, dt, guc) { const l = Math.hypot(x, z); if (l < .1) return; x /= l; z /= l; const h = b.v[0] * x + b.v[2] * z; if (h > SALLA.hiz) return; const a = guc * Math.min(1, l) * (h > -.4 ? 1 : SALLA.ters) * (1 - .15 * b.w) * dt; b.v[0] += x * a; b.v[2] += z * a; }
  // Çorabın ne bağırdığı: sepete binen BIRAK!, sarkan SALLA!, geçen BIRAKMA!, ipi tutan BİN HADİ!
  function is(i) {
    const b = c[i], o = c[1 - i], ben = b.tut?.g?.kol, onun = o.tut?.g?.kol, F = id => firlat.filter(z => z.id === id), dolu = (id, x) => k.get(id).v > .95 && x.yer && F(id).some(z => icinde(z, x.p));
    if (ben && F(ben).length) return dolu(ben, o) ? null : 'tutuyor'; if (ben) return null;
    if (onun) return !F(onun).length ? 'birakma' : dolu(onun, b) ? 'birak' : null;
    return sarkan(b, o) ? 'salla' : null;
  }
  const E = {
    durum, is, balon,
    once(i, g, dt) { // aynı girdi bir karede birkaç adım kullanılır: kısılan tuş her adımda geri konur
      const b = c[i], o = c[1 - i]; if (g.hx !== undefined) { g.x = g.hx; g.z = g.hz; } it[i] = b.tut?.g && !b.sapan ? [g.x, g.z] : BOS; if (!sarkan(b, o)) return;
      if (salB.some(z => icinde(z, b.p))) { it1(b, g.x, g.z, dt, SALLA.kendi); g.hx = g.x; g.hz = g.z; g.x = g.z = 0; } it1(b, it[1 - i][0], it[1 - i][1], dt, SALLA.guc);
    },
    adim(dt) {
      const u = uzak(); for (let i = 0; i < 2; i++) if (i !== u) { const b = c[i], y = {}, kol = b.tut?.g?.kol; for (const z of agir) if (b.yer && icinde(z, b.p)) y[z.id] = Math.round(YUK(b.w) * 10) / 10; if (kol) y[kol] = 99; yuk[i] = y; }
      if (u >= 0) { // herkes yalnız kendi çorabının yükünü ve itişini bildirir, iki taraf aynı toplamı bulur
        const y = JSON.stringify(yuk[1 - u]), i = it[1 - u].map(v => Math.round(v * 4) / 4), s = String(i); bekI -= dt; if (y !== sonY || s !== sonI && bekI <= 0) { sonY = y; sonI = s; bekI = .12; K.yolla({ y: yuk[1 - u], i }); }
      }
      for (const [id, d] of k) {
        const bas = d.kilitli || (yuk[0][id] || 0) + (yuk[1][id] || 0) >= ((d.bas ? d.alt : d.esik) ?? 99) - .001, once = d.v;
        if (bas !== d.bas) { d.bas = bas; ses(bas ? 'basildi' : 'birakildi', d); if (!bas) d.bek = d.bekle; }
        if (bas) d.v = Math.min(1, d.v + dt / d.sure); else if ((d.bek -= dt) <= 0) d.v = Math.max(0, d.v - dt / d.kapanma);
        if (d.v >= 1 && !d.acik) { d.acik = true; if (d.kalici) d.kilitli = true; ses('acildi', d); } if (d.v <= 0 && d.acik) { d.acik = false; ses('kapandi', d); }
        if (bas) d.tepe = d.v; durum[id] = d.v * d.v * (3 - 2 * d.v);
        if (d.v < once && d.tepe > .6) for (const z of firlat) if (z.id === id && once > (z.an ?? .2) && d.v <= (z.an ?? .2)) { if ([0, 1].filter(i => i !== u && at(c[i], z)).length) d.bek = .6; else if (u >= 0 && c[u].yer && icinde(z, c[u].p)) d.bek = .6; }
      }
      kapi();
    },
    // kayıt yerine dönünce: o kayda kadar kalıcı açılanlar açık kalır, gerisi kapanır
    cp() { kayit = [...k].filter(([, d]) => d.kilitli).map(([id]) => id); },
    don() { for (const [id, d] of k) { const v = kayit.includes(id) ? 1 : 0; Object.assign(d, { v, tepe: 0, bek: 0, bas: !!v, acik: !!v, kilitli: !!v }); durum[id] = v; } yuk[0] = {}; yuk[1] = {}; it[0] = it[1] = BOS; sonY = sonI = ''; kapi(); },
    hepsi() { sonY = sonI = ''; const v = {}; for (const [id, d] of k) if (d.v) v[id] = [d.v, d.kilitli ? 1 : 0]; K.yolla({ v }); },
    al(o) {
      const u = uzak(); if (u < 0 || !o) return;
      if (o.y && typeof o.y === 'object') { const y = {}; for (const id in o.y) if (k.has(id)) y[id] = kis(sayi(o.y[id]), 0, 99); yuk[u] = y; }
      if (typeof o.a === 'string' && k.get(o.a)?.kalici) k.get(o.a).kilitli = true;
      if (Array.isArray(o.i)) it[u] = [kis(sayi(o.i[0]), -1, 1), kis(sayi(o.i[1]), -1, 1)];
      if (o.v && typeof o.v === 'object') for (const id in o.v) { const d = k.get(id); if (d && Array.isArray(o.v[id])) { d.v = Math.max(d.v, kis(sayi(o.v[id][0]), 0, 1)); if (d.kalici && o.v[id][1]) d.kilitli = true; } }
    },
    kamera(q, i, dt) { if (i === (K.mod() === 'local' ? 0 : K.aktif())) balon?.update(dt, [is(0), is(1)]); }, // kamera yerine oturduktan sonra, kenara çekme aynı kareye göre olsun
    bitti() { balon?.kapat(); }, at() { balon?.dispose(); },
  };
  return E;
}
