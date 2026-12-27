// Çorabın Teki: oynanış fiziği. three.js'e bağlı değil, yalnız sayı dizileri. Her bilgisayar kendi çorabını hesaplar, ortağı ağdan gelir.
import { suzulYol, yolda, bos } from './suzul.js';
export const S = {
  ASILI_BOY: .85, ASILI_G: 15, ASILI_POMPA: 8, UZAN: 1.2, UZAN_CEK: 9, // tutunma: sarkaç boyu, ağırlığı, tuşun gücü, uzanma payı ve çekişi
  G: 24, ADIM: 1 / 120, R: .3, BOY: 1,
  hiz: [5.2, 3.8], zip: [8.77, 6.58], ivme: 46, havaIvme: 20, EGIM: Math.cos(40 * Math.PI / 180),
  RAHAT: 3, GERME: 8, SINIR: 14, YAY: 12, SONUM: 1.6, TUT: 1.2,
  SAPAN_DUZ: 16, SAPAN_DIK: 19.7, SAPAN_SURE: .8, CAPA_KURU: .88, UCAN_ISLAK: .57, KENDI_KURU: 1 / 70, KUTLE: [1, 2.3], CAP: .34,
  ISLAK_UZAK: .18, ISLAK_UZA: 3, SIKMA: .3, // ıslak ortak: yatayda daha hızlı fırlatır, ıslak lastik daha çok uzar; ıslak çorap fırlarken suyu sıkılır
};
const kis = (v, a, b) => v < a ? a : v > b ? b : v, kar = (c, w) => c[0] + (c[1] - c[0]) * w;
const boy3 = a => Math.hypot(a[0], a[1], a[2]);
export const uzak = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
function don(q, x, y, z, o) { const [a, b, c, w] = q, tx = 2 * (b * z - c * y), ty = 2 * (c * x - a * z), tz = 2 * (a * y - b * x); o[0] = x + w * tx + b * tz - c * ty; o[1] = y + w * ty + c * tx - a * tz; o[2] = z + w * tz + a * ty - b * tx; return o; }
function geri(q, x, y, z, o) { return don([-q[0], -q[1], -q[2], q[3]], x, y, z, o); }
export const NRM = [0, 0, 0]; const L = [0, 0, 0], N = NRM, BQ = [0, 0, 0, 1];

// Noktanın engele uzaklığı (içerideyse eksi) ve dışa bakan yönü -> N
export function mesafe(c, x, y, z) {
  const q = c.q || BQ; geri(q, x - c.c[0], y - c.c[1], z - c.c[2], L); let d;
  if (c.type === 'box') {
    const h = c.h, ex = Math.abs(L[0]) - h[0], ey = Math.abs(L[1]) - h[1], ez = Math.abs(L[2]) - h[2];
    if (ex <= 0 && ey <= 0 && ez <= 0) { d = Math.max(ex, ey, ez); const a = d === ey ? 1 : d === ex ? 0 : 2; const s = L[a] < 0 ? -1 : 1; don(q, a === 0 ? s : 0, a === 1 ? s : 0, a === 2 ? s : 0, N); return d; }
    const px = Math.max(ex, 0) * Math.sign(L[0]), py = Math.max(ey, 0) * Math.sign(L[1]), pz = Math.max(ez, 0) * Math.sign(L[2]); d = Math.hypot(px, py, pz) || 1e-9; don(q, px / d, py / d, pz / d, N); return d;
  }
  if (c.type === 'capsule') { const k = kis(L[1], -c.hh, c.hh), dy = L[1] - k; d = Math.hypot(L[0], dy, L[2]) || 1e-9; don(q, L[0] / d, dy / d, L[2] / d, N); return d - c.r; }
  const ra = Math.hypot(L[0], L[2]) || 1e-9, er = ra - c.r, ey = Math.abs(L[1]) - c.hh, sy = L[1] < 0 ? -1 : 1;
  if (er <= 0 && ey <= 0) { if (ey > er) { don(q, 0, sy, 0, N); return ey; } don(q, L[0] / ra, 0, L[2] / ra, N); return er; }
  const a = Math.max(er, 0), b = Math.max(ey, 0); d = Math.hypot(a, b) || 1e-9; don(q, L[0] / ra * a / d, sy * b / d, L[2] / ra * a / d, N); return d;
}
const sinirR = c => c.type === 'box' ? Math.hypot(...c.h) : c.type === 'capsule' ? c.r + c.hh : Math.hypot(c.r, c.hh);

