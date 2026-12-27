// Yatak Altı Ormanı'nın tozu: çoraba yapışan toz tavşanları, ıslak çorabın sildiği toz duvarı, dev top ve onu yutan robotun hapşırığı.
// Harita verisi: m.yatak = { perde: [{ id, x, z, y }], yuva: [{ id, c, h, n, geri? }], top: { yol, basla, son }, robot: { ev, uc }, gerekGoal }, kayıt yerlerinde gerek: durum adı.
// Yazdığı durumlar: duvar (toz duvarı delindi), hapsu (robot hapşırdı), robotX, robotZ, robotA, robotvur (robot çarpar mı).
// Çevrimiçi: tavşanların ve topun yerine kuran karar verir (saniyede 8 ileti); "bana yapıştı", "beni yuttu", "ben sildim" kararını herkes kendi çorabı için verir.
import { S } from './fizik.js'; import { suzulYol, yolda } from './suzul.js'; import { yolKur } from './kovalama.js'; import { dilYazi } from './fener.js'; import { tozGorselYap, rast } from './toz-gorsel.js';
const kis = (v, a, b) => v < a ? a : v > b ? b : v, boy = (x, y, z) => Math.hypot(x, y, z), aci = a => Math.atan2(Math.sin(a), Math.cos(a)), yuv = v => Math.round(v * 100) / 100;
export const T = {
  HIZ: 3.9, GEZ: .9, GOR: 6.2, YAP: .62, YAVAS: .13, ENAZ: .32, COK: 5, COKS: 1.2, SILK: 2, KACIS: 1.5, // tavşan: koşma, gezme, görme, yapışma uzaklığı; her biri çorabı bu kadar yavaşlatır; bu kadarı yapışınca yuvaya taşır
  HUCRE: .3, SIL: .95, KALIN: .34, YAPIS: 1, // duvar: hücre, silinen yarıçap, yarı kalınlık, kuru çorabın yapışık kaldığı süre
  R: 2.05, TOPLAN: 2.6, KOS: 4.1, KOSAZ: 2.6, KOSCOK: 5.7, ARA: 6.2, TAKILI: 3.4, SERSEM: 1.5, YUT: 1.25, SIS: 1.5, UCUS: 1.2, // dev top: yarıçap, toplanma, hız ve lastik gibi uyan aralık, kurtarma süresi, robotun yutması, şişmesi, fırlatma
};
const YAZI = {
  tr: { yap: 'Toz tavşanı yapıştı! Zıpla, silkelen. Işıktan ödleri kopar.', tasi: 'Hoop, tavşanlar çorabı yuvaya taşıyor!', kuru: 'Kuru çorap toza yapışır. Önce ıslan, sonra duvarı sil!', perde: 'Yukarısı toz perdesi. Alttan, ışığın içinden geçin.', del: 'Pırıl pırıl! Kuru ortağın da bu delikten geçebilir.', topla: 'Bütün tavşanlar birleşiyor… TOZ TOPU! Robota doğru KOŞUN!', kap: 'Top seni yuttu! Ortağın Q ile çeksin!', kap2: 'Top çorabı yuttu! Q ile ÇEK!', bar: 'ÇEK!', bar2: 'DAYAN!', yut: 'Robot topu yuttu ve… tıkandı!', hapsu: 'HAAAPŞUUU!', far: 'Kestirme yok! Biri feneri tutsun, öteki ışıkta yürüyüp otobüsün farını yaksın.', duvar: 'Kestirme yok! Çorabını ıslat, toz duvarını sil.', gerekhapsu: 'Buradan çıkış yok! Bavuldan in, dev topu robota yuttur.' },
  en: { yap: 'A dust bunny is stuck on you! Jump to shake it off. They are scared of light.', tasi: 'Whoops, the bunnies are carrying the sock home!', kuru: 'A dry sock sticks to dust. Get wet first, then wipe the wall!', perde: 'That is a dust curtain. Go underneath, inside the light.', del: 'Squeaky clean! Your dry partner fits through this hole too.', topla: 'All the bunnies are merging… DUST BALL! RUN to the robot!', kap: 'The ball ate you! Your partner must pull with Q!', kap2: 'The ball ate a sock! PULL with Q!', bar: 'PULL!', bar2: 'HOLD ON!', yut: 'The robot swallowed the ball and… it is clogged!', hapsu: 'AAACHOOO!', far: 'No shortcuts! One holds the lamp, the other walks in the light and turns on the bus headlight.', duvar: 'No shortcuts! Get your sock wet and wipe the dust wall.', gerekhapsu: 'No way out here! Climb down the suitcase and feed the giant ball to the robot.' },
  de: { yap: 'Ein Staubhase klebt an dir! Spring, um ihn abzuschütteln. Licht macht ihnen Angst.', tasi: 'Hoppla, die Staubhasen tragen die Socke nach Hause!', kuru: 'Eine trockene Socke bleibt im Staub kleben. Erst nass werden, dann wischen!', perde: 'Das ist ein Staubvorhang. Geht unten durch, im Licht.', del: 'Blitzblank! Auch dein trockener Partner passt durch dieses Loch.', topla: 'Alle Staubhasen verschmelzen… STAUBKUGEL! LAUFT zum Roboter!', kap: 'Die Kugel hat dich verschluckt! Dein Partner muss mit Q ziehen!', kap2: 'Die Kugel hat eine Socke verschluckt! ZIEH mit Q!', bar: 'ZIEH!', bar2: 'HALTE DURCH!', yut: 'Der Roboter hat die Kugel verschluckt und… ist verstopft!', hapsu: 'HAAATSCHIII!', far: 'Keine Abkürzung! Einer hält die Lampe, der andere geht im Licht und schaltet den Busscheinwerfer ein.', duvar: 'Keine Abkürzung! Mach deine Socke nass und wisch die Staubwand weg.', gerekhapsu: 'Hier geht es nicht raus! Klettert vom Koffer und lasst den Roboter die Riesenkugel fressen.' },
};
const FAZ = ['uyku', 'topla', 'kos', 'yut', 'sis', 'bitti'];

