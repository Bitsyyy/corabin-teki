// Oyuncunun kamerası: çorabın arkasında döner, eşyanın içine girmez, tek karede sıçramaz.
// Başka parçalar q.k'yi (three kamerası) kamera kancasında değiştirebilir; ışın ve yanas onlar için de dışarı verilir.
import * as THREE from 'three'; import { mesafe, NRM } from './fizik.js';
const kis = (v, a, b) => v < a ? a : v > b ? b : v, yum = (h, dt) => 1 - Math.exp(-dt * h), aci = a => Math.atan2(Math.sin(a), Math.cos(a));
export const FOV = 58;
const YATAY = Math.tan(32 * Math.PI / 180), DEG = 180 / Math.PI; // bölünmüş ekranda en az 64 derece yatay görüş
const DUVAR = .75;                // bakılan noktanın duvardan açıklığı
const TAB = .42;                  // Tab ile öteki çoraba süzülme süresi
const UST = .42;                  // çorap kadrajda kalsın diye bakışın çoraptan en çok ayrıldığı açı
const KACIS = [[0, 0], [0, -.3], [0, -.6], [0, -.95], [0, -1.25], [.4, -.1], [-.4, -.1], [.6, -.5], [-.6, -.5], [0, .25], [1, -.5], [-1, -.5]]; // arkası kapalıyken denenen sapmalar: yana, yukarı

export const kamera = () => ({ k: new THREE.PerspectiveCamera(FOV, 1, .08, 400), yaw: 0, pit: -.33, u: 5.4, uz: 5.4, p: new THREE.Vector3(), sar: 0, giris: 0, dy: 0, dp: 0, hy: 0, hp: 0, ek: 0, bek: 0, yh: 0, eskiYaw: null, eskiB: null, gor: [true, true], ince: false, gec: null, it: [0, 0] });

const yonu = (yaw, pt, v) => { const c = Math.cos(pt); return v.set(-Math.sin(yaw) * c, -Math.sin(pt), -Math.cos(yaw) * c); };
const acik = (D, ax, ay, az, bx, by, bz) => { const x = bx - ax, y = by - ay, z = bz - az, n = Math.max(1, Math.ceil(Math.hypot(x, y, z) / .14)); for (let i = 1; i < n; i++) { const f = i / n; if (D.dolu(ax + x * f, ay + y * f, az + z * f, .01, true)) return false; } return true; };
// o noktasından y yönünde en çok bit kadar geri çekilince kameranın durabileceği uzaklık.
// Araya giren şey inceyse (ip, direk, mandal) ve çorabın çoğu görünüyorsa kamera yaklaşmaz. az: kaç noktanın görünmesi yeter, g: çorabın başı
export function isin(D, o, y, bit, az = 4, g = o) {
  let u = 0; for (; u < bit; u += .12) if (D.dolu(o.x + y.x * u, o.y + y.y * u, o.z + y.z * u, Math.min(.2, .1 + u * .2), true)) break; if (u >= bit) return bit; let kalin = 0; if (az < 6) for (let w = u; w < bit; w += .12) if (D.dolu(o.x + y.x * w, o.y + y.y * w, o.z + y.z * w, .1, true)) kalin += .12; u = Math.max(.02, u - .1);
  if (az > 5 || kalin > .9) return u; const X = o.x + y.x * bit, Y = o.y + y.y * bit, Z = o.z + y.z * bit; if (D.dolu(X, Y, Z, .22, true)) return u;
  const l = Math.hypot(y.x, y.z) || 1, sx = y.z / l * .34, sz = -y.x / l * .34; let n = 0; for (const [a, h] of [[0, 0], [1, -.15], [-1, -.15], [0, -.45], [0, .2]]) if (acik(D, X, Y, Z, g.x + sx * a, g.y + h, g.z + sz * a)) n++; return n >= az ? bit : u;
}
// Uzaklığı yumuşak değiştirir: yaklaşırken hızlı, uzaklaşırken yavaş; aradaki eşyanın içinde durmaz
export function yanas(D, o, y, u, hed, dt, hizli = 16) {
  if (hed >= u) { let v = u + (hed - u) * yum(4.5, dt); for (; v < hed && D.dolu(o.x + y.x * v, o.y + y.y * v, o.z + y.z * v, .12, true); v += .1); return Math.min(hed, v); } let v = hed + (u - hed) * Math.exp(-dt * hizli); for (; v > hed && D.dolu(o.x + y.x * v, o.y + y.y * v, o.z + y.z * v, .14, true); v -= .1); return Math.max(hed, v);
}