const KV = [0, 0, 0], YT = [0, 0, 0, 0];
export class Dunya {
  constructor(m) { this.durum = {};
    this.m = m; this.C = m.colliders || []; this.G = m.grabs || []; this.Z = m.zones || []; this.t = 0; this.kare = new Map(); this.killY = m.killY ?? -20;
    const id = new Map(this.C.map(c => [c.id, c])); this.oynak = [];
    for (const c of this.C) c._r = sinirR(c);
    for (const mv of m.movers || []) for (const i of mv.colliderIds || []) { const c = id.get(i); if (c) { c._o = { c: [...c.c], q: [...(c.q || BQ)] }; this.oynak.push(c); } }
  }
  // (x, z) çevresindeki engeller: 3 birimlik kareler, kare ilk sorulduğunda dolar; oynayanlar her karede vardır
  yan(x, z) {
    const i = Math.floor(x / 3), j = Math.floor(z / 3), a = i * 8192 + j; let l = this.kare.get(a); if (l) return l; const x0 = i * 3 - 1.2, x1 = x0 + 5.4, z0 = j * 3 - 1.2, z1 = z0 + 5.4;
    l = this.C.filter(c => { if (c._o) return true; let ax = c._r, az = c._r; if (c.type === 'box') { ax = az = 0; for (let k = 0; k < 3; k++) { don(c.q || BQ, k === 0 ? c.h[0] : 0, k === 1 ? c.h[1] : 0, k === 2 ? c.h[2] : 0, KV); ax += Math.abs(KV[0]); az += Math.abs(KV[2]); } } return c.c[0] + ax > x0 && c.c[0] - ax < x1 && c.c[2] + az > z0 && c.c[2] - az < z1; });
    this.kare.set(a, l); return l;
  }
  adim(dt) { this.t += dt; for (const c of this.oynak) { for (let i = 0; i < 3; i++) c._o.c[i] = c.c[i]; const q = c.q || BQ; for (let i = 0; i < 4; i++) c._o.q[i] = q[i]; } this.m.update?.(dt, this.t, this.durum); }
  bolgeler(p, f) { for (const z of this.Z) { if (z.acik && !(this.durum[z.acik] >= .5)) continue; geri(z.q || BQ, p[0] - z.c[0], p[1] + .5 - z.c[1], p[2] - z.c[2], L); if (Math.abs(L[0]) <= z.h[0] + .2 && Math.abs(L[1]) <= z.h[1] + .45 && Math.abs(L[2]) <= z.h[2] + .2) f(z); } }
  tutamak(p, uzak = 0) { // en yakın tutunma noktası; uzak: erişme payı
    const hx = p[0], hy = p[1] + .75, hz = p[2]; let en = null, em = 1e9;
    for (const g of this.G) { const q = tutYer(g, hx, hy, hz), d = Math.hypot(q[0] - hx, q[1] - hy, q[2] - hz) - (g.r || .4) * .5; if (d < S.TUT + uzak && d < em) { em = d; en = { g, s: q[3] }; } }
    return en;
  }
  dolu(x, y, z, pay = 0, kam = false) { for (const c of pay > 1 ? this.C : this.yan(x, z)) { if (c.oneWay || kam && c.noCam) continue; const dx = x - c.c[0], dy = y - c.c[1], dz = z - c.c[2], r = c._r + pay; if (dx * dx + dy * dy + dz * dz < r * r && mesafe(c, x, y, z) < pay) return c; } return null; }
}
export function tutYer(g, hx, hy, hz, s) {
  if (g.kind !== 'rope' || !g.a) return [g.p[0], g.p[1], g.p[2], 0];
  const a = g.a, b = g.b, x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2]; if (s === undefined) s = kis(((hx - a[0]) * x + (hy - a[1]) * y + (hz - a[2]) * z) / (x * x + y * y + z * z || 1), 0, 1);
  return [a[0] + x * s, a[1] + y * s, a[2] + z * s, s];
}

export const yeniCorap = () => ({ p: [0, 0, 0], v: [0, 0, 0], yaw: 0, yer: false, n: [0, 1, 0], zemin: null, w: 0, coy: 0, zb: 0, zk: false, tut: null, uzan: null, tutK: false, sapan: 0, sapanK: false, ucus: 0, topla: 0, sers: 0, kon: 0, konH: 0, olay: [], uz: false, dus: 0, cp: 0 });
export const bosTus = () => ({ x: 0, z: 0, zip: false, zipBas: false, tut: false, sapan: false, topla: false, yon: [0, .6, .8] });
export const capali = b => !!b.tut;

// Islanan çift lastiği daha çok uzatır
export const sinir = (b, o) => S.SINIR + S.ISLAK_UZA * kis(Math.max(b.w, o.w) * 1.25, 0, 1);
// Sapanın çıkış hızı. Islak ortak yalnız uzaklık katar, yüksekliği değiştirmez
export function sapanHiz(b, o, yon, k = 1) {
  const e = Math.max(0, yon[1]), h = S.SAPAN_DUZ + (S.SAPAN_DIK - S.SAPAN_DUZ) * e * e, saglam = !o.tut || o.tut.g ? 1 : S.CAPA_KURU + (1 - S.CAPA_KURU) * kis(o.w * 1.6, 0, 1);
  const v = h * saglam * (1 - (1 - S.UCAN_ISLAK) * kis(b.w * 1.25, 0, 1)) * (.35 + .65 * k), y = v * (1 + S.ISLAK_UZAK * kis(o.w * 1.25, 0, 1)); return [yon[0] * y, yon[1] * v, yon[2] * y];
}
export function konum(b, p, yaw) { b.p = [...p]; b.v = [0, 0, 0]; if (yaw !== undefined) b.yaw = yaw; b.iyi = null; b.icS = 0; b.tut = null; b.tutK = false; b.ucus = b.topla = b.sapan = 0; b.toplaY = null; b.yer = false; b.zemin = null; }

