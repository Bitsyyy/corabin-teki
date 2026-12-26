// Süpürge kovalamacası: HÜPLER 3000 uyanır, çorapların peşine düşer, yakaladığını ağzına alır; ortağı lastikle çekerse kurtulur.
// Harita verisi: m.kovalayan = { yol: [[x,y,z]...], basla: bölge id, cp: kayıt yeri id, son: [x,y,z] }. Yoksa parça hiç kurulmaz.
// Çevrimiçi: süpürgenin yerine kuran karar verir (saniyede 8 ileti), "beni yakaladı" kararını herkes kendi çorabı için verir.
import { S } from './fizik.js'; import { supurgeYap } from './supurge.js'; import { isin, yanas } from './kamera.js';
const kis = (v, a, b) => v < a ? a : v > b ? b : v, boy = (x, y, z) => Math.hypot(x, y, z), aci = a => Math.atan2(Math.sin(a), Math.cos(a));
export const A = {
  HIZ: 4.35, ENAZ: 2.5, ENCOK: 6.3, DEPAR: 9.4, ARA: 9.2, YAY: .55, OLCEK: .86, // gövde hızı ve lastik gibi uyan aralık
  UYAN: 2.3, UYAN2: 1.3, // ilk uyanış ve yeniden deneme
  DOLAN: 1.7, NEFES: .85, HAMLE: .5, DINLEN: .9, MENZIL: 7.5, // saldırı düzeni: dolaş, derin nefes (uyarı), hamle, soluklan
  EMIS: 6.2, SURUK: 2.5, HAVA: 15, YAKALA: 1.12, // emişin uzandığı yer, yerde sürükleme hızı, havada ivme, kapma uzaklığı
  AGIZDA: 3.3, ISLAK_EK: 1.3, CIRPIN: .14, CIRPIN_EN: 1.1, // ağızda kalma süresi; ıslak çorap boğazdan zor geçer, zıplama tuşu süre kazandırır
  SERSEM: 2.6, YUT: 1.25, SON: 3.4,
};
const YAZI = {
  tr: { uyan: 'Eyvah… HÜPLER uyanıyor!', kac: 'KAÇIN! Kaparsa ortağı lastikle çeksin.', cek: 'Ortağını yakaladı, ÇEK!', ben: 'Seni yakaladı! Zıpla tuşuyla ÇIRPIN!', iki: 'Yakaladı! Öteki çorap ÇEKSİN!', bar: 'ÇEK!', bar2: 'ÇIRPIN!' },
  en: { uyan: 'Uh-oh… HÜPLER is waking up!', kac: 'RUN! If it grabs one, the other pulls.', cek: 'It got your partner, PULL!', ben: 'It got you! Mash jump to WRIGGLE!', iki: 'Got one! The other sock must PULL!', bar: 'PULL!', bar2: 'WRIGGLE!' },
  de: { uyan: 'Oh nein… HÜPLER wacht auf!', kac: 'LAUFT! Schnappt er einen, zieht der andere.', cek: 'Er hat deinen Partner, ZIEH!', ben: 'Er hat dich! Mit der Sprungtaste ZAPPELN!', iki: 'Geschnappt! Die andere Socke muss ZIEHEN!', bar: 'ZIEH!', bar2: 'ZAPPEL!' },
};
const yazi = a => { let l = 'tr'; try { l = JSON.parse(localStorage.getItem('ct-dil')) || 'tr'; } catch { /* dil kaydı yok */ } return (YAZI[l] || YAZI.tr)[a]; };
const FAZ = ['uyku', 'uyan', 'kos', 'yut', 'son', 'bitti'];

export function yolKur(P) { // köşeleri yumuşatılmış, eşit aralıklı yol
  const l = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < 24; k++) { const t = k / 24, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); l.push([f(0), f(1), f(2)]); } } l.push([...P.at(-1)]);
  const u = [0]; for (let i = 1; i < l.length; i++) u.push(u[i - 1] + boy(l[i][0] - l[i - 1][0], 0, l[i][2] - l[i - 1][2])); const N = Math.ceil(u.at(-1) / .5), n = []; let j = 1; for (let i = 0; i <= N; i++) { const h = u.at(-1) * i / N; while (j < u.length - 1 && u[j] < h) j++; const f = kis((h - u[j - 1]) / Math.max(1e-6, u[j] - u[j - 1]), 0, 1); n.push([0, 1, 2].map(e => l[j - 1][e] + (l[j][e] - l[j - 1][e]) * f)); }
  const boyu = u.at(-1), ad = boyu / N;
  return { n, boy: boyu, yer(s) { const h = kis(s / ad, 0, N - 1e-6), i = Math.floor(h), f = h - i; return [0, 1, 2].map(e => n[i][e] + (n[i + 1][e] - n[i][e]) * f); }, // en yakın nokta: [yol boyunca uzaklık, yoldan sapma]
    yakin(p) { let e = 1e9, b = 0; for (let i = 0; i < n.length; i++) { const d = (n[i][0] - p[0]) ** 2 + (n[i][2] - p[2]) ** 2; if (d < e) { e = d; b = i; } } return [b * ad, Math.sqrt(e)]; } };
}