const _h = new THREE.Vector3(), _o = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _i = new THREE.Vector3(), _q = new THREE.Quaternion();
export function kameraAdim(B, q, i, dt, en) {
  const b = B.c[i], D = B.D, k = q.k, v = b.v, nisan = b.sapan > 0;
  const h = _h.set(b.p[0], b.p[1] + .95 + (nisan ? .35 : 0), b.p[2]); for (let n = 0; n < 5 && D.dolu(h.x, h.y, h.z, .15, true); n++) h.y -= .13;
  // çorap ışınlandıysa (kayıt yeri) kamera uçmaz, orada yeniden kurulur
  const onceki = B.kamSon, tab = B.mod === 'solo' && onceki && onceki !== q, isinla = !q.eskiB || Math.hypot(b.p[0] - q.eskiB[0], b.p[1] - q.eskiB[1], b.p[2] - q.eskiB[2]) > (Math.abs(aci(q.yaw - (q.eskiYaw ?? q.yaw))) > .8 ? 1 : 4); q.eskiB = [...b.p];
  if (tab || isinla) { q.p.copy(h); q.dy = q.dp = q.hy = q.hp = q.ek = q.yh = 0; q.eskiYaw = q.yaw; q.bek = 0; if (isinla && !tab) { q.pit = Math.min(q.pit, -.2); q.gec = null; } }
  if (tab || isinla) { q.kh = null; q.ku = undefined; } if (tab) { q.kv = onceki.kv; q.kal = onceki.kal; q.don = 0; }
  if (tab) q.gec = { t: 0, p: onceki.k.position.clone(), r: onceki.k.quaternion.clone(), y: null }; B.kamSon = q;
  { const a = yum(16, dt), hizY = b.yer ? 9 : 13 + Math.max(0, -v[1] - 6) * .9; q.p.x += (h.x - q.p.x) * a; q.p.z += (h.z - q.p.z) * a; q.p.y += (h.y - q.p.y) * yum(hizY, dt); }
  if (dt > 0) { const f = aci(q.yaw - (q.eskiYaw ?? q.yaw)) / dt; q.yh += (kis(f, -4, 4) - q.yh) * yum(12, dt); q.eskiYaw = q.yaw; }

  // duvar dibinde bakılan nokta duvardan açılır: kameraya arkada yer kalır
  { let X = 0, Z = 0; for (let n = 0; n < 2; n++) { const c = D.dolu(h.x + X, h.y, h.z + Z, DUVAR, true); if (!c) break; const d = DUVAR - mesafe(c, h.x + X, h.y, h.z + Z); if (Math.abs(NRM[1]) > .7) break; X += NRM[0] * d; Z += NRM[2] * d; } if ((X || Z) && (Math.hypot(X, Z) > .7 || D.dolu(h.x + X, h.y, h.z + Z, .3, true) || !acik(D, h.x, h.y, h.z, h.x + X, h.y, h.z + Z))) X = Z = 0; const a = tab || isinla ? 1 : yum(7, dt); q.it[0] += (X - q.it[0]) * a; q.it[1] += (Z - q.it[1]) * a; }
  // bakılan nokta eşyanın içinde kalmasın: çoraptan ona giderken son boş yer
  const o = _o.copy(q.p); o.x += q.it[0]; o.z += q.it[1]; _z.copy(o); if (D.dolu(o.x, o.y, o.z, .11, true)) { let f = .85; for (; f > 0; f -= .15) { o.lerpVectors(h, _z, f); if (!D.dolu(o.x, o.y, o.z, .11, true)) break; } if (f <= 0) o.copy(h); }

  // yukarı bakınca kamera yere girmesin: konumu alçakta kalır, bakış yükselir
  const pit = q.pit > -.05 ? -.05 + (q.pit + .05) * .2 : q.pit, us = kis(q.pit - pit, 0, UST), egim = dp => kis(pit + dp, -1.5, 1.1);

  // sapma: arkası kapalıysa yukarı ya da yana. Nişan alırken yana sapmaz, ekranın ortası atılan yöndür
  if ((q.bek -= dt) <= 0) { q.bek = .066; const bit = Math.min(q.uz, 4.2); let iyi = -9, ay = 0, ap = 0; for (const [y, a] of KACIS) { if (nisan && y) continue; const u = isin(D, o, yonu(q.yaw + y, egim(a), _y), bit, 4, h), s = u - Math.abs(y) * 1.9 - Math.abs(a) * .7 + (y === q.hy && a === q.hp ? .45 : 0); if (s > iyi) { iyi = s; ay = y; ap = a; } if (!y && !a && u >= bit && !q.hy && !q.hp) break; } q.hy = ay; q.hp = ap; if (tab || isinla) { q.dy = ay; q.dp = ap; } }
  q.dp += (q.hp - q.dp) * yum(4.5, dt); if (nisan) { q.hy = 0; q.dy *= 1 - yum(5, dt); } else { q.dy += (q.hy - q.dy) * yum(4.5, dt); const yuru = b.yer && Math.hypot(v[0], v[2]) > 1; if (yuru && q.dy) { const f = q.dy * yum(2.5, dt); q.yaw += f; q.eskiYaw += f; q.dy -= f; q.hy = Math.abs(q.dy) < .06 ? 0 : q.hy; } } // yürürken sapma oyuncunun yönüne işlenir: W hep ekranda ileri

  // uzaklık: lastik gerildikçe ve nişan alırken geri
  const nis = B.nis?.[i], hedV = nisan && nis?.boy > .5 ? nis.hedef : null; let span = 0; if (hedV) { const X = hedV.x - k.position.x, Z = hedV.z - k.position.z, m = Math.hypot(X, Z); span = Math.atan2(hedV.y - k.position.y, Math.max(m, .5)) - egim(q.dp); }
  const hed = nisan ? 6.6 + kis((span - .84) * 4, 0, 2.4) : 5.2 + kis((b.mes || 0) - 4, 0, 6) * .22; q.uz += (hed - q.uz) * yum(4, dt);
  const pt = egim(q.dp), yon = yonu(q.yaw + q.dy, pt, _y), u0 = isin(D, o, yon, q.uz, q.ince ? 3 : 4, h); q.ince = u0 >= q.uz; let u = u0;
  if (dt > 0 && u0 > 1) { _z.set(o.x + kis(v[0], -8, 8) * .2, o.y, o.z + kis(v[2], -8, 8) * .2); if (!D.dolu(_z.x, _z.y, _z.z, .2, true)) u = Math.min(u, isin(D, _z, yonu(q.yaw + q.dy + q.yh * .2, pt, _i), q.uz) + .3); } // az sonra çarpacağı duvara şimdiden yaklaşmaya başlar
  q.u = tab || isinla ? u0 : yanas(D, o, yon, Math.min(q.u, 14), u, dt, u0 < q.u - .05 ? 16 : 8);

  // bakış: çorapla ineceği yer aynı kadrajda; tepeden bakarken ileriyi, hızlı düşerken aşağıyı gösterir
  const tepe = kis((-.35 - q.dp) * .6, 0, UST), ek = hedV ? kis(Math.max(span / 2, tepe), -.3, UST) : Math.max(us, tepe) - (b.yer || b.tut ? 0 : kis((-v[1] - 9) * .025, 0, .28)); q.ek += (ek - q.ek) * yum(isinla ? 1e3 : 6, dt);
  k.position.copy(o).addScaledVector(yon, q.u); yonu(q.yaw + q.dy, kis(pt + q.ek, -1.45, 1.35), _z); k.lookAt(_i.copy(k.position).addScaledVector(_z, -3));

  if (q.sar > 0) { q.sar = Math.max(0, q.sar - dt); const s = q.sar * .25, X = Math.sin(B.sure * 71) * s, Y = Math.sin(B.sure * 93) * s; if (!D.dolu(k.position.x + X, k.position.y + Y, k.position.z, .1, true)) { k.position.x += X; k.position.y += Y; } }
  if (q.giris > 0) { // açılış kadrajı: yavaşça yaklaşır; oyuncunun kamerası ters yöne bakıyorsa keser, değilse süzülür
    const n = B.m.intro; q.giris -= dt; if (Math.hypot(v[0], v[2]) > 1) q.giris = Math.min(q.giris, .6);
    _q.copy(k.quaternion); _h.copy(k.position); k.position.set(...n.p).lerp(_i.set(...n.look), .22 * (1 - q.giris / 3)); k.lookAt(_i); const ters = _q.angleTo(k.quaternion) > 1.7, t = ters ? 1 : kis(q.giris / 1.8, 0, 1), e = t * t * (3 - 2 * t);
    if (!ters) { const son = k.quaternion.clone(); k.position.lerpVectors(_h, k.position.clone(), e); k.quaternion.slerpQuaternions(_q, son, e); }
  }
  const f = (en < 1.1 ? Math.max(FOV, 2 * Math.atan(YATAY / en) * DEG) : FOV) + (b.ucus > 0 ? 9 : 0); if (isinla) k.fov = f; k.fov += (f - k.fov) * yum(6, dt); k.aspect = en; k.updateProjectionMatrix();
}