export function tozYap(K) {
  const V = K.m.yatak; if (!V?.yuva || !V.perde || !V.top) return null;
  const { m, D, c, ses, ui } = K, d = D.durum, F = K.ek?.('fener'), kuran = () => K.kuran(), yerel = i => !c[i].uz, yazi = dilYazi(YAZI), solo = () => K.mod() === 'solo';
  const son = {}, ne = (a, ara = 4) => { if ((son[a] ?? -99) + ara > D.t && son[a] <= D.t) return; son[a] = D.t; ui.toast?.(yazi(a)); }, cal = (a, x = {}) => ses.play(a, x), sars = v => { if (K.ayar?.()?.shake !== false) for (const q of K.kam?.() || []) q.sar = Math.max(q.sar || 0, v); };
  d.duvar = 0; d.hapsu = 0; d.robotvur = 1; for (const z of m.zones || []) if (z.id === 'supur') z.acik = 'robotvur';

  // ---------- toz duvarları
  const duvar = V.perde.map(w => { const nz = Math.ceil((w.z[1] - w.z[0]) / T.HUCRE), ny = Math.ceil((w.y[1] - w.y[0]) / T.HUCRE); return { id: w.id, x: w.x, z0: w.z[0], z1: w.z[1], y0: w.y[0], y1: w.y[1], nz, ny, v: new Uint8Array(nz * ny), iz: [], yan: [0, 0], bek: [0, 0], son: [null, null] }; });
  const acikMi = (w, z, y) => { if (y < w.y0 + .15 || y > w.y1 || z < w.z0 || z > w.z1) return true; const i = kis(Math.floor((z - w.z0) / T.HUCRE), 0, w.nz - 1), j = kis(Math.floor((y - w.y0) / T.HUCRE), 0, w.ny - 1); return w.v[j * w.nz + i] > 127; };
  const gecer = (w, p) => acikMi(w, p[2], p[1] + .3) && acikMi(w, p[2], p[1] + .75);
  function sil(n, z, y) { // yuvarlak bir yer siler, değiştiyse true
    const w = duvar[n]; let de = false; const i0 = Math.max(0, Math.floor((z - w.z0 - T.SIL) / T.HUCRE)), i1 = Math.min(w.nz - 1, Math.ceil((z - w.z0 + T.SIL) / T.HUCRE)), j0 = Math.max(0, Math.floor((y - w.y0 - T.SIL) / T.HUCRE)), j1 = Math.min(w.ny - 1, Math.ceil((y - w.y0 + T.SIL) / T.HUCRE));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const u = Math.hypot(w.z0 + (i + .5) * T.HUCRE - z, w.y0 + (j + .5) * T.HUCRE - y), v = Math.round(255 * kis((T.SIL + .15 - u) / .3, 0, 1)), k = j * w.nz + i; if (v > w.v[k]) { w.v[k] = v; de = true; } }
    if (de) { w.iz.push([n, yuv(z), yuv(y)]); if (w.iz.length > 400) w.iz.shift(); G?.sil(n); if (w.id === 'duvar') d.duvar = 1; } return de;
  }
  const silK = []; let silT = 0;
  function duvarBak(i, dt) {
    const b = c[i], p = b.p; duvar.forEach((w, n) => {
      const a = p[0] - w.x, s = w.son[i], isin = !s || boy(p[0] - s[0], p[1] - s[1], p[2] - s[2]) > 1.2; w.bek[i] = Math.max(0, w.bek[i] - dt); if (!w.yan[i] || isin || tasi[i] || ucur[i]) w.yan[i] = a < 0 ? -1 : 1; w.son[i] = [...p]; const y = w.yan[i];
      if (a * y > T.KALIN) return; if (gecer(w, p)) { if (Math.abs(a) > .1) w.yan[i] = a < 0 ? -1 : 1; return; }
      if (b.w >= .5) { if (sil(n, p[2], p[1] + .5)) { silK.push(w.iz.at(-1)); if (Math.random() < .3) cal('splash', { pos: p, volume: .45, rate: 1.3 }); G?.puf([w.x, p[1] + .5, p[2]], 2, .8, .35); if (w.id === 'duvar') ne('del', 1e9); } if (Math.abs(a) > .1) w.yan[i] = a < 0 ? -1 : 1; return; }
      // kuru çorap: yapışır, kısa süre sonra kayar. Ortağına çekiliyorsa duvarın üstünde en yakın deliğe kayar
      p[0] = w.x + y * T.KALIN; const it = b.v[0] * y < -.3; if (b.v[0] * y < 0) b.v[0] = 0; w.son[i][0] = p[0];
      if (b.topla) { let en = 1e9, hz = 0, hy = 0; for (const [, z, yy] of w.iz) { const u = Math.hypot(z - p[2], yy - .5 - p[1]); if (u < en) { en = u; hz = z; hy = yy - .5; } } if (w.y0 > 0 && p[1] - w.y0 + 1.3 < en) { en = p[1] - w.y0 + 1.3; hz = p[2]; hy = w.y0 - 1.3; }
        if (en < 9) { const k = Math.min(1, 11 * dt / Math.max(.01, en)); p[2] += (hz - p[2]) * k; p[1] += (hy - p[1]) * k; if (b.toplaY) { b.toplaY.dur = 0; b.toplaY.gec = null; } return; } b.topla = 0; b.toplaY = null; b.toplaDur = true; b.olay.push('kapali'); return; }
      if (b.yer) return void (it && ne(w.id === 'duvar' ? 'kuru' : 'perde', 12));
      if (w.bek[i] <= 0) { w.bek[i] = T.YAPIS + 1.2; cal('land_soft', { pos: p, rate: .7 }); G?.puf([w.x + y * .3, p[1] + .5, p[2]], 9, 1.2, .5); ne(w.id === 'duvar' ? 'kuru' : 'perde', 6); }
      if (w.bek[i] > 1.2 && !b.tut) { b.v[0] = b.v[2] = 0; b.v[1] = Math.max(b.v[1] * Math.exp(-dt * 12), -.7); b.ucus = 0; }
    });
  }

  // ---------- tavşanlar
  const R0 = rast(41), tav = []; for (const y of V.yuva) for (let k = 0; k < y.n; k++) tav.push({ no: tav.length, yuva: y, r: R0(), p: [0, 0, 0], ev: null });
  const G = K.THREE ? tozGorselYap(K.THREE, K.sahne, { n: tav.length, duvar, kalite: K.ayar?.()?.quality }) : null;
  const icinde = (y, x, z, pay = 0) => Math.abs(x - y.c[0]) < y.h[0] + pay && Math.abs(z - y.c[1]) < y.h[1] + pay, bosYer = (x, z) => !D.dolu(x, .42, z, .36), perdeArkasi = (x0, x1) => duvar.some(w => w.y0 <= 0 && (x0 - w.x) * (x1 - w.x) < 0);
  for (const t of tav) for (let k = 0; k < 60; k++) { const x = t.yuva.c[0] + (R0() * 2 - 1) * t.yuva.h[0], z = t.yuva.c[1] + (R0() * 2 - 1) * t.yuva.h[1]; if (bosYer(x, z) && tav.every(o => !o.ev || o === t || Math.hypot(o.ev[0] - x, o.ev[2] - z) > 1)) { t.ev = [x, 0, z]; break; } } for (const t of tav) t.ev ||= [t.yuva.c[0], 0, t.yuva.c[1]];
  const yapisik = i => tav.filter(t => t.sock === i), cokS = [0, 0], isikS = [0, 0], tasi = [null, null];
  function eveDon() { for (const t of tav) Object.assign(t, { p: [...t.ev], yaw: t.r * 6.28, sock: -1, ser: 0, uyu: false, isT: t.r * .12, hed: null, hedT: t.r * 3, hz: 0, zip: t.r * 6, y: 0, vy: 0, el: 0, ag: null, sav: null }); cokS[0] = cokS[1] = 0; tasi[0] = tasi[1] = null; } eveDon();
  const yuk = (t, i, uzaktan) => { t.sock = i; t.uyu = false; t.el = D.t; if (!uzaktan) { K.yolla({ m: [t.no, i] }); cal('sock_scared', { pos: c[i].p, volume: .35, rate: 1.4 }); cal('land_soft', { pos: c[i].p, volume: .6, rate: 1.5 }); ne('yap', 60); } };
  function dusur(l, uzaktan) { if (!l.length) return; for (const t of l) { const b = c[Math.max(0, t.sock)], a = t.no * 2.4 + D.t; t.sock = -1; t.ser = T.KACIS; t.el = D.t; t.p = [b.p[0], b.p[1] + .3, b.p[2]]; t.vy = 4; t.sav = [Math.sin(a) * 3.6, Math.cos(a) * 3.6]; } G?.puf([l[0].p[0], l[0].p[1] + .2, l[0].p[2]], 5, 1.3, .4); cal('release', { pos: l[0].p, volume: .8, rate: 1.3 }); if (!uzaktan) K.yolla({ b: l.map(t => t.no) }); }
  let tavS = 0;
  function tavAdim(dt) { // kuran yürütür; öteki aynı adımı tahmin olarak yürütür
    tavS += dt; if (tavS < 1 / 40) return; dt = tavS; tavS = 0; if (s.faz === 'topla' || s.faz === 'kos' || s.faz === 'yut') return;
    for (const t of tav) {
      if (t.sock >= 0 || t.ag) continue; const p = t.p; if (p[1] > 0 || t.vy > 0) { t.vy -= 20 * dt; p[1] = Math.max(0, p[1] + t.vy * dt); if (t.sav) for (const [e, v] of [[0, t.sav[0]], [2, t.sav[1]]]) { const q = [...p]; q[e] += v * dt; if (!perdeArkasi(p[0], q[0]) && !D.dolu(q[0], q[1] + .42, q[2], .3)) p[e] = q[e]; } if (p[1] <= 0) { t.vy = 0; t.sav = null; if (D.dolu(p[0], .42, p[2], .05)) t.p = [...t.ev]; } continue; }
      if ((t.isT -= dt) <= 0) { t.isT = .12; t.uyu = !!F?.isikta([p[0], .4, p[2]]); } if (t.uyu) { t.hz = 0; continue; }
      t.ser = Math.max(0, t.ser - dt); let h = null, hiz = T.GEZ; if (t.ser <= 0 && !(d.hapsu >= .5)) { let en = T.GOR * (t.yuva.geri ? 1 : .7); c.forEach((b, i) => { const u = Math.hypot(b.p[0] - p[0], b.p[2] - p[2]); if (u < en && b.p[1] < 1.6 && icinde(t.yuva, b.p[0], b.p[2], 1) && !tasi[i] && !perdeArkasi(p[0], b.p[0]) && yapisik(i).length < T.COK + 1) { en = u; h = [b.p[0], b.p[2]]; } }); if (h) hiz = T.HIZ * (t.yuva.geri ? 1 : .7) * (.85 + .3 * t.r); }
      if (!h) { if (!t.hed || (t.hedT -= dt) <= 0 || Math.hypot(t.hed[0] - p[0], t.hed[1] - p[2]) < .4) { t.hedT = 2.5 + t.r * 3; const R = Math.random, x = t.ev[0] + (R() * 2 - 1) * 3, z = t.ev[2] + (R() * 2 - 1) * 3; t.hed = R() < .35 || !icinde(t.yuva, x, z) ? null : [x, z]; } h = t.hed; if (icinde(t.yuva, p[0], p[2], .5) === false) { h = [t.ev[0], t.ev[2]]; hiz = T.HIZ; } }
      if (!h) { t.hz = 0; continue; } let X = h[0] - p[0], Z = h[1] - p[2]; const l = Math.hypot(X, Z) || 1; X /= l; Z /= l; for (const o of tav) if (o !== t && o.sock < 0) { const a = p[0] - o.p[0], b = p[2] - o.p[2], u = Math.hypot(a, b); if (u < .75 && u > .01) { X += a / u * .8; Z += b / u * .8; } }
      const a = Math.atan2(X, Z); let git = false; for (const f of [0, .7, -.7, 1.4, -1.4]) { const x = p[0] + Math.sin(a + f) * hiz * dt, z = p[2] + Math.cos(a + f) * hiz * dt; if (bosYer(x, z) && !perdeArkasi(p[0], x) || !bosYer(p[0], p[2])) { p[0] = x; p[2] = z; t.yaw += aci(a + f - t.yaw) * Math.min(1, dt * 9); git = true; break; } } t.hz = git ? hiz : 0; if (!git) t.hed = null;
    }
  }
  function tavSock(i, g, dt) { // kendi çorabıma yapışanlar
    const b = c[i], l = yapisik(i); if (['topla', 'kos', 'yut', 'sis'].includes(s.faz)) return false;
    if (l.length) { const isik = F?.isikta([b.p[0], b.p[1] + .5, b.p[2]]); isikS[i] = isik ? isikS[i] + dt : 0; if (isikS[i] > .25) { dusur(l); return false; } const k = Math.max(T.ENAZ, 1 - T.YAVAS * l.length); if (g.tx === undefined) { g.tx = g.x; g.tz = g.z; } g.x = g.tx * k; g.z = g.tz * k; }
    if (b.p[1] < 2.2 && !b.sers && !b.topla && !ucur[i]) for (const t of tav) if (t.sock < 0 && !t.ag && !t.uyu && t.ser <= 0 && l.length < T.COK + 2 && Math.hypot(t.p[0] - b.p[0], t.p[2] - b.p[2]) < T.YAP && Math.abs(t.p[1] - b.p[1]) < .7 && !F?.isikta([b.p[0], b.p[1] + .5, b.p[2]])) { yuk(t, i); l.push(t); }
    const geri = l[0]?.yuva.geri; cokS[i] = l.length >= T.COK && geri && !b.tut ? cokS[i] + dt : 0; if (cokS[i] > T.COKS) { cokS[i] = 0; const h = [geri[0], .05, geri[1]], a = [...b.p], y = suzulYol(D, a, h) || { n: [a, h], boy: boy(a[0] - h[0], a[1] - h[1], a[2] - h[2]) }; tasi[i] = { y, t: 0, s: Math.max(1, y.boy / 7) }; b.tut = null; b.sapan = 0; b.topla = 0; b.toplaY = null; ne('tasi', 8); cal('sock_scared', { pos: b.p }); }
    return false;
  }
  function tasin(i, dt) { const b = c[i], Q = tasi[i], e = [...b.p]; Q.t = Math.min(1, Q.t + dt / Q.s); const k = Q.t * Q.t * (3 - 2 * Q.t); yolda(Q.y, k, b.p); b.p[1] += .35 * Math.sin(Math.PI * k) + .12 * Math.abs(Math.sin(D.t * 11)); for (let n = 0; n < 3; n++) b.v[n] = kis((b.p[n] - e[n]) / dt, -7, 7); b.yer = false; b.zemin = null; b.ucus = 0; b.sers = .1; b.yaw += dt * 2; if (Q.t >= 1) { tasi[i] = null; b.sers = 0; b.v = [0, 0, 0]; dusur(yapisik(i)); } return true; }

  // ---------- dev toz topu
  const yol = yolKur(V.top.yol), s = { faz: 'uyku', ft: 0, s: 0, hiz: 0, ser: 0, n: 0, olum: 0, takili: -1, tt: 0, kur: 0, r: 0, p: yol.yer(0), rob: null, robA: Math.PI, sis: 1 }, ucur = [null, null], q = K.THREE ? new K.THREE.Quaternion() : null, dq = q?.clone(), ek = K.THREE ? new K.THREE.Vector3() : null; let yollaT = 0, kurT = 0, tavT = 0, gurT = 0;
  const gur = ses.loop?.('dryer', { volume: 0 }); gur?.set?.({ volume: 0 }); const robotO = m.group?.getObjectByName?.('supurge'), kutuZ = V.top.yol.at(-1)[2];
  const faz = (f, sessiz) => { if (s.faz === f) return; s.faz = f; s.ft = 0; fazOlay(f); if (!sessiz) yollaTop(true); };
  function fazOlay(f) {
    if (f === 'topla') { for (const i of [0, 1]) if (yerel(i)) tasi[i] = null; for (const t of tav) { t.sock = -1; t.ag = [...t.p]; t.uyu = false; } if (!s.olum) ne('topla'); cal('robot_carp', { pos: s.p, rate: .5 }); cal('sock_scared', { pos: c[0].p }); s.rob = null; d.robotvur = 0; }
    else if (f === 'kos') { sars(.6); cal('land_hard', { pos: s.p, rate: .6, volume: 1.3 }); if (s.olum) ne('topla'); c.forEach((b, i) => { if (yerel(i) && b.p[1] > 5) { const h = [-11.2 + i, .1, -13.4 + i * .8], t = .95; b.tut = null; b.sapan = 0; b.v = [(h[0] - b.p[0]) / t, (h[1] - b.p[1]) / t + S.G * t / 2, (h[2] - b.p[2]) / t]; b.p[1] += .05; b.yer = false; b.zemin = null; b.ucus = t; b.olay.push('firladi'); } }); }
    else if (f === 'yut') { if (s.takili >= 0 && yerel(s.takili)) kurtul(s.takili); s.yutS = s.s; cal('vacuum_suck', { pos: s.p, volume: 1.3 }); cal('robot_bip', { pos: s.p }); }
    else if (f === 'sis') { ne('yut'); cal('vacuum_caught', { pos: s.p, rate: .7 }); sars(.3); }
    else if (f === 'bitti') hapsu();
  }
  function hapsu() { d.hapsu = 1; ne('hapsu'); sars(.9); const p = s.rob || V.robot.uc, a = [p[0] - 2, 1, p[1]]; cal('vacuum_suck', { pos: a, rate: .55, volume: 1.5 }); cal('land_hard', { pos: a, rate: .5, volume: 1.5 }); cal('splash', { pos: a, rate: .6 }); G?.puf(a, 60, 6, 1.5); G?.puf([a[0], 2, a[2]], 40, 4, 1.8);
    c.forEach((b, i) => { if (!yerel(i)) return; b.tut = null; b.sapan = 0; b.topla = 0; b.toplaY = null; const h = V.top.son, k = [h[0] + (i ? .9 : -.9), h[1], h[2]]; ucur[i] = { a: [...b.p], h: k, t: -i * .1 }; cal('launch_dry', { pos: b.p }); }); iz.length = 0; }
  const ucusAdim = (i, dt) => { const b = c[i], u = ucur[i], e = [...b.p]; u.t += dt; const k = kis(u.t / T.UCUS, 0, 1), y = 1 - (1 - k) ** 1.6; for (let n = 0; n < 3; n++) { b.p[n] = u.a[n] + (u.h[n] - u.a[n]) * (n === 1 ? y : k); b.v[n] = kis((b.p[n] - e[n]) / dt, -14, 14); } b.yer = false; b.zemin = null; b.ucus = .3; b.sers = 0; if (k >= 1) { ucur[i] = null; b.v = [0, 7, 0]; } return true; };
  const iler = b => yol.yakin(b.p)[0], orta = b => [b.p[0], b.p[1] + .5, b.p[2]];
  function tak(i, uzaktan, sure) { if (s.takili >= 0 || s.faz !== 'kos') return; const b = c[i]; s.takili = i; s.kur = 0; s.tt = sure ?? T.TAKILI; s.ta = 0; if (!uzaktan) { b.tut = null; b.sapan = 0; b.topla = 0; b.toplaY = null; b.uzan = null; b.ucus = 0; b.yer = false; b.zemin = null; K.yolla({ y: 1, t: s.tt }); } iz.length = 0; cal('land_soft', { pos: s.p, rate: .5, volume: 1.4 }); cal('sock_scared', { pos: s.p }); sars(.4); G?.puf(s.p, 12, 2, 1.4); ne(K.mod() === 'online' && yerel(i) ? 'kap' : 'kap2', 3); }
  function kurtul(i, uzaktan) { if (s.takili !== i) return; const b = c[i], o = c[1 - i]; s.takili = -1; s.kur = 0; s.ser = T.SERSEM; cal('twang', { pos: s.p }); cal('sock_happy', { pos: s.p }); G?.puf(s.p, 14, 2.4, 1); if (!uzaktan) { const h = yol.yer(Math.max(s.s + 4.4, iler(o) - .5)), t = .7; b.p = [s.p[0], s.p[1] + s.r * .4, s.p[2]]; b.v = [(h[0] - b.p[0]) / t, (.2 - b.p[1]) / t + S.G * t / 2, (h[2] - b.p[2]) / t]; b.ucus = t; b.sers = 0; b.yer = false; b.zemin = null; K.yolla({ f: 1 }); } if (kuran()) yollaTop(true); }
  const lazim = () => K.cp() >= (m.checkpoints?.length || 0) && !(d.hapsu >= .5);
  function topAdim(dt) {
    s.ft += dt; s.ser = Math.max(0, s.ser - dt); const ilk = c.map(iler);
    if (s.faz === 'uyku') { if (kuran() && lazim() && s.ft > .6 && c.some(b => b.p[0] > V.top.basla && b.p[1] < 7.2 && !b.tut?.g && b.p[2] < -9.3 && b.p[0] < 13)) faz('topla'); return; }
    if (s.faz === 'topla') { const k = kis(s.ft / T.TOPLAN, 0, 1); s.r = T.R * k ** 1.5; s.s = 0; s.p = yol.yer(0); s.p[1] += .3 * Math.sin(s.ft * 9) * k; if (kuran() && k >= 1) faz('kos'); }
    else if (s.faz === 'kos') {
      let hv = 0; const say = [0, 1].filter(i => i !== s.takili), kac = Math.min(...say.map(i => ilk[i])), az = 1 - Math.min(.27, s.olum * .07); if (s.takili >= 0) hv = 1.1; else if (s.ser <= 0) { hv = kis(T.KOS + (kac - s.s - T.ARA) * .45, T.KOSAZ, T.KOSCOK) * az * kis(s.ft / 1.1, .2, 1); }
      s.hiz += (hv - s.hiz) * Math.min(1, dt * 4); s.s = Math.min(yol.boy, s.s + s.hiz * dt); const e = s.p; s.p = yol.yer(s.s); s.p[1] += .12 * Math.abs(Math.sin(s.s * 1.7)); don(e, s.p); s.r = T.R;
      if (kuran() && s.takili < 0 && (s.s > yol.boy - 8 || kac > yol.boy - 5.5 && s.s > yol.boy * .45)) faz('yut');
    }
    // robot: topun gürültüsüne uyanır, karşılar, ağzını açıp yutar, şişer
    if (s.faz === 'kos' || s.faz === 'topla') { const u = V.robot.ev; if (!s.rob) s.rob = d.robotX !== undefined ? [d.robotX, d.robotZ] : [u[0], u[1]]; s.rob[0] += kis(u[0] - s.rob[0], -2.5 * dt, 2.5 * dt); s.rob[1] += kis(u[1] - s.rob[1], -1 * dt, 1 * dt); }
    else if (s.faz === 'yut') { const k = kis(s.ft / T.YUT, 0, 1), e = s.p, h = [s.rob[0] - 1.9, 1, s.rob[1]], a = yol.yer(s.yutS ?? s.s), f = k * k; s.rob[0] = Math.max(V.robot.uc[0], s.rob[0] - 4.2 * dt); s.p = [0, 1, 2].map(n => a[n] + (h[n] - a[n]) * f); don(e, s.p); s.r = T.R * (1 - .93 * k ** 3); if (Math.random() < dt * 40) G?.puf(s.p, 1, 2, .8); if (kuran() && k >= 1) faz('sis'); }
    else if (s.faz === 'sis') { s.r = 0; if (kuran() && s.ft > T.SIS) faz('bitti'); } else s.r = 0;
    s.sis = s.faz === 'sis' ? 1 + .55 * kis(s.ft / T.SIS, 0, 1) ** .6 + .05 * Math.sin(s.ft * 34) : s.faz === 'bitti' ? 1 + .55 * Math.exp(-s.ft * 7) * Math.cos(s.ft * 18) : 1;
    if (s.rob) { d.robotX = s.rob[0]; d.robotZ = s.rob[1] + (s.faz === 'sis' ? .06 * Math.sin(s.ft * 40) : 0); d.robotA = Math.PI + (s.faz === 'topla' || s.faz === 'kos' ? .12 * Math.sin(D.t * 7) : 0); }
    if (s.faz === 'kos' && Math.random() < dt * 14) G?.puf([s.p[0], .3, s.p[2]], 1, 1.4, .7);
    if (s.takili >= 0 && !yerel(s.takili)) { s.tt -= dt; if (s.tt < -2.5) s.takili = -1; } // ortaktan haber gelmezse takılı kalma
  }
  const don = (a, b) => { if (!q) return; const X = b[0] - a[0], Z = b[2] - a[2], l = Math.hypot(X, Z); if (l < 1e-5) return; dq.setFromAxisAngle(ek.set(Z / l, 0, -X / l), l / Math.max(.6, s.r)); q.premultiply(dq); };
  const yollaTop = hemen => { if (!kuran() || !hemen && yollaT > 0) return; yollaT = .125; K.yolla({ d: [FAZ.indexOf(s.faz), yuv(s.ft), yuv(s.s), yuv(s.hiz), yuv(s.ser), s.n] }); };
  function basa() { s.faz = 'uyku'; s.ft = 0; s.s = s.hiz = s.ser = s.kur = s.r = 0; s.takili = -1; s.p = yol.yer(0); s.sis = 1; ucur[0] = ucur[1] = null; iz.length = 0; eveDon(); if (!(d.hapsu >= .5)) { s.rob = null; delete d.robotX; delete d.robotZ; delete d.robotA; d.robotvur = 1; } else { s.faz = 'bitti'; s.ft = 9; } }

  // ---------- tek kişilikte bekleyen çorap, öndekinin geçtiği yerden birebir geçer
  const iz = [], girdi = [null, null]; let izA = -1;
  const izle = i => solo() && i !== K.aktif() && (s.faz === 'kos' || s.faz === 'yut' || s.faz === 'sis') && s.takili < 0;
  function izYaz() { const a = K.aktif(); if (!solo() || !['kos', 'yut', 'sis'].includes(s.faz)) return; if (izA !== a) { izA = a; iz.length = 0; } const o = c[a], u = iz.at(-1); if (s.takili < 0 && o.ucus <= 0 && (!u || boy(o.p[0] - u[0], o.p[1] - u[1], o.p[2] - u[2]) > .12)) { iz.push([...o.p, o.yer]); if (iz.length > 600) iz.shift(); } }
  function takip(i, dt) {
    const b = c[i]; if (b.ucus > 0 && !b.yer) return false; if (!iz.length) return false; let kal = 0, a = b.p; for (const h of iz) { kal += boy(h[0] - a[0], h[1] - a[1], h[2] - a[2]); a = h; } const e = [...b.p]; let git = kis((kal - 1.15) * 7, 0, 10.5) * dt, yer = b.yer;
    while (git > 0 && iz.length) { const h = iz[0], l = boy(h[0] - b.p[0], h[1] - b.p[1], h[2] - b.p[2]); if (l <= git) { b.p = [h[0], h[1], h[2]]; yer = h[3]; iz.shift(); git -= l; } else { for (let n = 0; n < 3; n++) b.p[n] += (h[n] - b.p[n]) * git / l; yer = h[3]; git = 0; } }
    for (let n = 0; n < 3; n++) b.v[n] = kis((b.p[n] - e[n]) / dt, -9, 9); if (Math.hypot(b.v[0], b.v[2]) > .4) b.yaw += aci(Math.atan2(b.v[0], b.v[2]) - b.yaw) * Math.min(1, dt * 12); b.yer = !!yer; b.zemin = null; b.tut = null; b.uzan = null; b.ucus = 0; b.topla = 0; b.toplaY = null; b.sers = 0; b.dus = 0; b.icS = 0; const o = c[1 - i]; b.mes = boy(o.p[0] - b.p[0], o.p[1] - b.p[1], o.p[2] - b.p[2]); b.gerim = 0; return true;
  }

  // robot hapşırdıktan sonra tek kişilikte bekleyen çorap da sıcak havaya girer, yukarıda ortağının yanına süzülür
  function sicak(i, g, dt) {
    const b = c[i], o = c[1 - i], h = V.top.son; if (!solo() || i === K.aktif() || !(d.hapsu >= .5) || b.p[2] > -9.3 || b.p[0] < -2 || o.p[0] < -2 || b.topla) return; if (o.p[0] > 7.3 && o.p[1] > 4 && !o.sapan && !(b.yer && b.p[1] > h[1] + 5) && b.p[0] > 7) { // ortağın peşinden aynı bacada süzülür, lastik onu geri çekmez
      const x = [o.p[0] - b.p[0], o.p[1] - .5 - b.p[1], o.p[2] - b.p[2]], u = boy(...x) || 1, a = u > 1.7 ? kis((u - 1.7) * 5, 0, 13) : 0; if (u < 13) { for (let n = 0; n < 3; n++) { b.v[n] += (x[n] / u * a - b.v[n]) * Math.min(1, dt * 9); b.p[n] += b.v[n] * dt; } b.yer = false; b.zemin = null; b.mes = u; b.gerim = 0; b.destek = undefined; return true; }
    }
    const ust = o.p[1] > h[1] + 5.5 && (o.yer || o.tut); if (b.yer && b.p[1] > h[1] + 5 || o.sapan) return; // yukarıda bekler
    const X = (ust && b.p[1] > 18 ? o.p[0] - .9 : h[0] - 1) - b.p[0], Z = (ust && b.p[1] > 18 ? o.p[2] : h[2]) - b.p[2], l = Math.hypot(X, Z); Object.assign(g, { x: l > .4 ? X / l : 0, z: l > .4 ? Z / l : 0, zip: b.yer && (b.sikT = (b.sikT || 0) + 1) % 90 === 0, zipBas: true, tut: false, topla: false, sapan: false });
  }

  // ---------- kurtarma göstergesi
  let kap = null, kY, kB, kZ; if (typeof document !== 'undefined' && K.THREE) { kap = document.createElement('div'); kap.style.cssText = 'position:fixed;left:50%;top:34%;transform:translateX(-50%);z-index:9;pointer-events:none;text-align:center;display:none;color:#fff1dc;font:800 clamp(20px,2.6vw,46px)/1 "CT Dar",sans-serif;text-shadow:0 .08em .2em #031218cc'; kap.innerHTML = '<div></div><div style="margin:.3em auto 0;width:8em;height:.55em;border-radius:1em;background:#062229d9;border:.09em solid #fff1dc;overflow:hidden"><i style="display:block;height:100%;width:0;background:#ffc233"></i></div><div style="margin:.16em auto 0;width:8em;height:.16em;border-radius:1em;background:#0622298c;overflow:hidden"><i style="display:block;height:100%;width:100%;background:#e23f28"></i></div>'; document.body.append(kap); [kY, kB, kZ] = [kap.firstChild, ...kap.querySelectorAll('i')]; }
  function cubuk() { if (!kap) return; const v = s.takili >= 0; if (v !== !!kap._v) { kap._v = v; kap.style.display = v ? '' : 'none'; } if (!v) return; const y = yazi(K.mod() === 'online' && yerel(s.takili) ? 'bar2' : 'bar'); if (kY.textContent !== y) kY.textContent = y; kY.style.transform = `scale(${1 + .09 * Math.sin(D.t * 14)})`; kB.style.width = s.kur * 100 + '%'; kZ.style.width = kis(s.tt / T.TAKILI, 0, 1) * 100 + '%'; }

  const O = {
    s, tav, duvar, tasi, ucur, yol, gecer, sil,
    once(i, g, dt) {
      girdi[i] = { x: g.x, z: g.z, zip: g.zip, topla: g.topla, tut: g.tut }; const b = c[i];
      if (ucur[i]) return ucusAdim(i, dt); if (tasi[i]) return tasin(i, dt);
      if (s.takili === i) { // topun üstünde döner
        s.ta += dt * (1.2 + s.hiz * .5); const a = yol.yer(Math.min(yol.boy, s.s + .5)), X = a[0] - s.p[0], Z = a[2] - s.p[2], l = Math.hypot(X, Z) || 1, r = s.r * .96, u = 1.1 + s.ta * 1.6; b.p = [s.p[0] + X / l * Math.cos(u) * r, s.p[1] - .5 + Math.sin(u) * r, s.p[2] + Z / l * Math.cos(u) * r]; if (b.p[1] < .1) b.p[1] = .1; b.v = [0, 0, 0]; b.yer = false; b.zemin = null; b.tut = null; b.sers = .1; b.ucus = 0; const o = c[1 - i]; b.mes = boy(o.p[0] - b.p[0], o.p[1] - b.p[1], o.p[2] - b.p[2]); b.gerim = kis((b.mes - S.RAHAT) / (S.GERME - S.RAHAT), 0, 1);
        s.tt -= dt; if (s.tt <= 0) { s.olum++; K.don(); } return true;
      }
      if (s.takili === 1 - i) { // ortağını çek; tek kişilikte yakalananın tuşları buraya geçer
        const h = solo() && i !== K.aktif() ? girdi[1 - i] || {} : g; if (h !== g) Object.assign(g, { x: h.x || 0, z: h.z || 0, zip: h.zip, tut: false, topla: !!h.topla, sapan: false }); s.kur = kis(s.kur + (h.topla ? .52 + .35 * (b.gerim || 0) : -.1) * dt, 0, 1); if (h.topla && Math.random() < dt * 4) cal('sock_effort', { pos: b.p, volume: .6 }); if ((kurT -= dt) <= 0) { kurT = .15; if (s.kur > 0) K.yolla({ k: yuv(s.kur) }); }
        if (s.kur >= 1) { if (yerel(s.takili)) kurtul(s.takili); else { K.yolla({ c: 1 }); s.kur = .9; } }
      }
      if (izle(i)) { g.tut = false; if (takip(i, dt)) return true; }
      if (s.faz === 'kos' && s.takili < 0 && s.ser <= 0 && s.ft > .5 && !(solo() && i !== K.aktif())) { const o = orta(b); if (boy(o[0] - s.p[0], o[1] - s.p[1], o[2] - s.p[2]) < s.r + .22) { tak(i); return true; } }
      if (sicak(i, g, dt)) return true; return tavSock(i, g, dt);
    },
    adim(dt) {
      yollaT -= dt; tavT -= dt; silT -= dt; for (const i of [0, 1]) { if (yerel(i) && s.takili !== i) duvarBak(i, dt); if (s.faz !== 'uyku' && (s.faz !== 'bitti' || s.ft < 4)) c[i].destek = undefined; /* bavuldan inmek düşüş sayılmaz */ } if (silK.length && silT <= 0) { silT = .12; K.yolla({ s: silK.splice(0, 40) }); }
      tavAdim(dt); topAdim(dt); izYaz(); if (!['uyku', 'bitti'].includes(s.faz)) yollaTop();
      if (kuran() && tavT <= 0 && K.mod() === 'online' && (s.faz === 'uyku' || s.faz === 'bitti')) { tavT = .16; const l = []; for (const t of tav) if (t.sock < 0) l.push(t.no, yuv(t.p[0]), yuv(t.p[2]), (t.uyu ? 1 : 0)); K.yolla({ t: l }); }
      if ((gurT -= dt) <= 0) { gurT = .06; const v = s.faz === 'kos' ? .5 + .1 * s.hiz : s.faz === 'topla' ? .4 * kis(s.ft, 0, 1) : s.faz === 'yut' ? .5 : 0; gur?.set?.({ volume: v, rate: .55 + .05 * s.hiz, pos: s.p }); }
    },
    olay(i, ad, uzaktan) { if (uzaktan) return; if (ad === 'zipla') { const l = yapisik(i); if (l.length) dusur(l.slice(0, T.SILK)); } else if (ad === 'dustu') dusur(yapisik(i)); },
    engel(n) { const k = m.checkpoints || []; for (let j = K.cp(); j <= n; j++) { const g = j < k.length ? k[j].gerek : V.gerekGoal; if (g && !(d[g] >= .5)) { if (g !== 'far' || n > j) ne(g === 'hapsu' ? 'gerekhapsu' : g, 5); return true; } } return false; },
    cp() { }, don() { if (s.faz === 'kos') s.olum += s.takili < 0 ? .5 : 0; s.n++; basa(); },
    al(o) {
      if (!o || typeof o !== 'object') return; const i = c[0].uz ? 0 : 1, say = v => Number.isFinite(v);
      if (Array.isArray(o.t) && !kuran() && (s.faz === 'uyku' || s.faz === 'bitti')) { const gor = new Set(); for (let k = 0; k + 3 < o.t.length; k += 4) { const t = tav[o.t[k]]; if (!t || !say(o.t[k + 1]) || !say(o.t[k + 2])) continue; gor.add(t.no); if (t.sock >= 0) { if (D.t - t.el > 1 && t.sock === i) { t.sock = -1; t.p[1] = 0; } else continue; } if (t.p[1] > 0) continue; const X = o.t[k + 1] - t.p[0], Z = o.t[k + 2] - t.p[2], u = Math.hypot(X, Z) > 2.5 ? 1 : .35; t.p[0] += X * u; t.p[2] += Z * u; t.uyu = !!o.t[k + 3]; t.isT = .3; } }
      if (Array.isArray(o.m) && tav[o.m[0]] && o.m[1] === i) yuk(tav[o.m[0]], i, true);
      if (Array.isArray(o.b)) dusur(o.b.map(k => tav[k]).filter(t => t && t.sock === i), true);
      if (Array.isArray(o.s)) for (const x of o.s) if (Array.isArray(x) && duvar[x[0]] && say(x[1]) && say(x[2])) sil(x[0], x[1], x[2]);
      if (Array.isArray(o.d) && !kuran()) { const [f, ft, ss, hiz, ser, n] = o.d; if (FAZ[f] && !(d.hapsu >= .5 && FAZ[f] !== 'bitti') && Math.abs(n - s.n) < 3) { s.n = n; if (FAZ[f] !== s.faz) { if (FAZ[f] === 'uyku') basa(); else { if (FAZ[f] === 'yut') s.s = ss; faz(FAZ[f], true); } s.ft = ft; } s.hiz = hiz; s.ser = ser; const u = ss + hiz * .05 - s.s; s.s += Math.abs(u) > 3 ? u : u * .25; } }
      if (o.y === 1) tak(i, true, +o.t || T.TAKILI); if (o.f === 1) kurtul(i, true); if (say(o.k) && s.takili >= 0) s.kur = kis(o.k, 0, 1); if (o.c === 1 && s.takili >= 0 && yerel(s.takili)) kurtul(s.takili);
      if (o.h === 1 && !(d.hapsu >= .5)) { d.hapsu = 1; basa(); }
    },
    hepsi() { const l = duvar.flatMap(w => w.iz); for (let k = 0; k < l.length; k += 80) K.yolla({ s: l.slice(k, k + 80) }); if (d.hapsu >= .5) K.yolla({ h: 1 }); for (const t of tav) if (t.sock >= 0 && yerel(t.sock)) K.yolla({ m: [t.no, t.sock] }); yollaTop(true); },
    poz(i, x) { if (s.takili === i || ucur[i] || tasi[i]) { x.anim = 'fall'; x.grounded = false; x.expression = ucur[i] ? 'happy' : 'scared'; } else if ((s.faz === 'kos' || s.faz === 'topla' || yapisik(i).length > 2) && (!x.expression || x.expression === 'normal')) x.expression = 'scared'; },
    ciz(dt) {
      cubuk(); if (!G) return; const t = D.t;
      for (const b of tav) {
        const o = { p: [...b.p], yaw: b.yaw, uyu: b.uyu, ez: 0 };
        if (b.sock >= 0) { const k = c[b.sock], l = yapisik(b.sock).indexOf(b), a = l * 2.4 + k.yaw, y = .02 + (l * .17) % .6; o.p = [k.p[0] + Math.sin(a) * .3, k.p[1] + y, k.p[2] + Math.cos(a) * .3]; o.yaw = a; o.boy = .56; o.eg = .25 * Math.sin(t * 9 + l); o.on = -.35; o.ez = .08 * Math.sin(t * 13 + l * 2); }
        else if (b.ag && s.faz === 'topla') { const k = kis((s.ft - b.r * .9) / 1.5, 0, 1), e = k * k; G.yuzey(b.no, q, s.p, Math.max(.4, s.r), o); const h = o.p; o.p = [0, 1, 2].map(n => b.ag[n] + (h[n] - b.ag[n]) * e); o.p[1] += Math.sin(Math.PI * e) * 3; if (k < 1) { o.q = null; o.yaw = t * 6 + b.no; } }
        else if (b.ag && (s.faz === 'kos' || s.faz === 'yut')) { G.yuzey(b.no, q, s.p, s.r, o); o.boy = s.faz === 'yut' ? kis(s.r / T.R, 0, 1) : 1.05; o.ez = .06 * Math.sin(t * 15 + b.no); }
        else if (b.ag) o.boy = 0;
        else if (b.uyu) { o.ez = .1; o.eg = .05 * Math.sin(t * 46 + b.no); } else if (b.p[1] > 0) o.on = -.4; else { b.zip += dt * (b.hz > 0 ? 4 + b.hz * 2.4 : 2.2); if (b.hz > 0) { const f = Math.abs(Math.sin(b.zip)); o.p[1] += f * (.12 + b.hz * .07); o.ez = .2 * (1 - f) - .1 * f; o.on = .18 * Math.cos(b.zip * 2); } else o.ez = .045 * Math.sin(b.zip); }
        G.tavsan(b.no, o);
      }
      if (['topla', 'kos', 'yut'].includes(s.faz)) G.top(s.p, s.r, q); else G.top(s.p, 0, q); if (robotO) robotO.scale.set(1 + (s.sis - 1) * .7, s.sis, 1 + (s.sis - 1) * .7);
      const kam = K.kam?.()?.[K.mod() === 'local' ? 0 : K.aktif()]?.k, a = c[K.mod() === 'local' ? 0 : K.aktif()].p, H = K.renderer?.domElement?.height || 700; G.ciz(dt, t, a, kam ? H / 2 / Math.tan(kam.fov * Math.PI / 360) : 500);
    },
    kamera(k, i) { // top çorabın dibine gelince kamera içine girmez
      if (!(s.r > .5) || !G) return; const a = k.k.position, X = a.x - s.p[0], Y = a.y - s.p[1], Z = a.z - s.p[2], l = boy(X, Y, Z) || 1, R = s.r * 1.2 + .5; if (l >= R) return; const b = c[i].p; let ux = X / l + (b[0] - s.p[0]) * .15, uy = Math.abs(Y / l) + .7, uz = Z / l + (b[2] - s.p[2]) * .15; const n = boy(ux, uy, uz); a.set(s.p[0] + ux / n * R, s.p[1] + uy / n * R, s.p[2] + uz / n * R); k.k.lookAt(b[0], b[1] + .8, b[2]);
    },
    kovala: () => s.faz === 'kos' || s.faz === 'yut' ? 1 : s.faz === 'topla' ? .7 : 0,
    bitti() { gur?.set?.({ volume: 0 }); }, at() { gur?.stop?.(); kap?.remove(); G?.dispose(); },
  };
  if (K.dene) globalThis.__toz = O; return O;
}