export function kovalamaYap(K) {
  const V = K.m.kovalayan; if (!V?.yol?.length) return null;
  const { THREE, c, D, ses, ui } = K, yol = yolKur(V.yol), bolge = (K.m.zones || []).find(z => z.id === V.basla), cpNo = (K.m.checkpoints || []).findIndex(k => k.id === V.cp), model = supurgeYap({ THREE, eklenti: K.eklenti, kalite: K.ayar?.()?.quality }); K.sahne.add(model.group);
  const dongu = { motor: ses.loop('vacuum', { volume: 0 }) }; dongu.motor?.set?.({ volume: 0 });
  const kuran = () => K.kuran(), yerel = i => !c[i].uz, ne = m => ui.toast?.(m), don2 = (a, h, k) => a + kis(aci(h - a), -k, k);
  const s = { faz: 'uyku', ft: 0, s: 0, hiz: 0, a: 0, hed: 0, sersem: 0, p: yol.yer(0), yaw: 0, uc: [0, 0, 0], yon: [0, 0, 1], emis: 0, ofke: .3, n: 0, olum: 0, takili: -1, tt: 0, tek: 0, kur: 0, uyar: false, atla: null, dag: 0 };
  const O = { takili: -1, yakinlik: 0, yer: s.uc, durum: s, model, yol, gizle(v) { model.group.visible = !v; } }, U = [0, 0, 0], M = [0, 0, 0]; let yollaT = 0, kurT = 0, tk = -1, sesT = 0, yutu = false, sallan = 0, kilitli = null, girdi = [null, null], zipK = false;
  const ileri = () => [Math.sin(s.yaw), 0, Math.cos(s.yaw)], agz = () => { for (let i = 0; i < 3; i++) M[i] = s.uc[i] + s.yon[i] * .95; return M; }, port = () => { const f = ileri(); return [s.p[0] + f[0] * 2.6, s.p[1] + 1.8, s.p[2] + f[2] * 2.6]; };
  const orta = b => [b.p[0], b.p[1] + .5, b.p[2]];
  function basa() { s.faz = 'uyku'; s.ft = 0; s.s = 0; s.hiz = 0; s.a = 0; s.sersem = 0; s.emis = 0; s.ofke = .2; s.takili = O.takili = -1; s.kur = 0; s.atla = null; s.dag = 0; yutu = false; iner = cikti = false; asili = ustte = 0; s.p = yol.yer(0); const q = yol.yer(2); s.yaw = Math.atan2(q[0] - s.p[0], q[2] - s.p[2]); const f = ileri(); s.uc.splice(0, 3, s.p[0] + f[0] * 4.6 + f[2] * 2.2, s.p[1] + .55, s.p[2] + f[2] * 4.6 - f[0] * 2.2); s.yon = f; iz.length = 0; model.isinla(); yolla(true); }
  const faz = (f, sessiz) => { if (s.faz === f) return; s.faz = f; s.ft = 0; fazOlay(f); if (!sessiz) yolla(true); };
  function fazOlay(f) {
    if (f === 'uyan') { ses.play('robot_bip', { pos: s.p, rate: .6 }); if (!s.olum) ne(yazi('uyan')); }
    else if (f === 'kos') { ses.play('vacuum_suck', { pos: s.uc, volume: 1.2, rate: .8 }); ses.play('sock_scared', { pos: c[0].p }); if (s.olum < 2) ne(yazi('kac')); sars(.5); }
    else if (f === 'son') { ses.play('vacuum_suck', { pos: s.uc, rate: 1.3 }); }
    else if (f === 'bitti') { ses.play('sock_happy', { pos: c[0].p }); }
  }
  const sars = v => { if (K.ayar?.()?.shake !== false) for (const q of K.kam?.() || []) q.sar = Math.max(q.sar || 0, v); };
  // ---------- iletiler
  const y2 = v => Math.round(v * 100) / 100, yolla = hemen => { if (!kuran()) return; if (!hemen && yollaT > 0) return; yollaT = .125; K.yolla({ d: [FAZ.indexOf(s.faz), y2(s.ft), y2(s.s), y2(s.hiz), y2(s.a), s.hed, y2(s.sersem), s.n, s.p.map(y2), y2(s.yaw)] }); };
  function al(o) {
    if (!o || typeof o !== 'object') return; const i = c[0].uz ? 0 : 1; // ortağın çorabı
    if (Array.isArray(o.d) && !kuran()) { const [f, ft, ss, hiz, a, hed, sr, n, p, yaw] = o.d; if (n !== s.n || !FAZ[f] || !Array.isArray(p)) return; if (FAZ[f] !== s.faz && !(s.faz === 'yut' && FAZ[f] === 'kos')) { faz(FAZ[f], true); s.ft = ft; } const e = K.rtt?.() || .05; s.hiz = hiz; s.hed = hed === 1 ? 1 : 0; s.a = Math.abs(a - s.a) > .25 ? a : s.a + (a - s.a) * .3; s.sersem = sr; if (s.atla) return; const fark = ss + hiz * e - s.s; s.s += Math.abs(fark) > 3 ? fark : fark * .25; for (let k = 0; k < 3; k++) { const x = p[k] - s.p[k]; s.p[k] += Math.abs(x) > 4 ? x : x * .25; } s.yaw += aci(yaw - s.yaw) * .3; }
    if (Number.isFinite(o.h) && !kuran() && s.faz === 'kos') sicra(o.h);
    if (o.y === 1) tak(i, true, +o.t || A.AGIZDA); if (o.b === 1 && s.takili === i) kurtul(i, true); if (o.g === 1) { if (s.takili !== i) tak(i, true, 0); yut(true); }
    if (o.k !== undefined && s.takili >= 0) s.kur = kis(+o.k || 0, 0, 1); if (o.c === 1 && s.takili >= 0 && yerel(s.takili) && s.faz !== 'yut') kurtul(s.takili);
  }
  // ---------- yakalama, kurtarma, yutma
  function tak(i, uzaktan, sure) {
    if (s.takili >= 0 || s.faz !== 'kos' && !uzaktan) return; const b = c[i]; s.takili = O.takili = i; s.tek = 0; s.kur = 0; s.sersem = 0; s.tt = sure ?? A.AGIZDA + A.ISLAK_EK * b.w; if (!uzaktan) { b.tut = null; b.sapan = 0; b.topla = 0; b.toplaY = null; b.ucus = 0; b.uzan = null; b.v = [0, 0, 0]; b.yer = false; b.zemin = null; K.yolla({ y: 1, t: s.tt }); }
    ses.play('vacuum_caught', { pos: s.uc }); ses.play('sock_scared', { pos: s.uc, volume: 1 }); sars(.45); ne(yazi(K.mod() === 'local' ? 'iki' : K.mod() === 'online' && yerel(i) ? 'ben' : 'cek'));
  }
  function kurtul(i, uzaktan) {
    if (s.takili !== i) return; const b = c[i], o = c[1 - i]; s.takili = O.takili = -1; s.kur = 0; s.sersem = A.SERSEM; s.a = 0; model.oksur(14); ses.play('peg', { pos: s.uc, volume: 1.4 }); ses.play('twang', { pos: s.uc }); ses.play('sock_happy', { pos: s.uc }); sars(.35);
    if (!uzaktan) { const x = o.p[0] - b.p[0], z = o.p[2] - b.p[2], l = Math.hypot(x, z) || 1, h = kis(l * 1.5, 7, 11); b.v = [x / l * h, 7.5, z / l * h]; b.ucus = .5; b.sers = 0; b.yer = false; K.yolla({ b: 1 }); } if (kuran()) yolla(true);
  }
  function yut(uzaktan) { if (s.takili < 0 || yutu) return; yutu = true; s.faz = 'yut'; s.ft = 0; ses.play('vacuum_suck', { pos: s.uc, volume: 1.3, rate: 1.2 }); const r = renk(s.takili); sonraki.push([.32, () => { model.yut(r); ses.play('vacuum_caught', { pos: s.uc, rate: .7 }); }]); if (!uzaktan) { K.yolla({ g: 1 }); if (kuran()) yolla(true); } }
  const sonraki = [], renk = i => { const r = ui.selection?.[i]?.renk; return typeof r === 'string' && r[0] === '#' ? r : ['#e07a5f', '#3d7f8c'][i]; };

  // ---------- süpürgenin beyni (kuran karar verir, öteki aynı adımı tahmin olarak yürütür)
  const kutuda = (z, p) => Math.abs(p[0] - z.c[0]) <= z.h[0] + .2 && Math.abs(p[1] + .5 - z.c[1]) <= z.h[1] + .5 && Math.abs(p[2] - z.c[2]) <= z.h[2] + .2;
  // iki çorap da kestirmeden kaçınca süpürge odanın ortasındaki engelin üstünden zıplar, yolun onlara yakın yerine iner
  function sicra(b) { const q = yol.yer(b); s.atla = { t: 0, a: [...s.p], b: q, sure: kis(.7 + boy(q[0] - s.p[0], 0, q[2] - s.p[2]) * .035, .9, 2) }; s.s = b; s.hiz = 0; s.a = 0; s.dag = 0; ses.play('vacuum_suck', { pos: s.uc, rate: .6, volume: 1.2 }); ses.play('twang', { pos: s.p, rate: .5, volume: 1.3 }); if (kuran()) K.yolla({ h: b }); }
  function ucus(dt) { const h = s.atla, k = kis((h.t += dt) / h.sure, 0, 1); for (let i = 0; i < 3; i++) s.p[i] = h.a[i] + (h.b[i] - h.a[i]) * k; s.p[1] += 5.4 * 4 * k * (1 - k); s.yaw = don2(s.yaw, Math.atan2(h.b[0] - h.a[0], h.b[2] - h.a[2]), 6 * dt); s.hiz = 0; if (k >= 1) { s.atla = null; s.p = [...h.b]; s.sersem = Math.max(s.sersem, .5); ses.play('land_hard', { pos: s.p, volume: 1.3 }); sars(.6); model.puf([s.p[0], .3, s.p[2]], 16); yolla(true); } }
  function govde(dt) {
    let hv = 0, hy = s.yaw; if (s.atla) return ucus(dt);
    if (s.faz === 'kos') {
      const ilk = c.map(b => yol.yakin(b.p)), yerde = c.map(b => b.p[1] < s.p[1] + 6), say = [0, 1].filter(i => i !== s.takili); // geride kalan ve yakın olan hedeftir
      if (kuran()) { const u = i => ilk[i][0] + (yerde[i] ? 0 : 6); let h = s.hed; const d = i => boy(c[i].p[0] - s.p[0], (c[i].p[1] - s.p[1]) * .5, c[i].p[2] - s.p[2]); if (d(1 - h) + 1.2 < d(h) || u(1 - h) + 4 < u(h) && d(1 - h) < 12) h = 1 - h; s.hed = h; }
      const kac = Math.min(...say.map(i => ilk[i][0])), son = s.s >= yol.boy - .3, dagil = say.every(i => ilk[i][1] > 7.5 && c[i].p[1] < 7);
      if (s.takili < 0 && s.sersem <= 0) {
        const ara = kac - s.s, az = 1 - Math.min(.24, s.olum * .06), nefes = s.a > A.DOLAN && s.a < A.DOLAN + A.NEFES + A.HAMLE ? .72 : 1; hv = kis(A.HIZ + (ara - A.ARA) * A.YAY, A.ENAZ, ara > 14.5 ? A.DEPAR : A.ENCOK) * az * nefes;
        s.dag = dagil && Math.abs(ara) > 16 ? s.dag + dt : 0; if (kuran() && s.dag > .7) return sicra(kis(kac - 9, 0, yol.boy));
        if (ara < -3) hv = -2.6; else if (ara < 3.5) hv = .6; if (son && hv > 0) hv = 0;
      }
      s.hiz += (hv - s.hiz) * Math.min(1, dt * 3.5); s.s = kis(s.s + s.hiz * dt, 0, yol.boy);
      if (kuran()) { const ulas = i => boy(c[i].p[0] - s.p[0], 0, c[i].p[2] - s.p[2]) > 11.5 && c[i].p[1] > s.p[1] + 4 || c[i].p[1] > s.p[1] + 5.3; if (s.takili < 0 && s.s > yol.boy * .6 && say.every(ulas)) { faz('son'); } }
      const q = yol.yer(s.s + 1.6), r = yol.yer(s.s - 1.2); hy = Math.atan2(q[0] - r[0], q[2] - r[2]);
    } else s.hiz += -s.hiz * Math.min(1, dt * 5);
    s.p = yol.yer(s.s); s.yaw = don2(s.yaw, hy, 2.6 * dt);
  }
  function baslik(dt) { // hortumun ucundaki başlık: dolaş, derin nefes, hamle
    const f = ileri(), P = port(), b = c[s.hed], t = orta(b), dx = t[0] - P[0], dy = t[1] - P[1], dz = t[2] - P[2], d = boy(dx, dy, dz) || 1, u = boy(t[0] - s.uc[0], t[1] - s.uc[1], t[2] - s.uc[2]); let h = [P[0] + f[0] * 3.3, s.p[1] + .7, P[2] + f[2] * 3.3], bak = t, v = 7, em = .15, of = .45; const T = D.t;
    if (s.faz === 'uyku') { h = null; em = 0; of = 0; }
    else if (s.faz === 'uyan') { const k = kis(s.ft / (s.olum ? A.UYAN2 : A.UYAN), 0, 1); h = [P[0] + f[0] * (2.6 + k), s.p[1] + .7 + Math.sin(k * Math.PI * .75) * 3.4, P[2] + f[2] * (2.6 + k)]; v = 5; em = k > .55 ? 1 : 0; of = k; }
    else if (s.atla) { h = [P[0] + f[0] * 3.2, s.p[1] + 3.4, P[2] + f[2] * 3.2]; em = .1; of = 1; v = 14; }
    else if (s.faz === 'kos' && s.takili >= 0) { const w = Math.sin(T * 13) * .5; h = [P[0] + f[0] * 3.4 + f[2] * w, s.p[1] + 2.4 + Math.sin(T * 17) * .35, P[2] + f[2] * 3.4 - f[0] * w]; const o = c[1 - s.takili]; bak = orta(o); em = .85; of = 1; v = 6; }
    else if (s.faz === 'kos' && s.sersem > 0) { h = [P[0] + f[0] * 2.6, s.p[1] + 1.2 + Math.abs(Math.sin(T * 9)) * .5, P[2] + f[2] * 2.6]; bak = [h[0] + f[0] * 3 + Math.sin(T * 7) * 3, .6, h[2] + f[2] * 3 + Math.cos(T * 7) * 2]; em = 0; of = .1; v = 4; }
    else if (s.faz === 'kos') {
      const uz = 8.4, yk = Math.max(s.p[1] + .7, Math.min(t[1], s.p[1] + 9)), on = P[0] * 0 + (dx * f[0] + dz * f[2]) > -1.5; if (on && d < uz + 5) { const g = Math.min(uz, Math.max(1.6, d - 2.5)), sal = Math.sin(T * 3.1) * .8; h = [P[0] + dx / d * g + f[2] * sal, Math.max(s.p[1] + .7, (t[1] > 3 ? yk : .9) + Math.sin(T * 2.2) * .25), P[2] + dz / d * g - f[0] * sal]; }
      const hazir = u < A.MENZIL && d < uz + 2; if (s.a < A.DOLAN + A.NEFES) kilitli = null; if (s.a < A.DOLAN) { s.a += dt * (hazir ? 1 : .15); if (s.a >= A.DOLAN && !hazir) s.a = A.DOLAN - .1; em = .28; } else { s.a += dt; const k = s.a - A.DOLAN; if (k < A.NEFES) { const g = Math.min(uz, Math.max(1.2, d - 4.4)); h = [P[0] + dx / d * g, Math.max(s.p[1] + 1.5, yk + .9), P[2] + dz / d * g]; em = .35 + .65 * k / A.NEFES; of = 1; } else if (k < A.NEFES + A.HAMLE) { if (!kilitli) kilitli = [...t]; const X = kilitli[0] - P[0], Y = kilitli[1] - P[1], Z = kilitli[2] - P[2], q = boy(X, Y, Z) || 1, g = Math.min(uz + 1, q - 1.2); /* koşanı ıskalar, duranı kapar */ h = [P[0] + X / q * g, Math.max(s.p[1] + .7, P[1] + Y / q * g), P[2] + Z / q * g]; em = 1; of = 1; v = 5; } else { em = .12; of = .5; v = 4; if (k > A.NEFES + A.HAMLE + A.DINLEN) s.a = 0; } }
    }
    else if (s.faz === 'son') { const k = s.ft / A.SON, S0 = V.son || t; if (k < .4) { const x = S0[0] - P[0], y = S0[1] - P[1], z = S0[2] - P[2], l = boy(x, y, z) || 1, g = Math.min(9.5, l); h = [P[0] + x / l * g, P[1] + y / l * g, P[2] + z / l * g]; bak = S0; em = 1; of = 1; v = 11; } else { h = [P[0] + f[0] * 3 + Math.sin(T * 19) * .5, s.p[1] + 2.6 - 1.6 * (k - .4) + Math.sin(T * 23) * .3, P[2] + f[2] * 3]; em = .9 * (1 - k); of = .3; } }
    else if (s.faz === 'yut') { const k = kis(s.ft / A.YUT, 0, 1); h = [P[0] + f[0] * 2.8, s.p[1] + 2.4 + Math.sin(k * Math.PI) * 2.2, P[2] + f[2] * 2.8]; bak = [h[0] + f[0] * 3, h[1] + 5 * Math.sin(k * Math.PI), h[2] + f[2] * 3]; em = k < .5 ? 1 : .2; of = .6; }
    else { h = [P[0] + f[0] * 2.6, s.p[1] + .75, P[2] + f[2] * 2.6]; bak = [h[0] + f[0] * 4, 0, h[2] + f[2] * 4]; em = 0; of = 0; v = 2.5; }
    s.emis += (em - s.emis) * Math.min(1, dt * 9); s.ofke += (of - s.ofke) * Math.min(1, dt * 6); if (!h) return;
    for (let i = 0; i < 3; i++) U[i] = h[i] - s.uc[i]; const l = boy(...U), ad = Math.min(l, Math.max(0, v + Math.max(0, s.hiz)) * dt * kis(l / .8, .15, 1)); if (l > 1e-4) for (let i = 0; i < 3; i++) s.uc[i] += U[i] / l * ad;
    const x = bak[0] - s.uc[0], y = bak[1] - s.uc[1], z = bak[2] - s.uc[2], r = boy(x, y, z) || 1, k = Math.min(1, dt * 9); s.yon[0] += (x / r - s.yon[0]) * k; s.yon[1] += (Math.max(y / r, s.uc[1] < s.p[1] + 1.4 ? -.2 : -.8) - s.yon[1]) * k; s.yon[2] += (z / r - s.yon[2]) * k; const n = boy(...s.yon) || 1; for (let i = 0; i < 3; i++) s.yon[i] /= n;
  }

  // ---------- tek kişilikte bekleyen çorap kendi koşar
  const bekler = () => s.faz === 'uyku' ? iner : s.faz === 'bitti' ? !cikti && K.cp() <= cpNo + 1 : true, kisaBakis = () => s.faz === 'uyan' && !s.olum && s.ft < 1.75;
  // ütü masasından atlayan çorap lastikte asılı kalırsa bekleyen de bırakıp arkasından iner
  function inis(dt) { const a = K.aktif(), o = c[a], b = c[1 - a]; if (K.mod() !== 'solo' || s.faz !== 'uyku' || K.cp() < cpNo || !bolge) { iner = false; asili = 0; return; } const ust = Math.abs(o.p[0] - bolge.c[0]) < bolge.h[0] && Math.abs(o.p[2] - bolge.c[2]) < bolge.h[2]; asili = ust && !o.yer && !o.tut && !o.topla && b.yer && o.p[1] < b.p[1] - 2.5 && o.p[1] < 8 && Math.abs(o.v[1]) < 4 ? asili + dt : 0; if (asili > .3) iner = true; }
  const iz = []; let iner = false, asili = 0, cikti = false, ustte = 0, asi = 0, asT = 0, asP = [0, 0, 0], sicBek = 0, takT = 0, takP = [0, 0, 0], izT = 0;
  function firlat(b, o, enAz) { const X = o.p[0] - b.p[0], Y = o.p[1] - b.p[1] + .4, Z = o.p[2] - b.p[2], t = kis(.45 + Math.max(0, Y) * .07 + Math.hypot(X, Z) * .045, enAz, 1.2); b.v = [X / t, Y / t + S.G * t / 2, Z / t]; b.p[1] += .05; b.tut = null; b.yer = false; b.zemin = null; b.ucus = t * .8; b.olay.push('firladi'); takT = 0; sicBek = .7; iz.length = 0; }
  function yardim(i, g) {
    const b = c[i], o = c[1 - i], h = girdi[1 - i] || {}; if (o.yer && (!iz.length || boy(o.p[0] - iz.at(-1)[0], o.p[1] - iz.at(-1)[1], o.p[2] - iz.at(-1)[2]) > .7)) { iz.push([...o.p]); if (iz.length > 90) iz.shift(); }
    Object.assign(g, { x: 0, z: 0, zip: false, zipBas: true, tut: false, sapan: false, topla: false });
    if (s.faz === 'bitti') { ustte = c.every(q => q.p[1] > s.p[1] + 8 && (q.yer || q.tut)) ? ustte + S.ADIM : 0; if (ustte > .8) { cikti = true; g.tut = true; return; } } // ikisi de çamaşırlığa yerleşti: iş bitti
    if (s.takili === 1 - i) { Object.assign(g, { x: h.x || 0, z: h.z || 0, zip: h.zip, tut: !!h.tut, topla: !!h.topla }); return; } // yakalanan bizsek tuşlar ortağa geçer
    if (h.sapan || o.sapan || o.ucus > .2 && !o.yer) { g.tut = true; return; } if (b.tut?.g && o.tut?.g === b.tut.g) { g.tut = true; if (h.x || h.z) g.tut = true; }
    const m = boy(o.p[0] - b.p[0], o.p[1] - b.p[1], o.p[2] - b.p[2]);
    asT -= S.ADIM; if (asT <= 0) { asT = .25; const y = boy(b.p[0] - asP[0], b.p[1] - asP[1], b.p[2] - asP[2]); asP = [...b.p]; asi = !b.yer && !b.tut?.g && y < .5 ? asi + .25 : 0; }
    if (b.topla && o.tut) { g.topla = true; return; } // başladığı toplanmayı bitirir: sıkışırsa eşyanın çevresinden dolanır
    if (asi > .7 && !o.tut && o.yer && m < 6 && sicBek <= 0) { firlat(b, o, .85); asi = 0; return; } sicBek -= S.ADIM; // kenara asılı kaldı: lastik onu kenarın üstünden aşırır
    if (b.yer && b.p[1] > o.p[1] + 1.5 && (s.faz === 'bitti' || s.faz === 'son' || !o.yer && !o.tut && m > S.RAHAT)) { g.tut = true; iz.length = 0; return; } // oyuncu aşağı düştü: üstte kalan tutunur, oyuncu Q ile yanına çıkar
    if (o.tut && m > 1.6 && (o.p[1] > b.p[1] + 1 || m > 4 || asi > .4)) { g.topla = true; iz.length = 0; return; } if (b.topla) return;
    while (iz.length && Math.hypot(iz[0][0] - b.p[0], iz[0][2] - b.p[2]) < .6 && Math.abs(iz[0][1] - b.p[1]) < 1.3) iz.shift(); if (iz.length > 1) { let e = 1e9, n = 0; iz.forEach((q, k) => { const d = Math.hypot(q[0] - b.p[0], q[2] - b.p[2]) + Math.abs(q[1] - b.p[1]) * 2; if (d < e) { e = d; n = k; } }); if (e < 1.2) iz.splice(0, n); }
    const hv = Math.hypot(o.v[0], o.v[2]), duz = b.yer && o.yer && m < 4 && Math.abs(o.p[1] - b.p[1]) < .5; let yan = null; if (duz && hv > 2) { const X = o.v[0] / hv, Z = o.v[2] / hv, e = (b.p[0] - o.p[0]) * Z - (b.p[2] - o.p[2]) * X >= 0 ? 1 : -1; yan = [o.p[0] + X * 1.5 + Z * e, o.p[1], o.p[2] + Z * 1.5 - X * e]; if (D.dolu(yan[0], yan[1] + .5, yan[2], .35)) yan = null; else iz.length = 0; }
    if (!yan && m < 1.5 && Math.abs(o.p[1] - b.p[1]) < .6) { takT = 0; return; } const q = yan || iz[0] || o.p, x = q[0] - b.p[0], z = q[2] - b.p[2], l = Math.hypot(x, z) || 1; g.x = x / l; g.z = z / l; if (b.yer && (yan ? l > .5 : m > 2)) { const e = Math.min(1.7, yan ? l : m - 1.6) * S.ADIM; b.p[0] += g.x * e; b.p[2] += g.z * e; } // geride kalan, lastiğin çekişiyle biraz hızlanır
    izT -= S.ADIM; if (izT <= 0) { izT = .25; const y = boy(b.p[0] - takP[0], b.p[1] - takP[1], b.p[2] - takP[2]); takP = [...b.p]; takT = y < .5 ? takT + .25 : 0; } if (b.yer && (q[1] > b.p[1] + .3 && l < 1.9 || takT >= .25 || l > 1.7 && !iz[1])) g.zip = takT >= .25 || q[1] > b.p[1] + .3;
    if ((takT > .9 || m > 10.5 || sicBek <= 0 && o.p[1] > b.p[1] + 1 && m > 2.4) && o.yer && b.yer && !b.sers) { // takıldı: lastik onu ortağının yanına atar
      firlat(b, o, .5); }
  }

  // ---------- kurtarma göstergesi: sarı dolarsa kurtulur, kırmızı çizgi biterse yutulur
  const kap = document.createElement('div'), _v = new THREE.Vector3(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _u = new THREE.Vector3(), _yk = new THREE.Vector3(0, 1, 0), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _o = new THREE.Vector3(), _d = new THREE.Vector3();
  kap.style.cssText = 'position:fixed;left:50%;top:34%;transform:translateX(-50%);z-index:9;pointer-events:none;text-align:center;display:none;color:#fff1dc;font:800 clamp(20px,2.6vw,46px)/1 "CT Dar",sans-serif;text-shadow:0 .08em .2em #031218cc'; kap.innerHTML = '<div></div><div style="margin:.3em auto 0;width:8em;height:.55em;border-radius:1em;background:#062229d9;border:.09em solid #fff1dc;overflow:hidden"><i style="display:block;height:100%;width:0;background:#ffc233"></i></div><div style="margin:.16em auto 0;width:8em;height:.16em;border-radius:1em;background:#0622298c;overflow:hidden"><i style="display:block;height:100%;width:100%;background:#e23f28"></i></div>'; document.body.append(kap); const [kY, kB, kZ] = [kap.firstChild, ...kap.querySelectorAll('i')];
  function cubuk() { const v = s.takili >= 0 && s.faz !== 'yut'; if (v !== !!kap._v) { kap._v = v; kap.style.display = v ? '' : 'none'; } if (!v) return; const m = yazi(K.mod() === 'online' && yerel(s.takili) ? 'bar2' : 'bar'); if (kY.textContent !== m) kY.textContent = m; kY.style.transform = `scale(${1 + .09 * Math.sin(D.t * 14)})`; kB.style.width = s.kur * 100 + '%'; kZ.style.width = kis(s.tt / A.AGIZDA, 0, 1) * 100 + '%'; }

  if (K.dene) globalThis.__kov = O; basa();
  return Object.assign(O, {
    once(i, g, dt) {
      girdi[i] = { ...g }; const b = c[i], m = agz();
      if (s.takili === i) { // ağızda: yeri başlığa bağlı
        if (g.zip && s.tek < A.CIRPIN_EN && s.faz !== 'yut') { s.tek += A.CIRPIN; s.tt += A.CIRPIN; sallan = .25; ses.play('sock_effort', { pos: m }); }
        const ic = s.faz === 'yut' ? kis(s.ft / .35, 0, 1) * 1.3 : 0; b.p = [m[0] - s.yon[0] * ic, m[1] - .45 - s.yon[1] * ic, m[2] - s.yon[2] * ic]; b.v = [0, 0, 0]; b.yaw = Math.atan2(s.yon[0], s.yon[2]); b.yer = false; b.zemin = null; b.tut = null; b.sers = 0; b.ucus = 0; const o = c[1 - i]; b.mes = boy(o.p[0] - b.p[0], o.p[1] - b.p[1], o.p[2] - b.p[2]); b.gerim = kis((b.mes - S.RAHAT) / (S.GERME - S.RAHAT), 0, 1);
        if (s.faz !== 'yut') { s.tt -= dt; if (s.tt <= 0) yut(); } else if (s.ft > A.YUT) { K.don(); return true; }
        return true;
      }
      if (kisaBakis()) Object.assign(g, { x: 0, z: 0, zip: false, zipBas: false, tut: false, sapan: false, topla: false }); // çoraplar donakalır, Tab ve menü çalışır
      else if (K.mod() === 'solo' && i !== K.aktif() && bekler()) yardim(i, g);
      if (s.takili >= 0 && s.faz !== 'yut') { // ortağını çek
        const ger = b.gerim || 0, k = g.topla ? .5 + .7 * ger : ger > .3 && (b.tut || g.x || g.z) ? .32 * ger : -.12; s.kur = kis(s.kur + k * dt, 0, 1); if ((kurT -= dt) <= 0) { kurT = .15; if (s.kur > 0) K.yolla({ k: y2(s.kur) }); }
        if (g.topla && Math.random() < dt * 5) ses.play('sock_effort', { pos: b.p, volume: .6 }); if (s.kur >= 1) { if (yerel(s.takili)) kurtul(s.takili); else { K.yolla({ c: 1 }); s.kur = .9; } }
      }
      if (s.faz === 'kos' && s.takili < 0 && s.sersem <= 0) {
        const t = orta(b), x = m[0] - t[0], y = m[1] - t[1], z = m[2] - t[2], d = boy(x, y, z) || 1, on = -(x * s.yon[0] + y * s.yon[1] + z * s.yon[2]) / d, hafif = 1 - .65 * b.w;
        { const gx = b.p[0] - s.p[0], gz = b.p[2] - s.p[2], f = ileri(), bo = gx * f[0] + gz * f[2], en = gx * f[2] - gz * f[0], ezdi = Math.abs(bo) < 3.1 && Math.abs(en) < 2.2 && b.p[1] < s.p[1] + 3.6; if (d < A.YAKALA * (s.emis > .5 ? 1.15 : .8) || ezdi) { tak(i); return s.takili === i; } }
        if (d < A.EMIS && on > .25 && !b.topla) { const k = s.emis * (1 - d / A.EMIS) * hafif * (on < .5 ? (on - .25) * 4 : 1); if (b.yer) { const q = A.SURUK * k * (b.tut ? .35 : 1) * dt; b.p[0] += x / d * q; b.p[2] += z / d * q; } else { const q = A.HAVA * k * dt; b.v[0] += x / d * q; b.v[1] += y / d * q * .6; b.v[2] += z / d * q; } }
      }
      return false;
    },
    adim(dt) { if (D.durum && ['kos', 'yut', 'son', 'bitti'].includes(s.faz) && !(D.durum.supurge >= 1)) D.durum.supurge = Math.min(1, (D.durum.supurge || 0) + dt / .9); // yığılı kutular .9 saniyede devrilip basamak olur
     
      s.ft += dt; inis(dt); yollaT -= dt; sallan = Math.max(0, sallan - dt); s.sersem = Math.max(0, s.sersem - dt);
      if (kuran()) { // başlama: kayıt yeri alınmış, bir çorap bölgede ve yerde
        if (s.faz === 'uyku' && (cpNo < 0 || K.cp() >= cpNo) && s.ft > .5 && bolge && c.some(b => b.yer && kutuda(bolge, b.p))) faz('uyan'); else if (s.faz === 'uyan' && s.ft > (s.olum ? A.UYAN2 : A.UYAN)) faz('kos'); else if (s.faz === 'son' && s.ft > A.SON) faz('bitti'); else if (s.faz === 'yut' && s.takili < 0) s.faz = 'kos'; if (s.faz !== 'uyku' && s.faz !== 'bitti') yolla();
      }
      if (s.takili >= 0 && !yerel(s.takili) && s.faz !== 'yut') { s.tt -= dt; if (s.tt < -2.5) { s.takili = O.takili = -1; } } // ortaktan haber gelmezse takılı kalma
      govde(dt); baslik(dt);
      const h = s.a - A.DOLAN; if (s.faz === 'kos' && s.takili < 0) { if (h > 0 && h < A.NEFES && !s.uyar) { s.uyar = true; ses.play('vacuum_suck', { pos: s.uc, rate: .75, volume: 1 }); } if (h <= 0 || h > A.NEFES + A.HAMLE) s.uyar = false; }
      for (let i = sonraki.length; i--;) if ((sonraki[i][0] -= dt) <= 0) sonraki.splice(i, 1)[0][1]();
      const uz = Math.min(...c.map(b => boy(b.p[0] - s.uc[0], b.p[1] - s.uc[1], b.p[2] - s.uc[2]))), y = s.faz === 'kos' || s.faz === 'yut' ? kis(1.15 - uz / 26, .55, 1) : s.faz === 'uyan' ? kis(s.ft / 2, 0, .6) : s.faz === 'son' ? .5 : 0; O.yakinlik += (y - O.yakinlik) * Math.min(1, dt * 2.5);
    },
    poz(i, q) {
      if (s.takili !== i) { if (O.yakinlik > .5 && s.faz === 'kos' && (!q.expression || q.expression === 'normal')) q.expression = s.takili >= 0 ? 'effort' : 'scared'; return; }
      const k = K.k[i].group, m = model.agiz.getWorldPosition(_v), ic = s.faz === 'yut' ? kis(s.ft / .35, 0, 1) : 0; _z.set(...s.yon); // köpeğin ağzındaki terlik gibi enine durur, çırpınır
      const w = Math.sin(D.t * 21) * (.2 + sallan * 1.4), w2 = Math.cos(D.t * 17) * .14; _x.set(s.yon[2], 0, -s.yon[0]).normalize(); _u.crossVectors(_z, _x); _y.copy(_x).addScaledVector(_u, .22 + w - ic * .5).addScaledVector(_z, .25 + w2 - ic * 2).normalize(); _x.crossVectors(_y, _z).normalize(); _z.crossVectors(_x, _y); _m.makeBasis(_x, _y, _z); k.quaternion.setFromRotationMatrix(_m); k.scale.setScalar(ic > .98 ? .001 : 1 - ic * .35); _z.set(...s.yon); k.position.copy(m).addScaledVector(_z, .3 - ic * 1.7).addScaledVector(_y, -.52 * (1 - ic));
      q.anim = 'fall'; q.grounded = false; q.expression = 'scared'; q.collide = null; q.grip = null; q.hold = null; q.pull = _u.set(0, 0, 0).clone(); const o = c[1 - i]; q.look = new THREE.Vector3(o.p[0], o.p[1] + .7, o.p[2]);
    },
    ciz(dt) {
      for (let i = 0; i < 2; i++) if (tk === i && s.takili !== i) { K.k[i].group.scale.setScalar(1); K.k[i].group.rotation.set(0, c[i].yaw, 0); } tk = s.takili;
      model.group.position.set(...s.p); model.group.rotation.y = s.yaw; const uyku = s.faz === 'uyku' ? 1 : s.faz === 'uyan' ? kis(1 - s.ft / .7, 0, 1) : 0, bitik = s.faz === 'bitti' ? 1 : s.faz === 'son' ? kis(s.ft / A.SON * 2 - .9, 0, 1) : 0, t = c[s.takili >= 0 ? 1 - s.takili : s.hed];
      const bak = [s.uc[0] + s.yon[0] * 5, s.uc[1] + s.yon[1] * 5, s.uc[2] + s.yon[2] * 5]; model.update(dt, { hiz: s.hiz, emis: s.emis, isik: s.faz === 'uyku' ? 0 : s.faz === 'uyan' ? (s.ft > .9 || Math.sin(s.ft * 40) > .3 ? 1 : 0) * (s.ft > .4 ? 1 : 0) : 1, ofke: s.ofke, bakis: s.faz === 'uyku' ? null : s.sersem > 0 || s.faz !== 'kos' ? bak : [t.p[0], t.p[1] + .6, t.p[2]].map((v, i) => s.takili >= 0 || s.a > A.DOLAN ? v : bak[i] * .5 + v * .5), uc: s.faz === 'uyku' ? null : s.uc, dolu: s.takili >= 0 || s.faz === 'yut' && s.ft < .6, uyku, bitik });
      if (s.faz === 'bitti' && s.ft < 6 && Math.random() < dt * 5) model.puf([s.p[0], s.p[1] + 3.4, s.p[2]], 1, 1);
      if ((sesT -= dt) <= 0) { sesT = .05; const v = s.faz === 'uyku' ? .0 : s.faz === 'uyan' ? kis(s.ft / 2, 0, .8) : s.faz === 'bitti' ? kis(.5 - s.ft * .5, 0, 1) : .75; dongu.motor?.set?.({ volume: v, rate: (s.takili >= 0 ? .78 + Math.sin(D.t * 25) * .07 : s.sersem > 0 ? .5 + .2 * Math.sin(D.t * 20) : .8 + .12 * Math.abs(s.hiz) / 5 + .3 * s.emis) * (s.faz === 'son' ? 1 + s.ft * .15 : s.faz === 'bitti' ? .5 : 1), pos: s.uc }); }
      cubuk(dt);
    },
    ipucu(i) { return s.takili >= 0 && s.takili !== i && s.faz !== 'yut' ? 'topla' : s.takili >= 0 && K.mod() === 'solo' ? 'topla' : null; },
    // kovalarken yüksek ve geriden: kaçan da kovalayan da görünür. Yakalanınca kurtaranın arkasından ağza bakar
    kamera(q, i, dt) {
      const k = q.k, w0 = s.faz === 'kos' || s.faz === 'yut' ? 1 : s.faz === 'uyan' && (s.olum || s.ft > 1.75) ? .7 : s.faz === 'son' ? .45 : 0; q.kv = (q.kv || 0) + (w0 - (q.kv || 0)) * Math.min(1, dt * 2.6);
      if (s.faz === 'uyan' && !s.olum && s.ft < 2.25) { // ilk uyanış: süpürgenin yüzüne kısa bakış
        q.kv = 0; // film oyuncunun kamerasına bağlanır, kovalamaca kadrajı ondan sonra yavaşça gelir
        const f = ileri(), e = kis((s.ft - 1.7) / .5, 0, 1), t = e * e * (3 - 2 * e), z = 10.5 - s.ft * 1.1; _x.set(s.p[0] + f[0] * z + f[2] * 2.2, s.p[1] + 1.9, s.p[2] + f[2] * z - f[0] * 2.2); _v.set(s.uc[0] * .6 + s.p[0] * .4, s.uc[1] * .6 + 1.2, s.uc[2] * .6 + s.p[2] * .4); _q.copy(k.quaternion); _y.copy(k.position); k.position.copy(_x); k.lookAt(_v); if (t > 0) { _q2.copy(k.quaternion); k.position.lerpVectors(_x, _y, t); k.quaternion.slerpQuaternions(_q2, _q, t); } k.updateMatrixWorld(); return true;
      }
      if (q.kv < .01) return false;
      const tk = s.takili, ben = tk === i && K.mod() !== 'solo', j = tk >= 0 ? (ben ? tk : 1 - tk) : i, b = c[j], h = q.kh ||= [...b.p]; const hy = Math.min(1, dt * (tk >= 0 || q.kt !== j ? 6 : 14)); for (let e = 0; e < 3; e++) h[e] += (b.p[e] - h[e]) * hy; if (boy(h[0] - b.p[0], h[1] - b.p[1], h[2] - b.p[2]) > 20) q.kh = [...b.p]; q.kt = boy(h[0] - b.p[0], h[1] - b.p[1], h[2] - b.p[2]) < .4 ? j : q.kt;
      if (tk >= 0) { const a = ben ? Math.atan2(-s.yon[0], -s.yon[2]) : Math.atan2(s.uc[0] - b.p[0], s.uc[2] - b.p[2]); q.yaw = q.yaw + aci(a - q.yaw) * Math.min(1, dt * 7); q.pit += (-.3 - q.pit) * Math.min(1, dt * 4); q.don = 1; }
      else if (q.don) { const u = yol.yakin(b.p)[0], A0 = yol.yer(u), B0 = yol.yer(u + 4), a = Math.atan2(B0[0] - A0[0], B0[2] - A0[2]), f = aci(a - q.yaw); q.yaw += f * Math.min(1, dt * 7); if (Math.abs(f) < .15 || s.sersem < A.SERSEM - 1) q.don = 0; } // kurtulunca kaçış yönüne döner
      const uz = tk >= 0 ? (ben ? 5 : 6) : 9.4, pt = kis(q.pit - (tk >= 0 ? .02 : .3 + .5 * (q.kal || 0)), -1.2, .6), cp = Math.cos(pt), yx = -Math.sin(q.yaw) * cp, yy = -Math.sin(pt), yz = -Math.cos(q.yaw) * cp, o = [h[0], h[1] + 1, h[2]]; _o.set(...o); _d.set(yx, yy, yz); { const u = isin(D, _o, _d, uz); q.ku = yanas(D, _o, _d, q.ku ?? u, u, dt); }
      { const X = s.p[0] - o[0], Y = s.p[1] + 2.6 - o[1], Z = s.p[2] - o[2], g = kis(X * yx + Y * yy + Z * yz, 0, uz), m = boy(X - yx * g, Y - yy * g, Z - yz * g), X2 = s.uc[0] - o[0], Y2 = s.uc[1] - o[1], Z2 = s.uc[2] - o[2], g2 = kis(X2 * yx + Y2 * yy + Z2 * yz, 0, uz), m2 = boy(X2 - yx * g2, Y2 - yy * g2, Z2 - yz * g2); q.kal = (q.kal || 0) + ((tk < 0 ? Math.max(g > 1 ? kis((4.6 - m) / 2, 0, 1) : 0, g2 > .8 ? kis((2.2 - m2) / 1.2, 0, 1) : 0) : 0) - (q.kal || 0)) * Math.min(1, dt * 3); } // gövde ya da ağız çorabı kapatacaksa kamera yükselir
      _x.set(o[0] + yx * q.ku, o[1] + yy * q.ku, o[2] + yz * q.ku); if (q.ku < 4) for (let n = 3; n > 0; n--) { const y = (4 - q.ku) * .1 * n; if (!D.dolu(_x.x, _x.y + y, _x.z, .2, true)) { _x.y += y; break; } } _q.copy(k.quaternion); _y.copy(k.position); k.position.copy(_x); k.lookAt(o[0] - yx * 3, o[1] - yy * 1.5, o[2] - yz * 3); _q2.copy(k.quaternion); const w = q.kv * q.kv * (3 - 2 * q.kv), sar = (q.sar || 0) * .5; k.position.lerpVectors(_y, _x, w); k.position.x += Math.sin(D.t * 71) * sar; k.position.y += Math.sin(D.t * 93) * sar; k.quaternion.slerpQuaternions(_q, _q2, w); k.updateMatrixWorld(); return true;
    },
    kovala: () => O.yakinlik,
    don() { s.n++; const bit = s.faz === 'bitti'; if (s.faz !== 'uyku' && !bit) s.olum++; for (const q of K.k) { q.group.scale.setScalar(1); q.group.rotation.set(0, 0, 0); } if (bit) { s.takili = O.takili = -1; return; } basa(); },
    hepsi() { yolla(true); }, al,
    at() { dongu.motor?.stop?.(); model.dispose(); kap.remove(); },
  });
}