// Parçaların kamera kancasından sonra: Tab geçişi en son poza uygulanır (kovalamacada da çalışır), kameranın dibindeki çorap gizlenir
export function kameraSon(B, q, dt) {
  if (q.gec) gecis(B.D, q, dt); const a = q.k.position; // eşikte yanıp sönmesin diye gizlenme ve görünme uzaklığı ayrı
  B.c.forEach((c, i) => { const y = kis(a.y, c.p[1] + .1, c.p[1] + .95), d = Math.hypot(a.x - c.p[0], a.y - y, a.z - c.p[2]); q.gor[i] = q.giris > 0 || d > (q.gor[i] ? .72 : .9); });
}
function gecis(D, q, dt) { // eski yerden yenisine süzülür; düz yol kapalıysa üstünden ya da altından dolanır
  const G = q.gec, k = q.k, a = k.position;
  if (G.y === null) { G.y = -1; for (const y of [0, 2, 4, -1.5]) { const X = (G.p.x + a.x) / 2, Y = (G.p.y + a.y) / 2 + y, Z = (G.p.z + a.z) / 2; if (acik(D, G.p.x, G.p.y, G.p.z, X, Y, Z) && acik(D, X, Y, Z, a.x, a.y, a.z)) { G.y = y; break; } }
    if (G.y === -1) { G.y = 0; _i.copy(G.p).sub(a); const l = _i.length() || 1; let m = 0; for (; m < Math.min(3, l) && !D.dolu(a.x + _i.x / l * (m + .2), a.y + _i.y / l * (m + .2), a.z + _i.z / l * (m + .2), .2, true); m += .2); G.p.copy(a).addScaledVector(_i, m / l); G.r.slerp(k.quaternion, .7); G.t = TAB * .25; } } // arada kalın bir şey varsa içinden geçmez: yeni çorabın yanına kesip oraya yerleşir
  const e = kis((G.t += dt) / TAB, 0, 1), f = e * e * (3 - 2 * e); _i.lerpVectors(G.p, a, f); _i.y += G.y * 4 * f * (1 - f); k.position.copy(_i); _q.copy(k.quaternion); k.quaternion.slerpQuaternions(G.r, _q, f); if (e >= 1) q.gec = null;
  k.updateMatrixWorld();
}