// Bir adım; sonunda gövde bir eşyanın içinde kaldıysa son boş yerine döner (iki eşyanın arasında ezilme, oynayan eşya, ağ sıçraması)
// Q ile gelen çorap ortağın neresinde durur: gelen yana en yakın, altı dolu ve boş yer
const altiDolu = (D, x, y, z) => D.dolu(x, y - .1, z, .15) || D.dolu(x, y - .35, z, .15);
function yanYer(D, b, o) {
  const a0 = Math.atan2(b.p[2] - o.p[2], b.p[0] - o.p[0]); for (const r of [.75, .62]) for (const k of [0, 1, -1, 2, -2, 3, -3, 4]) { const x = Math.cos(a0 + k * Math.PI / 4) * r, z = Math.sin(a0 + k * Math.PI / 4) * r; if (altiDolu(D, o.p[0] + x, o.p[1], o.p[2] + z) && bos(D, o.p[0] + x, o.p[1] + .1, o.p[2] + z, .2)) return [x, z]; } return null;
}
export function adim(b, o, g, D, dt) {
  adimIc(b, o, g, D, dt); if (b.dus || b.toplaY?.gec) { b.icS = 0; return; }
  const p = b.p; if (!D.dolu(p[0], p[1] + .5, p[2], -.04)) { b.icS = 0; if (!(b.iyi && uzak(b.iyi, p) < .2) && bos(D, ...p, .2)) b.iyi = [...p]; return; }
  if (++b.icS < 5) return; let h = b.iyi && uzak(b.iyi, p) < 4 && bos(D, ...b.iyi, .15) ? b.iyi : null;
  for (let r = .3; !h && r < 4; r += .3) for (let k = 0; !h && k < 17; k++) { const a = k * .785, e = k > 15 ? 0 : 1, y = k < 8 ? 0 : r * .8, q = [p[0] + Math.cos(a) * r * e, p[1] + (e ? y : r), p[2] + Math.sin(a) * r * e]; if (bos(D, ...q, .2)) h = q; }
  if (h) { for (let i = 0; i < 3; i++) { p[i] = h[i]; b.v[i] *= .2; } b.yer = false; b.zemin = null; if (b.tut?.g) b.tut = null; b.icS = 0; }
}
function adimIc(b, o, g, D, dt) { // b benim çorabım, o ortağım
  const p = b.p, v = b.v, ol = b.olay; b.sers = Math.max(0, b.sers - dt); b.kon = Math.max(0, b.kon - dt); b.ucus = Math.max(0, b.ucus - dt);
  // üstünde durduğu şeyle taşınma
  if (b.zemin?._o && b.yer) { const c = b.zemin, t = [0, 0, 0]; geri(c._o.q, p[0] - c._o.c[0], p[1] - c._o.c[1], p[2] - c._o.c[2], L); don(c.q || BQ, L[0], L[1], L[2], t); for (let i = 0; i < 3; i++) p[i] = t[i] + c.c[i]; }
  // bölgeler
  let ruz = null, isl = false, kur = false, gev = 1; D.bolgeler(p, z => {
    if (z.type === 'wet') { if (b.w < .5 && b.w + dt * (z.rate || .8) >= .5) ol.push('islandi'); b.w = Math.min(1, b.w + dt * (z.rate || .8)); isl = true; }
    else if (z.type === 'dry') { if (b.w >= .5 && b.w - dt * (z.rate || .8) < .5) ol.push('kurudu'); b.w = Math.max(0, b.w - dt * (z.rate || .8)); kur = true; }
    else if (z.type === 'wind') { if (z.gevsek && b.w < .5) gev = z.gevsek; ruz = ruz || [0, 0, 0]; const k = 1 - .65 * b.w, f = z.force || [0, 0, 0]; for (let i = 0; i < 3; i++) ruz[i] += f[i] * k; }
    else if (z.type === 'bounce' && v[1] < 1 && !b.tut) { v[1] = 14 - 4 * b.w; b.zk = false; b.yer = false; b.zemin = null; ol.push('yay'); }
    else if (z.type === 'hazard' && !b.sers) { b.sers = .8; b.tut = null; const x = p[0] - z.c[0], y = p[2] - z.c[2], d = Math.hypot(x, y) || 1; v[0] = x / d * 7; v[2] = y / d * 7; v[1] = 6; b.yer = false; ol.push('carpti'); }
    else if (z.type === 'kill') b.dus = 1;
  }); b.sudaki = isl; b.ruzgar = !!ruz; b.ilik = kur; if (!isl) b.w = Math.max(0, b.w - dt * S.KENDI_KURU);
  if (p[1] < D.killY) b.dus = 1; if (b.dus) { ol.push('dustu'); return; }

  const dx = o.p[0] - p[0], dy = o.p[1] - p[1], dz = o.p[2] - p[2], d = Math.hypot(dx, dy, dz) || 1e-6, ux = dx / d, uy = dy / d, uz = dz / d; b.mes = d;
  // lastik bir şeyin kenarından dolanıyorsa çekiş o kenara doğrudur
  const ip = b.ip?.var && b.ip.dolasik ? b.ip : null, ld = ip ? Math.max(d, ip.boy) : d, iu = ip ? (b.no ? ip.ucB : ip.ucA) : [ux, uy, uz]; b.gerim = kis((ld - S.RAHAT) / (S.GERME - S.RAHAT), 0, 1);
  const capaO = capali(o), kutle = kar(S.KUTLE, b.w);

  // lastik bir eşyanın üstünden aşmış, iki çorap iki yandan sarkıyor: kimse tutunamaz, hiçbir tuş kurtarmaz. Alttakinin lastiği kısa süre boşalır, yere iner
  const sarkik = c => !c.yer && !c.tut && !c.topla && !c.sers; b.sarkS = sarkik(b) && sarkik(o) && b.ucus <= 0 && ld > S.RAHAT ? (b.sarkS || 0) + dt : Math.max(0, (b.sarkS || 0) - dt);
  if (b.sarkS > .8 && (p[1] < o.p[1] - .05 || Math.abs(p[1] - o.p[1]) <= .05 && !b.no)) { b.ucus = .8; b.sarkS = 0; }

  // lastiği toplama: lastiğin yolu boyunca tutunan ortağa kayar, eşyaların içinden değil kenarından geçer
  if (b.tut?.oto && g.topla && !b.toplaDur && capaO && d > 1.5) b.tut = null; // kendiliğinden tutunan çorap Q'ya basınca bırakır
  if (!g.topla) b.toplaDur = false;
  let cekis = 0; if (g.topla && !b.toplaDur && capaO && !b.tut && !b.sers && (b.topla || d > 1.5)) {
    if (!b.topla) { ol.push('topla'); b.toplaY = { t: 0, en: 1e9, dur: 0, h: 0 }; }
    const T = b.toplaY, kal = ip ? ip.boy : d; T.t += dt; b.topla = 1; if (kal < T.en - .02) { T.en = kal; T.dur = 0; } else T.dur += dt; T.h = Math.min(1, T.h + dt * 5);
    const yk = o.tut.g ? 0 : 1, yakin = yk ? Math.hypot(dx, dz) < .85 && Math.abs(dy) < .45 : d < .6;
    const bosluk = yakin && yk && !T.gec && o.yer && !altiDolu(D, p[0], o.p[1], p[2]) ? yanYer(D, b, o) : null; if (bosluk) T.gec = { a: [...p], k: 0, s: .3, hx: bosluk[0], hz: bosluk[1] }; // vardığı yer boşluksa düşmez, ortağın iç yanına süzülür
    if (yakin && !T.gec) { b.toplaY = null; b.topla = 0; v[0] = v[1] = v[2] = 0; if (o.tut.g) b.tut = { g: o.tut.g, s: o.tut.s, oto: 1 }; ol.push('vardi'); return; }
    if (T.dur > .45 || T.gec) { // sıkıştı: eşyaların çevresinden dolanıp ortağın yanına süzülür
      if (!T.gec) { const y = yk && o.yer && !altiDolu(D, o.p[0] - dx / (Math.hypot(dx, dz) || 1) * .75, o.p[1], o.p[2] - dz / (Math.hypot(dx, dz) || 1) * .75) ? yanYer(D, b, o) : null; T.gec = { a: [...p], k: 0, s: Math.max(.35, d / 9), hx: y ? y[0] : yk ? -dx / (Math.hypot(dx, dz) || 1) * .75 : 0, hz: y ? y[1] : yk ? -dz / (Math.hypot(dx, dz) || 1) * .75 : 0 }; }
      if (!T.gec.yol) { const K = T.gec, h = [o.p[0] + K.hx, o.p[1] + .1, o.p[2] + K.hz], y = suzulYol(D, K.a, h) ?? null, z = y === 0 ? suzulYol(D, K.a, h, 12000) : y;
        if (!z) { b.toplaY = null; b.topla = 0; b.toplaDur = true; v[0] = v[1] = v[2] = 0; ol.push('kapali'); return; } // arada kapalı cam ya da kapı var: içinden geçmez, çekiş durur
        K.yol = z; K.s = Math.max(.35, z.boy / 9); K.son = h; }
      const K = T.gec, e = [...p]; K.k = Math.min(1, K.k + dt / K.s); const k = K.k * K.k * (3 - 2 * K.k), h = [o.p[0] + K.hx, o.p[1] + .1, o.p[2] + K.hz];
      yolda(K.yol, k, p); for (let i = 0; i < 3; i++) p[i] += (h[i] - K.son[i]) * k * k; // ortak kıpırdarsa yolun ucu onu izler
      for (let t = 0; t < 2; t++) for (const y of [.32, .5, .68]) { const c = D.dolu(p[0], p[1] + y, p[2], .12); if (c) { const u = .12 - mesafe(c, p[0], p[1] + y, p[2]); if (u < .8) for (let i = 0; i < 3; i++) p[i] += N[i] * u; } } // yol çizildikten sonra oynayan eşya (tente) yolu kestiyse kenarından geçer
      for (let i = 0; i < 3; i++) v[i] = kis((p[i] - e[i]) / dt, -9, 9); b.yaw = donus(b.yaw, Math.atan2(dx, dz), dt * 12); b.yer = false; b.zemin = null;
      if (K.k >= 1) { b.toplaY = null; b.topla = 0; v[0] = v[1] = v[2] = 0; if (o.tut.g) b.tut = { g: o.tut.g, s: o.tut.s, oto: 1 }; ol.push('vardi'); } return;
    }
    const hizT = (10.5 - 3.5 * b.w) * T.h * kis(kal / 1.6, .45, 1); cekis = 1; let cx = iu[0], cy = iu[1], cz = iu[2]; if (!ip && yk) { const h = Math.hypot(dx, dz) || 1, X = dx - dx / h * .7, Z = dz - dz / h * .7, l = Math.hypot(X, dy + .15, Z) || 1; cx = X / l; cy = (dy + .15) / l; cz = Z / l; }
    if (b.duvar > 0) { cy = Math.max(cy, .95); const y = Math.hypot(cx, cz) || 1; cx = cx / y * .5; cz = cz / y * .5; } // kenara takılınca üstünden aşar
    for (let i = 0; i < 3; i++) v[i] += ((i === 0 ? cx : i === 1 ? cy : cz) * hizT - v[i]) * (1 - Math.exp(-dt * 18)); b.yaw = donus(b.yaw, Math.atan2(dx, dz), dt * 12); b.yer = false; b.ucus = 0;
  } else if (b.toplaY) { b.toplaY = null; b.topla = 0; }
  b.duvar = Math.max(0, (b.duvar || 0) - dt);

  // tutunma
  if (b.tut?.oto) { if (g.tut) b.tut.oto = 0; else if (!b.tut.g && (g.zip || (g.x || g.z) && !g.sapan && !g.topla)) b.tut = null; } // asılıyken yön tuşları sallar, Boşluk atlatır
  else if (b.tut && !g.tut) { b.tut = null; ol.push('birakti'); }
  b.tutBek = Math.max(0, (b.tutBek || 0) - dt);
  if (!b.tut && !cekis && g.tut && !b.sers && b.ucus < 1.45 && !b.tutBek) { const t = D.tutamak(p); if (t && !(b.yer && t.g.p[1] < p[1] + .3 && t.g.kind !== 'rope')) { b.tut = t; b.ucus = 0; ol.push('tuttu'); } else if (b.yer) { b.tut = { g: null }; ol.push('tuttu'); } }

  // uzanma: havada E basılıyken yakındaki tutamağa doğru uzanır, hafifçe ona çekilir
  b.uzan = null; if (g.tut && !b.tut && !b.yer && !cekis && !b.sers && b.ucus < 1.45 && !b.tutBek) { const t = D.tutamak(p, S.UZAN); if (t) { b.uzan = t; const q = tutYer(t.g, 0, 0, 0, t.s), x = q[0] - p[0], y = q[1] - .75 - p[1], z = q[2] - p[2], l = Math.hypot(x, y, z) || 1, a = S.UZAN_CEK * dt / l; v[0] += x * a; v[1] += y * a; v[2] += z * a; } }

  // sapan
  const olur = !cekis && capaO && d < sinir(b, o) && !b.sers && (b.yer || b.tut) && !(b.yer && b.zemin?.sapansiz); b.sapanOlur = olur;
  if (g.sapan && b.sapan && g.zip) { b.sapan = 0; b.sapanIp = true; g.zip = false; ol.push('birakti'); } if (!g.sapan) b.sapanIp = false; // gerilmişken Boşluk vazgeçirir
  if (g.sapan && olur && !b.sapanIp) { if (!b.sapan) ol.push('germe'); b.sapan = Math.min(1, b.sapan + dt / S.SAPAN_SURE); b.yaw = donus(b.yaw, Math.atan2(g.yon[0], g.yon[2]), dt * 14); }
  else if (b.sapan) {
    if (olur && !g.sapan && b.sapan > .12) { const h = sapanHiz(b, o, g.yon, b.sapan); for (let i = 0; i < 3; i++) v[i] = h[i]; p[1] += .05; b.tut = null; b.yer = false; b.zemin = null; b.ucus = 1.6; b.coy = 0; ol.push('firladi');
      if (b.w > .05) { const w = b.w; b.w = Math.max(0, w - S.SIKMA * b.sapan); ol.push('sikildi'); if (w >= .5 && b.w < .5) ol.push('kurudu'); } b.sapan = 0; }
    b.sapan = 0;
  }
  if (b.tut?.g) { // tutamakta sarkaç: tuşlarla sallanır, bırakınca hızı kalır
    const T = b.tut, G = T.g, q = tutYer(G, 0, 0, 0, T.s), n = G.n || [0, 0, 0]; let ax = b.sapan ? 0 : g.x, az = b.sapan ? 0 : g.z;
    if (G.kind === 'rope' && (ax || az)) { const a = G.a, e = G.b, l = uzak(a, e) || 1, tx = (e[0] - a[0]) / l, tz = (e[2] - a[2]) / l, f = ax * tx + az * tz; T.s = kis(T.s + f / l * 2.2 * dt, 0, 1); ax -= tx * f; az -= tz * f; } // ip boyunca kayar, yana sallanır
    const ayni = o.tut?.g === G, yb = ayni ? (b.no ? .36 : -.36) : 0, na = Math.hypot(n[0], n[2]) || 0; if (ayni && G.kind === 'rope') { const l = uzak(G.a, G.b) || 1, f = (T.s - o.tut.s) * l; if (Math.abs(f) < .74) T.s = kis(T.s + (f === 0 ? (b.no ? 1 : -1) : Math.sign(f)) * dt * 1.5 / l, 0, 1); }
    else if (ayni) { q[0] += (na ? n[2] / na : 1) * yb; q[2] += (na ? -n[0] / na : 0) * yb; }
    const m = [q[0] + n[0] * .22, q[1] + Math.max(0, n[1]) * .3, q[2] + n[2] * .22], boy = S.ASILI_BOY, uzk = i => p[i] - m[i];
    if (T.r === undefined) T.r = Math.max(.3, Math.hypot(uzk(0), uzk(1), uzk(2))); T.r += (boy - T.r) * (1 - Math.exp(-dt * 13));
    v[1] -= S.ASILI_G * (1 - .4 * b.w) * dt; const pg = S.ASILI_POMPA * (1 - .45 * b.w); v[0] += ax * pg * dt; v[2] += az * pg * dt; if (ruz) for (let i = 0; i < 3; i++) v[i] += ruz[i] * dt * .35;
    if (ld > S.RAHAT) { const F = Math.min(9, S.YAY * (ld - S.RAHAT) * .25); for (let i = 0; i < 3; i++) v[i] += iu[i] * F * dt; } // gerilen lastik yana çeker
    const son = Math.exp(-dt * (b.sapan ? 5 : ax || az ? .35 : 1.1 + .5 * b.w)); for (let i = 0; i < 3; i++) { v[i] *= son; p[i] += v[i] * dt; }
    const bagla = () => { let x = uzk(0), y = uzk(1), z = uzk(2), l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l; if (y > -.17 && T.r > boy * .8 && T.r < boy * 1.25) { const h = Math.hypot(x, z) || 1, k = .985; x = x / h * k; z = z / h * k; y = -.17; if (v[1] > 0) v[1] = 0; } p[0] = m[0] + x * T.r; p[1] = m[1] + y * T.r; p[2] = m[2] + z * T.r; const f = v[0] * x + v[1] * y + v[2] * z; v[0] -= x * f; v[1] -= y * f; v[2] -= z * f; };
    bagla(); for (let t = 0; t < 2; t++) { let carp = false; for (const c2 of D.yan(p[0], p[2])) { if (c2.oneWay) continue; const X = p[0] - c2.c[0], Y = p[1] + .5 - c2.c[1], Z = p[2] - c2.c[2], rr = c2._r + .8; if (X * X + Y * Y + Z * Z > rr * rr) continue; for (const y of [.3, .65]) { const u = mesafe(c2, p[0], p[1] + y, p[2]); if (u < .27 && u > -.6) { const e = .27 - u; for (let i = 0; i < 3; i++) p[i] += N[i] * e; const f = v[0] * N[0] + v[1] * N[1] + v[2] * N[2]; if (f < 0) for (let i = 0; i < 3; i++) v[i] -= N[i] * f * 1.25; carp = true; } } } if (!carp) break; } // duvara değince seker, içine girmez
    { const x = uzk(0), y = uzk(1), z = uzk(2), l = Math.hypot(x, y, z); if (l > T.r + .35) { const k = (T.r + .35) / l; p[0] = m[0] + x * k; p[1] = m[1] + y * k; p[2] = m[2] + z * k; } }
    const hm = boy3(v); if (hm > 9) for (let i = 0; i < 3; i++) v[i] *= 9 / hm; b.yer = false; b.zemin = null; b.uz = false;
    if (n[0] || n[2]) b.yaw = donus(b.yaw, Math.atan2(-n[0], -n[2]), dt * 10); if (g.zip) { b.tut = null; v[1] = Math.max(0, v[1]) * .5 + kar(S.zip, b.w); ol.push('zipla'); b.ucus = 0; b.zb = 0; b.sers = 0; b.tutBek = .25; g.tut = false; }
    return;
  }

  if (!cekis) {
  // yürüme
  const uzg = -(g.x * iu[0] + g.z * iu[2]), hiz = kar(S.hiz, b.w) * (uzg > 0 && b.yer ? 1 - .92 * uzg * kis((ld - 4.5) / 8, 0, 1) : 1), sabit = b.tut || b.sapan || b.sers, gx = sabit ? 0 : g.x, gz = sabit ? 0 : g.z, kay = b.zemin?.slip || 0;
  let iv = b.yer ? S.ivme * (1 - .85 * kay) : b.ucus > 0 ? 7 : gx || gz ? S.havaIvme : 3; if (b.sers) iv = b.yer ? 10 : 1; if (b.tut) iv = 30 + 90 * b.w;
  if (!(b.ucus > 0 && !gx && !gz)) { let ax = gx * hiz - v[0], az = gz * hiz - v[2]; const a = Math.hypot(ax, az), m = iv * dt; if (b.ucus > 0) { ax = gx * iv; az = gz * iv; v[0] += ax * dt; v[2] += az * dt; } else { if (a > m) { ax *= m / a; az *= m / a; } v[0] += ax; v[2] += az; } }
  if (gx || gz) b.yaw = donus(b.yaw, Math.atan2(gx, gz), dt * 13);
  // zıplama
  b.coy = b.yer ? .1 : Math.max(0, b.coy - dt); b.zb = g.zip ? .13 : Math.max(0, b.zb - dt);
  if (b.zb > 0 && b.coy > 0 && !sabit) { v[1] = kar(S.zip, b.w); b.yer = false; b.zemin = null; b.coy = b.zb = 0; b.zk = true; ol.push('zipla'); }
  if (b.zk && v[1] > 0 && !g.zipBas) { v[1] *= .55; b.zk = false; } if (v[1] <= 0) b.zk = false;
  v[1] -= S.G * dt; if (ruz) for (let i = 0; i < 3; i++) v[i] += ruz[i] * dt;

  // lastik
  if (ld > S.RAHAT && b.ucus <= 0 && !o.topla) {
    const [ex, ey, ez] = iu, tek = (capaO || o.yer && !b.yer ? 1 : .6) * gev, F = S.YAY * (ld - S.RAHAT) * tek / (capaO && !b.yer ? 1 : kutle), goz = v[0] * ex + v[1] * ey + v[2] * ez, son = S.SONUM * goz * (goz < 0 ? 1 : .35);
    let a = Math.min(F, b.yer ? 20 : 48) - son; if (b.tut) a = Math.max(0, a - (18 + 90 * b.w)); else if (b.yer && !gx && !gz) a = Math.max(0, a - 26);
    if (a > 0) { v[0] += ex * a * dt; v[1] += ey * a * dt * (b.yer ? .6 : 1); v[2] += ez * a * dt; }
  }
  const en = sinir(b, o); if (d > en) { const goz = v[0] * ux + v[1] * uy + v[2] * uz; if (goz < 0) { v[0] -= ux * goz; v[1] -= uy * goz; v[2] -= uz * goz; } const f = (d - en) * (capaO ? 1 : .5) * .2; p[0] += ux * f; p[1] += uy * f; p[2] += uz * f; b.ucus = 0; }
  if (b.tut && b.yer && Math.hypot(v[0], v[2]) < .05) v[0] = v[2] = 0;
  const hm = boy3(v); if (hm > 30) { v[0] *= 30 / hm; v[1] *= 30 / hm; v[2] *= 30 / hm; }

  }
  // hareket ve çarpışma
  const yerdeydi = b.yer, dusV = v[1], ns = Math.max(1, Math.ceil(boy3(v) * dt / .14)), h = dt / ns; b.yer = false; let z = null, zy = 0;
  for (let k = 0; k < ns; k++) {
    p[0] += v[0] * h; p[1] += v[1] * h; p[2] += v[2] * h;
    YT[0] = YT[1] = YT[2] = YT[3] = 0;
    for (let it = 0; it < 2; it++) for (const c of D.yan(p[0], p[2])) {
      const X = p[0] - c.c[0], Y = p[1] + .5 - c.c[1], Z = p[2] - c.c[2], rr = c._r + .85; if (X * X + Y * Y + Z * Z > rr * rr) continue;
      if (c.oneWay && (v[1] > .1 || mesafe(c, p[0], p[1] + .12, p[2]) < 0)) continue;
      for (let s = 0; s < 2; s++) {
        const m = mesafe(c, p[0], p[1] + (s ? S.BOY - S.R : S.R), p[2]); if (m >= S.R) continue; const e = S.R - m, nx = N[0], ny = N[1], nz = N[2];
        if (s === 0 && ny > S.EGIM && !c.kaygan) { p[1] += e / ny; if (c.bounce && v[1] < -3) { v[1] = -v[1] * c.bounce; ol.push('yay'); continue; } if (!z || ny > zy) { z = c; zy = ny; b.n = [nx, ny, nz]; } if (v[1] < 0) v[1] = 0; b.yer = v[1] < 2 && !cekis; }
        else { if (c.kaygan && ny > .5 && !cekis) { let x = p[0] - c.c[0], z2 = p[2] - c.c[2]; const l = Math.hypot(x, z2); if (l < .05) { x = b.no ? 1 : -1; z2 = 0; } v[0] += x / (l || 1) * 9 * dt; v[2] += z2 / (l || 1) * 9 * dt; } // üstünde durulmaz, dışarı kayar
          if (cekis && ny < .5) b.duvar = .12; if (s === 0 && ny > .12 && !c.kaygan) { YT[0] += nx; YT[1] += ny; YT[2] += nz; YT[3]++; } p[0] += nx * e; p[1] += ny * e; p[2] += nz * e; const vn = v[0] * nx + v[1] * ny + v[2] * nz; if (vn < 0) { v[0] -= nx * vn; v[1] -= ny * vn; v[2] -= nz * vn; if (b.ucus > 0 && vn < -5) ol.push('carpma'); } }
      }
    }
  }
  // iki dik yüzeyin arasındaki oyuğa oturan çorap da yerdedir: zıplayabilir, fırlatabilir
  if (!b.yer && !cekis && YT[3] > 1 && Math.hypot(v[0], v[1], v[2]) < 1.2 && YT[1] / Math.hypot(YT[0], YT[1], YT[2]) > .85) { b.yer = true; b.n = [0, 1, 0]; z = null; }
  // ortakla bir eşyanın arasında sıkışan çorap kısa süre ortağın içinden geçebilir
  if (b.ic > 0) b.ic -= dt;
  { const sx = p[0] - (b.sx ?? p[0]), sz = p[2] - (b.sz ?? p[2]); b.sx = p[0]; b.sz = p[2]; if (b.yer && !b.tut && (g.x || g.z) && Math.hypot(sx, sz) < .4 * dt && Math.hypot(p[0] - o.p[0], p[2] - o.p[2]) < S.CAP * 2 + .06 && Math.abs(p[1] - o.p[1]) < .85) { b.sik = (b.sik || 0) + dt; if (b.sik > .22) { b.ic = .7; b.sik = 0; } } else b.sik = 0; }
  if (!cekis && !o.topla && b.ucus < 1.25 && !(b.tut && !o.tut) && !(b.ic > 0)) { // iki çorap yan yana durur
    const X = p[0] - o.p[0], Z = p[2] - o.p[2], q = Math.hypot(X, Z), Y = Math.abs(p[1] - o.p[1]), E = S.CAP * 2 - q; if (E > .001 && Y < .85) {
      const a = b.no ? 1 : -1, nx = q > .02 ? X / q : a, nz = q > .02 ? Z / q : 0, k = Math.min(E * (o.tut || o.uz ? 1 : .5), 3.2 * dt), px = p[0] + nx * k, pz = p[2] + nz * k;
      const vn = v[0] * nx + v[2] * nz; if (vn < 0) { const y = Math.sign(-nz * v[0] + nx * v[2]) || a, k2 = b.yer ? -vn * .75 * y : 0; v[0] -= nx * vn + nz * k2; v[2] -= nz * vn - nx * k2; } if (!D.dolu(px, p[1] + S.R + .05, pz, S.R - .02) && (!b.yer || D.dolu(px, p[1] - .1, pz, .12))) { p[0] = px; p[2] = pz; } else { const f = Math.min(E, 3.2 * dt) * a; if (!D.dolu(p[0] - nz * f, p[1] + S.R + .05, p[2] + nx * f, S.R - .02)) { p[0] -= nz * f; p[2] += nx * f; } } }
  }
  if (!b.yer && yerdeydi && v[1] <= 0 && v[1] > -3) { // inişte yere yapışık kal
    for (const c of D.yan(p[0], p[2])) { const X = p[0] - c.c[0], Y = p[1] - c.c[1], Z = p[2] - c.c[2], rr = c._r + .6; if (X * X + Y * Y + Z * Z > rr * rr || c.oneWay || c.kaygan) continue; const m = mesafe(c, p[0], p[1] + S.R - .16, p[2]); if (m < S.R && N[1] > S.EGIM) { p[1] -= .16 - (S.R - m) / N[1]; z = c; b.yer = true; v[1] = 0; b.n = [...N]; break; } }
  }
  if (b.yer) { if (!yerdeydi && dusV < -2) { b.kon = .4; b.konH = -dusV; ol.push('kondu'); } b.zemin = z; b.ucus = 0; } else b.zemin = null;
  if (!b.yer && b.tut && !b.tut.g) b.tut = null;
}
export const donus = (a, h, k) => { const f = Math.atan2(Math.sin(h - a), Math.cos(h - a)); return a + f * Math.min(1, k); };

export function animAdi(b, o) {
  if (b.kazandi) return 'win'; if (b.sers) return 'fall'; if (b.topla) return 'launch'; if (b.sapan) return 'stretch'; if (b.uzan && !b.tut) return 'reach';
  if (b.tut?.g) return 'hang'; if (b.tut) return 'grab'; if (b.ucus > .05) return 'launch';
  if (b.yer) return Math.hypot(b.v[0], b.v[2]) > .35 ? 'move' : b.kon ? 'land' : 'idle';
  return b.v[1] > 0 ? 'jump' : b.mes > S.RAHAT + 1 && o && capali(o) && o.p[1] > b.p[1] + 1.5 ? 'hang' : 'fall';
}
