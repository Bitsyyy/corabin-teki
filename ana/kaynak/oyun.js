import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { S, Dunya, yeniCorap, bosTus, adim, konum, sapanHiz, animAdi, tutYer, capali, mesafe, NRM } from './fizik.js';
import { Tuslar, kolSayisi } from './tus.js';
import { Ag } from './ag.js';
import { eklerKur } from './ekler.js'; import { lastikYap } from './lastik.js'; import { Ip } from './ip.js';
import { harita, createSock, KARAKTERLER, createUI, createAudio, yukle, SES_TABAN } from './parcalar.js';

const kis = (v, a, b) => v < a ? a : v > b ? b : v, V = a => new THREE.Vector3(a[0], a[1], a[2]);
export const BOLUM = ['camasir-odasi', 'camasir-ipi', 'yatak-alti', 'cekmece'], MUZIK = { 'camasir-odasi': 'laundry', 'camasir-ipi': 'clothesline', 'yatak-alti': 'underbed', cekmece: 'drawer' };
const kok = document.body, renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; kok.prepend(renderer.domElement); renderer.domElement.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block';
const eklenti = { GLTFLoader, MeshoptDecoder, mergeGeometries, RoundedBoxGeometry };
let ayar = { music: .7, sfx: .9, ambience: .7, sensitivity: 1, invertY: false, quality: 'high', shake: true }, W = 1, H = 1;
function boyut() { W = innerWidth; H = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, ayar.quality === 'high' ? 2 : ayar.quality === 'mid' ? 1.25 : .8)); renderer.setSize(W, H, false); } addEventListener('resize', boyut);

const ses = createAudio ? createAudio() : { load: async () => {}, unlock() {}, play() {}, loop: () => ({ set() {}, stop() {} }), music() {}, setState() {}, setListener() {}, setVolume() {}, dispose() {} };
for (const o of ['pointerdown', 'keydown']) addEventListener(o, () => ses.unlock(), { once: true });

const tus = new Tuslar(renderer.domElement);
let B = null; // oynanan bölüm: { ad, mod, m, D, sahne, c:[2], k:[2], aktif, ... }
let duruyor = false, yukleniyor = 0;

// ---------- bölüm kurma
async function basla({ chapter, mode, tur }, uzaktan = false) {
  const sira = ++yukleniyor; bitir(); ui.loading?.(0.02); if (mode === 'online' && !uzaktan) { if (!ag.ev) return; tur = ++ag.tur; ag.yolla({ t: 'basla', b: chapter, r: tur }); } if (uzaktan) ag.fark = null; if (mode === 'online') ag.bekle = performance.now() + 30000; // yüklenirken sayfa donar, ortak bu sürede koptu sayılmaz
  const yapici = harita(chapter), m = await yapici(THREE, { yukle, eklenti, renderer, quality: ayar.quality, ilerleme: v => sira === yukleniyor && ui.loading?.(.05 + .8 * v) });
  if (sira !== yukleniyor) return m.dispose?.();
  const sahne = new THREE.Scene(); sahne.add(m.group); const e = m.env || {}; if (!e.environment && e.makeEnvironment) { const r = e.makeEnvironment(renderer); e.environment = r?.texture || r; } sahne.background = e.background || null; sahne.fog = e.fog || null; if (e.environment) { sahne.environment = e.environment; sahne.environmentIntensity = e.environmentIntensity ?? 1; } renderer.toneMappingExposure = e.exposure ?? 1;
  if (m.sun) { if (!m.sun.parent) sahne.add(m.sun); if (!m.sun.target.parent) sahne.add(m.sun.target); m.sun.castShadow = ayar.quality !== 'low'; m.sun.shadow.mapSize.setScalar(ayar.quality === 'high' ? 2048 : 1024); const c = m.sun.shadow.camera; if (c.right === 5 && c.left === -5) Object.assign(c, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 70 }); c.updateProjectionMatrix(); if (!m.sun.shadow.bias) { m.sun.shadow.bias = -4e-4; m.sun.shadow.normalBias = .03; } }
  const sec = secim(), k = [0, 1].map(i => { const s = createSock(THREE, { ...sec[i], tek: i ? 'sag' : 'sol', fur: ayar.quality !== 'low' }); sahne.add(s.group); return s; });
  const c = [yeniCorap(), yeniCorap()], lastik = lastikYap(THREE), yol = new Ip(); sahne.add(lastik.o); c.forEach((b, i) => { b.no = i; b.ip = yol; });
  const D = new Dunya(m); D.t = mode === 'online' ? ag.zaman() : 0;
  B = { ad: chapter, mod: mode, tur, m, D, sahne, c, k, lastik, yol, aktif: mode === 'online' ? (ag.ev ? 0 : 1) : 0, sure: 0, dusus: 0, top: new Set(), cp: 0, bitti: 0, birik: 0, kam: [kamera(), kamera()], nis: nisan(sahne), ip: ipucu(sahne), don: [], ses: [], uzakT: 0, uz: null, adimS: [0, 0] };
  surumY.style.display = 'none'; c.forEach((b, i) => { const s = m.spawns[i] || m.spawns[0]; konum(b, s.p, s.yaw); }); B.kam.forEach((q, i) => { q.yaw = m.spawns[i]?.yaw ?? m.spawns[0].yaw ?? 0; q.p.copy(V(c[i].p)); });
  for (const l of m.loops || m.sesler || []) { const n = l.name || l.id; if (['tente', 'yay', 'cekmece'].includes(n)) continue; try { B.ses.push(ses.loop(n, { pos: l.p })); } catch { /* bilinmeyen ses */ } } try { B.ses.push(ses.loop('room', {})); } catch { /* */ } B.gerS = ses.loop('elastic_stretch', {}); B.gerS?.set?.({ tension: 0, volume: 0 }); ses.music(MUZIK[chapter] || 'laundry');
  B.ek = eklerKur({ THREE, eklenti, renderer, sahne, m, D, c, k, lastik, yol, ses, ui, ad: chapter, mod: () => B?.mod, aktif: () => B?.aktif, kuran: () => B?.mod !== 'online' || !!ag.ev, yolla: x => { if (B?.mod === 'online') oyunYolla({ t: 'ek', ...x }); }, olay: (i, a) => olay(c[i], i, a), don: () => noktayaDon(), cp: () => B?.cp, ayar: () => ayar, kam: () => B?.kam, dene: SINAMA }, SINAMA && window.__ekler || undefined);
  while (m.checkpoints?.[B.cp] && kutuda(m.checkpoints[B.cp], m.spawns[0].p)) B.cp++; B.kam.forEach(q => { q.k.far = m.env?.far || 400; q.k.updateProjectionMatrix(); }); if (m.intro) B.kam.forEach(q => { q.giris = 3; }); ui.runStart?.({ chapter, mode, map: m, scene: sahne, elastic: lastik, found: B.top }); renderer.compile?.(sahne, B.kam[0].k); duruyor = false; ui.loading?.(1); tus.ac(true); if (uzaktan) ag.yolla({ t: 'hazir', r: tur });
}
function bitir() { if (!B) return; B.ek?.at(); surumY.style.display = ''; for (const s of B.ses) s?.stop?.(); B.gerS?.stop?.(); B.k.forEach(k => k.dispose()); B.lastik.dispose(); B.m.dispose?.(); B = null; tus.ac(false); }
const secim = () => { const s = ui.selection || [], v = i => { const K = KARAKTERLER[i % KARAKTERLER.length]; return { karakter: K.k, renk: K.renk?.[i % (K.renk?.length || 1)] }; }; if (B0.online && ag.sec) { const b = s[0] || v(0), o = ag.sec; return ag.ev ? [b, o] : [o, b]; } return [s[0] || v(0), s[1] || v(1)]; };
const B0 = { online: false }, SINAMA = new URLSearchParams(location.search).has('dene');

// menüde sürüm numarası: iki kişi karşılaştırabilsin
const surumY = document.createElement('div'); surumY.textContent = 'Sürüm ' + SURUM; surumY.style.cssText = 'position:fixed;right:14px;top:10px;z-index:50;font:600 13px system-ui;color:#fff3d6;opacity:.75;text-shadow:0 1px 3px #000a;pointer-events:none'; document.body.append(surumY);

// ---------- çevrimiçi
const ag = new Ag({
  saat: () => B ? B.D.t : 0, saatGeldi(s) { if (B?.mod === 'online' && !ag.ev) { const f = s - B.D.t; if (Math.abs(f) > .08) B.D.t = s; else B.D.t += f * .25; } },
  katildi() { B0.online = true; ag.yolla({ t: 'merhaba', v: SURUM, s: ui.selection?.[0] }); ui.partner?.('joined'); if (B?.mod === 'online') ag.yolla({ t: 'basla', b: B.ad, r: B.tur }); },
  gitti() { ag.sec = null; ui.partner?.('left'); if (B?.mod === 'online') { ui.toast?.('Ortağın bağlantısı koptu. Çorabı sende, Tab ile geçebilirsin.'); B.mod = 'solo'; B.c[1 - B.aktif].uz = false; } B0.online = false; },
  surumFarkli(v) { ui.toast?.(`Sürümleriniz farklı: sende ${SURUM}, ortağında ${v ?? 'daha eski biri'}. İkiniz de oyunu kapatıp en yeni sürümle açın.`); },
  mesaj(m) {
    if (m.t === 'surum') return this.surumFarkli(m.v);
    if (m.t === 'merhaba') { ag.sec = m.s; if (!ag.ev) { B0.online = true; ag.yolla({ t: 'merhaba', v: SURUM, s: ui.selection?.[0] }); ui.partner?.('joined'); } }
    else if (m.t === 'basla' && !ag.ev && BOLUM.includes(m.b)) basla({ chapter: m.b, mode: 'online', tur: m.r }, true);
    else if (m.t === 'cik' && !ag.ev) { yukleniyor++; bitir(); ui.show?.('lobby'); }
    else if (!B || B.mod !== 'online' || m.r !== B.tur) return; // önceki bölümden kalan ileti
    else if (m.t === 'hazir') { if (B.cp) oyunYolla({ t: 'cp', n: B.cp }); if (B.bitti) oyunYolla({ t: 'bitti' }); B.ek.hepsi(); }
    else if (m.t === 'd') uzakAl(m.d); else if (m.t === 'ek') B.ek?.al(m);
    else if (m.t === 'o') for (const x of m.o) olay(B.c[1 - B.aktif], 1 - B.aktif, x, true);
    else if (m.t === 'cp') cpKur(m.n, true); else if (m.t === 'bitti') kazan(true); else if (m.t === 'don') noktayaDon(true);
  },
});
ag.tur = 0; const oyunYolla = m => ag.yolla({ ...m, r: B.tur });
ag.zaman = () => ag.ev || ag.fark == null ? 0 : ag.fark;
function yollaDurum() { const b = B.c[B.aktif], y = v => Math.round(v * 1000) / 1000; oyunYolla({ t: 'd', d: [b.p.map(y), b.v.map(y), y(b.yaw), y(b.w), (b.yer ? 1 : 0) | (b.tut ? 2 : 0) | (b.tut?.g ? 4 : 0) | (b.topla ? 8 : 0) | (b.sers ? 16 : 0) | (b.ucus > 0 ? 32 : 0), y(b.sapan), b.tut?.g ? b.tut.g.id : 0, y(b.tut?.s || 0), B.sira = (B.sira || 0) + 1, b.uzan ? b.uzan.g.id : 0, y(b.uzan?.s || 0)] }); }
function uzakAl(d) { const b = B.c[1 - B.aktif]; if (!Array.isArray(d) || d[8] <= (B.uzS || 0)) return; B.uzS = d[8]; if (B.uzDon) { const q = B.uzDon.p; if (performance.now() < B.uzDon.t && Math.hypot(d[0][0] - q[0], d[0][1] - q[1], d[0][2] - q[2]) > 4) return; B.uzDon = null; } /* dönüşten önce yola çıkmış eski konum lastiği geremez */ b.uz = true; B.uz = { p: d[0], v: d[1], t: performance.now() }; b.v = d[1]; b.yawH = d[2]; b.w = d[3]; const f = d[4]; b.yer = !!(f & 1); const g = f & 4 ? B.D.G.find(x => x.id === d[6]) : null; b.tut = f & 2 ? { g, s: d[7] } : null; b.topla = f & 8 ? .5 : 0; b.sers = f & 16 ? .2 : 0; b.ucus = f & 32 ? .5 : 0; b.sapan = d[5]; const uz = d[9] ? B.D.G.find(x => x.id === d[9]) : null; b.uzan = uz ? { g: uz, s: d[10] } : null; }
function uzakAdim(b, dt) { const u = B.uz; if (!u) return; const e = Math.min(.18, (performance.now() - u.t) / 1000 + ag.rtt / 2000), h = [0, 1, 2].map(i => u.p[i] + u.v[i] * e - (i === 1 && !b.yer && !b.tut && !b.topla ? S.G * e * e / 2 : 0)), m = Math.hypot(h[0] - b.p[0], h[1] - b.p[1], h[2] - b.p[2]), k = m > 6 ? 1 : 1 - Math.exp(-dt * 18); for (let i = 0; i < 3; i++) b.p[i] += (h[i] - b.p[i]) * k; const f = Math.atan2(Math.sin(b.yawH - b.yaw), Math.cos(b.yawH - b.yaw)); b.yaw += f * Math.min(1, dt * 14); const o = B.c[B.aktif]; b.mes = Math.hypot(o.p[0] - b.p[0], o.p[1] - b.p[1], o.p[2] - b.p[2]); b.kon = Math.max(0, b.kon - dt); }

// ---------- bölüm akışı
function cpKur(n, sessiz) { if (!B || n <= B.cp) return; B.cp = n; B.yerde = false; B.ek?.cp(n); ses.play('checkpoint', {}); ui.checkpoint?.(); if (!sessiz) oyunYolla({ t: 'cp', n }); }
const dogus = i => { const s = B.cp ? B.m.checkpoints[B.cp - 1].spawns : B.m.spawns; return s[i] || s[0]; };
function dogur(i) { const b = B.c[i], s = dogus(i); konum(b, s.p, s.yaw); b.dus = 0; b.w *= .5; B.kam[i].yaw = s.yaw ?? B.kam[i].yaw; ses.play('respawn', { pos: s.p }); }
const CEZA = 5; // düşmenin bedeli: saate eklenen saniye
function dusus() { if (B.bitti) return; B.dusus++; B.sure += CEZA; ui.toast?.(`Düştün! +${CEZA} saniye`); }
// geri dönmek de düşüştür; yere düştükten sonra dönülürse ikinci kez sayılmaz
function noktayaDon(uzaktan) { if (!B || B.bitti) return; if (!B.yerde) dusus(); B.yerde = false; B.ek.don(); B.c.forEach((b, i) => { if (!b.uz) return dogur(i); const d = dogus(i); konum(b, d.p, d.yaw); B.uz = null; B.uzDon = { p: d.p, t: performance.now() + 900 }; }); if (!uzaktan) oyunYolla({ t: 'don' }); }
function kazan(uzaktan) { if (!B || B.bitti) return; B.bitti = .001; B.ek.bitti(); B.c.forEach(b => { b.kazandi = true; }); if (!uzaktan) oyunYolla({ t: 'bitti' }); }
const kutuda = (z, p) => Math.abs(p[0] - z.c[0]) <= z.h[0] + .2 && Math.abs(p[1] + .5 - z.c[1]) <= z.h[1] + .5 && Math.abs(p[2] - z.c[2]) <= z.h[2] + .2;

const SESLER = { zipla: ['jump', .6], tuttu: ['grab', .8], birakti: ['release', .5], topla: ['release', .7], vardi: ['grab', .7], islandi: ['get_wet', 1], kurudu: ['get_dry', 1], carpti: ['sock_scared', .9], carpma: ['land_hard', .7], yay: ['twang', .9], dustu: ['fall_out', .9], germe: ['sock_effort', .6] };
function olay(b, i, a, uzaktan) {
  const pos = b.p; if (a === 'firladi') { ses.play(b.w > .5 ? 'launch_wet' : 'launch_dry', { pos }); ses.play('twang', { pos, rate: 1 - b.w * .3 }); B.lastik.cal(1.3); if (Math.random() < .5) ses.play('sock_happy', { pos, volume: .7 }); B.kam[i].sar = ayar.shake ? .25 : 0; toz(b.p, 8); }
  else if (a === 'kondu') { ses.play(b.w > .5 ? 'land_wet' : b.konH > 11 ? 'land_hard' : 'land_soft', { pos, volume: kis((b.konH || 6) / 14, .25, 1) }); if (b.konH > 7) toz(b.p, 5); }
  else if (SESLER[a]) ses.play(SESLER[a][0], { pos, volume: SESLER[a][1] });
  B.ek.olay(i, a, uzaktan); if (a === 'dustu' || a === 'yuvarlandi') dusus(); if (a === 'yuvarlandi') B.yerde = true; if (a === 'dustu' && !uzaktan) dogur(i);
}
// ---------- toz ve su damlası
const parca = []; let pOrtak = null;
function toz(p, n, su) { if (!B) return; for (let i = 0; i < n; i++) { const o = parca.find(x => x.t <= 0) || (parca.length < 90 ? (parca.push({ t: 0 }), parca.at(-1)) : null); if (!o) return; const a = Math.random() * 6.28, r = su ? .4 : 1 + Math.random(); Object.assign(o, { t: su ? .7 : .5, u: su ? .7 : .5, su, x: p[0] + Math.cos(a) * .15, y: p[1] + (su ? .2 + Math.random() * .6 : .08), z: p[2] + Math.sin(a) * .15, vx: Math.cos(a) * r, vy: su ? .5 : .7 + Math.random(), vz: Math.sin(a) * r }); } }
function parcaCiz(dt) {
  if (!pOrtak) { pOrtak = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ roughness: .6, transparent: true, opacity: .8 }), 90); pOrtak.frustumCulled = false; pOrtak.setColorAt(0, new THREE.Color()); } if (pOrtak.parent !== B.sahne) B.sahne.add(pOrtak);
  const m = new THREE.Matrix4(), c = new THREE.Color(); let n = 0; for (const o of parca) if (o.t > 0) { o.t -= dt; o.vy -= (o.su ? 14 : 1) * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; const k = Math.max(0, o.t / o.u), s = o.su ? .035 : .16 * Math.sin(k * Math.PI) + .01; m.makeScale(s, s * (o.su ? 1.6 : 1), s).setPosition(o.x, o.y, o.z); pOrtak.setMatrixAt(n, m); pOrtak.setColorAt(n++, c.set(o.su ? '#7cc8ff' : '#f3ece0')); } pOrtak.count = n; pOrtak.instanceMatrix.needsUpdate = pOrtak.instanceColor.needsUpdate = true;
}

// ---------- nişan yolu ve tutunma halkası
function nisan(sahne) { const o = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .95, toneMapped: false }), 34); o.frustumCulled = false; o.count = 0; o.renderOrder = 5; const h = new THREE.Mesh(new THREE.RingGeometry(.34, .46, 36), new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: .9, side: THREE.DoubleSide, toneMapped: false, depthWrite: false })); h.visible = false; sahne.add(o, h); return { o, h }; }
function nisanCiz(i) {
  const { o, h } = B.nis, b = B.c[i], r = B.c[1 - i], m = new THREE.Matrix4(); if (!b.sapan) { o.count = 0; h.visible = false; return; }
  const v = sapanHiz(b, r, B.g[i].yon, b.sapan), p = [b.p[0], b.p[1] + .05, b.p[2]], dt = 1 / 60; let n = 0, son = false; h.visible = false;
  for (let k = 1; k < 170 && n < 34; k++) { v[1] -= S.G * dt; for (let q = 0; q < 3; q++) p[q] += v[q] * dt; if (Math.hypot(p[0] - r.p[0], p[1] - r.p[1], p[2] - r.p[2]) > S.SINIR) son = true; const c = k > 4 && B.D.dolu(p[0], p[1] + .3, p[2], .28); if (c || son) { if (c && v[1] < 0) { h.visible = true; h.position.set(p[0], p[1] + .06, p[2]); h.rotation.x = -Math.PI / 2; } break; } if (k % 4 === 0) { const s = .085 * (1 - n / 60); m.makeScale(s, s, s).setPosition(p[0], p[1] + .4, p[2]); o.setMatrixAt(n++, m); } }
  o.count = n; o.instanceMatrix.needsUpdate = true; o.material.color.set(b.w > .5 ? '#8fd0ff' : '#ffffff').lerp(new THREE.Color('#ffd23f'), b.sapan);
}
function ipucu(sahne) { const h = new THREE.Mesh(new THREE.TorusGeometry(.42, .045, 10, 36), new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, depthTest: false, toneMapped: false })); h.renderOrder = 6; h.visible = false; sahne.add(h); return h; }

// ---------- kamera
const kamera = () => ({ k: new THREE.PerspectiveCamera(58, 1, .08, 400), yaw: 0, pit: -.33, u: 5.4, uz: 5.4, p: new THREE.Vector3(), sar: 0, giris: 0 });
const KACIS = [[0, 0], [0, -.35], [0, -.75], [0, -1.05], [.35, -.1], [-.35, -.1], [.6, -.4], [-.6, -.4], [0, .3], [1, -.5], [-1, -.5]];
const _g = new THREE.Quaternion(), _h = new THREE.Vector3(), _i = new THREE.Vector3();
function kameraAdim(q, i, dt, en) {
  const b = B.c[i], o = B.c[1 - i], h = new THREE.Vector3(b.p[0], b.p[1] + .95, b.p[2]); if (b.sapan) h.y += .35; for (let k = 0; k < 5 && B.D.dolu(h.x, h.y, h.z, .15, true); k++) h.y -= .13; if (q.p.distanceTo(h) > 25) q.p.copy(h); q.p.x += (h.x - q.p.x) * (1 - Math.exp(-dt * 16)); q.p.z += (h.z - q.p.z) * (1 - Math.exp(-dt * 16)); q.p.y += (h.y - q.p.y) * (1 - Math.exp(-dt * (b.yer ? 9 : 13)));
  const hed = b.sapan ? 6.6 : 5.2 + kis((b.mes || 0) - 4, 0, 6) * .22; q.uz += (hed - q.uz) * (1 - Math.exp(-dt * 4));
  if (B.D.dolu(q.p.x, q.p.y, q.p.z, .12, true)) q.p.lerp(h, .5); if (B.D.dolu(q.p.x, q.p.y, q.p.z, .1, true)) q.p.copy(h); // bakılan nokta eşyanın içinde kalmasın
  // arkası kapalıysa kamera biraz yükselir ya da yana kayar, çorabın dibine girmez
  const olc = (dy, dp, bit) => { const pt = kis(q.pit + dp, -1.35, 1.1), c = Math.cos(pt), x = -Math.sin(q.yaw + dy) * c, y = -Math.sin(pt), z = -Math.cos(q.yaw + dy) * c; let u = .25; for (; u < bit; u += .12) if (B.D.dolu(q.p.x + x * u, q.p.y + y * u, q.p.z + z * u, .2, true)) return Math.max(.25, u - .1); return bit; };
  q.dy ||= 0; q.dp ||= 0; q.hy ||= 0; q.hp ||= 0; if ((q.say = (q.say || 0) + 1) % 4 === 0) { let en = -9; for (const [y, a] of KACIS) { const u = olc(y, a, Math.min(q.uz, 4.2)), k = u - Math.abs(y) * 1.6 - Math.abs(a) * .9 + (y === q.hy && a === q.hp ? .35 : 0); if (k > en) { en = k; q._y = y; q._a = a; } } q.hy = q._y; q.hp = q._a; }
  q.dy += (q.hy - q.dy) * (1 - Math.exp(-dt * 5)); q.dp += (q.hp - q.dp) * (1 - Math.exp(-dt * 5)); const u = olc(q.dy, q.dp, q.uz), pt = kis(q.pit + q.dp, -1.35, 1.1), cy = Math.cos(pt), yon = new THREE.Vector3(-Math.sin(q.yaw + q.dy) * cy, -Math.sin(pt), -Math.cos(q.yaw + q.dy) * cy); q.u = u < q.u ? u : q.u + (u - q.u) * (1 - Math.exp(-dt * 5));
  q.sar = Math.max(0, q.sar - dt); const s = q.sar * .25; q.k.position.copy(q.p).addScaledVector(yon, q.u); q.k.position.x += Math.sin(B.sure * 71) * s; q.k.position.y += Math.sin(B.sure * 93) * s; q.k.lookAt(q.p.x - yon.x * 3, q.p.y - yon.y * 3, q.p.z - yon.z * 3);
  if (q.giris > 0) { // açılış kadrajı: yavaşça yaklaşır; oyuncunun kamerası ters yöne bakıyorsa keser, değilse süzülür
    const n = B.m.intro; q.giris -= dt; if (Math.hypot(b.v[0], b.v[2]) > 1) q.giris = Math.min(q.giris, .6);
    _g.copy(q.k.quaternion); _h.copy(q.k.position); q.k.position.set(...n.p).lerp(_i.set(...n.look), .22 * (1 - q.giris / 3)); q.k.lookAt(_i); const ters = _g.angleTo(q.k.quaternion) > 1.7, t = ters ? 1 : kis(q.giris / 1.8, 0, 1), e = t * t * (3 - 2 * t);
    if (!ters) { const son = q.k.quaternion.clone(); q.k.position.lerpVectors(_h, q.k.position.clone(), e); q.k.quaternion.slerpQuaternions(_g, son, e); }
  }
  const f = 58 + (b.ucus > 0 ? 9 : 0); q.k.fov += (f - q.k.fov) * (1 - Math.exp(-dt * 6)); q.k.aspect = en; q.k.updateProjectionMatrix();
}
function girdi(ham, q, dt) { // ham tuş -> kameraya göre dünya yönü ve nişan
  q.yaw -= ham.bx * dt * 2.8; q.pit = kis(q.pit - ham.by * dt * 2 * (ayar.invertY ? -1 : 1), -1.25, 1.1); const s = Math.sin(q.yaw), c = Math.cos(q.yaw), e = kis(.78 + (q.pit + .33) * 1.2, .12, 1.5), ce = Math.cos(e);
  return { ...ham, x: ham.y * s - ham.x * c, z: ham.y * c + ham.x * s, yon: [s * ce, Math.sin(e), c * ce] };
}

// ---------- ana döngü
const bag = b => [b.p[0], b.p[1] + (b.tut?.g ? .3 : .36), b.p[2]]; // lastiğin çoraba bağlandığı yer
// Yere yuvarlanma da düşüştür: son tutunduğu ya da bastığı yerden 3,5 birimden fazla inip sıradaki noktanın çok altında kalırsa sayılır
function dususBak(b) {
  if (B.bitti || b.dus) { b.destek = undefined; return; } if (!b.yer && !b.tut) return;
  const k = B.m.checkpoints?.[B.cp], sira = k ? k.spawns[0].p[1] : B.m.goal.c[1]; const s = B.m.checkpoints?.[B.cp - 1]; // yeni varılan kayıt yerine inmek düşüş değil
  if (b.destek - b.p[1] > 3.5 && b.p[1] < sira - 3 && !(s && kutuda(s, b.p))) { b.olay.push('yuvarlandi'); if (SINAMA) console.log('DÜŞÜŞ', b.no, b.destek.toFixed(1), b.p.map(v => v.toFixed(1)).join(), 'cp', B.cp, B.sure.toFixed(1)); } b.destek = b.p[1];
}
function oyunAdim(dt) {
  const mod = B.mod, kol = kolSayisi(), G = B.g = [bosTus(), bosTus()], [fx, fy] = tus.fare(), kk = .0022 * ayar.sensitivity;
  const bak = i => { const q = B.kam[i]; q.yaw -= fx * kk; q.pit = kis(q.pit - fy * kk * (ayar.invertY ? -1 : 1), -1.25, 1.1); };
  if (B.bitti || B.ek.kilit()) { /* girdi yok */ }
  else if (mod === 'local') { bak(0); const h0 = tus.oku(0, kol.length > 1 ? kol[0] : -1, true), h1 = tus.oku(1, kol.length ? kol.at(-1) : -1, false); G[0] = girdi(h0, B.kam[0], dt); G[1] = girdi(h1, B.kam[1], dt); const q = B.kam[1]; if (kol.length === 0) { if (h1.x && !h1.sapan) q.yaw -= h1.x * dt * 1.5; if (h1.sapan) { q.yaw -= h1.x * dt * 1.6; q.pit = kis(q.pit + h1.y * dt * .9, -.7, .8); } else q.pit += (-.33 - q.pit) * Math.min(1, dt * 1.5); } if (h0.don || h1.don) noktayaDon(); if (h1.dur || h0.dur) dur(); }
  else { const i = B.aktif; bak(i); const h = tus.oku(0, kol.length ? kol[0] : -1, true); if (h.dur) return dur(); if (h.don) noktayaDon(); if (h.gec && mod === 'solo') { const y = 1 - i; B.kam[y].yaw = B.kam[i].yaw; B.kam[y].pit = B.kam[i].pit; B.kam[y].p.copy(B.kam[i].p); B.kam[y].u = B.kam[i].u; B.kam[y].giris = 0; B.aktif = y; ses.play('ui_move', {}); } G[B.aktif] = girdi(h, B.kam[B.aktif], dt); if (mod === 'solo') G[1 - B.aktif].tut = true; }
  tus.son(); B.birik = Math.min(.1, B.birik + dt); let ilk = true;
  while (B && B.birik >= S.ADIM) { B.birik -= S.ADIM; B.D.adim(S.ADIM); for (let i = 0; i < 2; i++) { const b = B.c[i]; if (b.uz) { uzakAdim(b, S.ADIM); continue; } if (!ilk) G[i].zip = false; if (!B.ek.once(i, G[i], S.ADIM)) adim(b, B.c[1 - i], G[i], B.D, S.ADIM); dususBak(b); if (b.olay.length) { const l = b.olay.splice(0); if (mod === 'online') oyunYolla({ t: 'o', o: l }); for (const a of l) olay(b, i, a); } } if (B) B.ek.adim(S.ADIM); if (B) B.yol.adim(bag(B.c[0]), bag(B.c[1]), B.D, S.ADIM); ilk = false; }
  if (mod === 'online' && (B.uzakT += dt) > 1 / 30) { B.uzakT = 0; yollaDurum(); }
  for (const q of B.m.pickups || []) if (!B.top.has(q.id) && B.c.some(b => Math.hypot(b.p[0] - q.p[0], b.p[1] + .5 - q.p[1], b.p[2] - q.p[2]) < 1)) { B.top.add(q.id); const o = B.m.group.getObjectByName(q.id); if (o) o.visible = false; ses.play('unlock', { pos: q.p }); ui.pickup ? ui.pickup(q.id) : ui.toast?.(`Kayıp düğme: ${B.top.size} / ${B.m.pickups.length}`); }
  if (!B.bitti) { if (!B.ek.kilit()) B.sure += dt; (B.m.checkpoints || []).forEach((k, n) => { if (n >= B.cp && (!k.onceki || B.m.checkpoints.findIndex(q => q.id === k.onceki) < B.cp) && (!k.acik || B.D.durum[k.acik] >= .5) && B.c.some(b => !b.uz && b.yer && kutuda(k, b.p))) cpKur(n + 1); }); if (B.c.every(b => kutuda(B.m.goal, b.p) && (b.yer || b.tut))) { if (mod !== 'online' || ag.ev) kazan(); } }
  else if ((B.bitti += dt) > 3.2 && !B.gosterildi) { B.gosterildi = true; tus.ac(false); ui.finish?.({ chapter: B.ad, time: B.sure, falls: B.dusus }); }
}
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
// Çorabın gövdesi eşyaya ya da öbür çoraba girmesin: noktayı dışarı itecek vektör, değmiyorsa null
function dayan(D, b, o, x, y, z, r) {
  const c = D.dolu(x, y, z, r); if (c) { const e = r - mesafe(c, x, y, z); return [NRM[0] * e, NRM[1] * e, NRM[2] * e]; }
  if (b.topla || o.topla) return null; const h = Math.min(Math.max(y, o.p[1] + .3), o.p[1] + .8), dx = x - o.p[0], dy = y - h, dz = z - o.p[2], l = Math.hypot(dx, dy, dz), e = r + .2 - l; return e > 0 && l > 1e-4 ? [dx / l * e, dy / l * e, dz / l * e] : null;
}
// Lastiğin çizim yolu: iki uçta gövdenin dışından dolanır (anchors.route), arada ip.js'in düğümlerini izler, eşit aralıkla 49 nokta
const yH = new THREE.Vector3(), yA = [], yB = [], yC = Array.from({ length: 49 }, () => [0, 0, 0]);
function sarYol(ka, kb, n) {
  const N = n.length - 1, O = N >> 1, uzak = (i, j) => Math.hypot(n[i][0] - n[j][0], n[i][1] - n[j][1], n[i][2] - n[j][2]); let i = 1, j = N - 1; while (i < O && uzak(i, 0) < 1.15) i++; while (j > O && uzak(j, N) < 1.15) j--;
  ka.anchors.route(yH.fromArray(n[i]), yA); kb.anchors.route(yH.fromArray(n[j]), yB); const y = yA.map(v => [v.x, v.y, v.z]); for (let k = i; k <= j; k++) y.push(n[k]); for (let k = yB.length - 1; k >= 0; k--) y.push([yB[k].x, yB[k].y, yB[k].z]);
  const b = [0]; for (let k = 1; k < y.length; k++) b.push(b[k - 1] + Math.hypot(y[k][0] - y[k - 1][0], y[k][1] - y[k - 1][1], y[k][2] - y[k - 1][2]));
  for (let q = 0, k = 1; q < 49; q++) { const h = b.at(-1) * q / 48; while (k < y.length - 1 && b[k] < h) k++; const f = Math.min(1, (h - b[k - 1]) / Math.max(1e-6, b[k] - b[k - 1])); for (let e = 0; e < 3; e++) yC[q][e] = y[k - 1][e] + (y[k][e] - y[k - 1][e]) * f; }
  for (let t = Math.min(40, Math.ceil(2 * (.15 * 48 / Math.max(.1, b.at(-1))) ** 2)); t--;) for (let e = 0; e < 3; e++) { let o = yC[0][e]; for (let q = 1; q < 48; q++) { const c = yC[q][e]; yC[q][e] = c * .5 + (o + yC[q + 1][e]) * .25; o = c; } } // köşeler yumuşar
  // yumuşatma ipi eşyanın içine kaydırabilir: yüzeye geri çıkar, sonra pürüzünü al
  for (let t = 0; t < 3; t++) { let it = false; for (let q = 2; q < 47; q++) { const p = yC[q]; for (let v = 0; v < 2; v++) { const c = B.D.dolu(p[0], p[1], p[2], .085); if (!c) break; const d = .085 - mesafe(c, p[0], p[1], p[2]); if (d > .4) break; for (let e = 0; e < 3; e++) p[e] += NRM[e] * d; it = true; } } if (!it || t === 2) break; for (let e = 0; e < 3; e++) { let o = yC[0][e]; for (let q = 1; q < 48; q++) { const c = yC[q][e]; yC[q][e] = c * .5 + (o + yC[q + 1][e]) * .25; o = c; } } }
  return yC;
}
function ciz(dt) {
  const c = B.c, m = B.m; c.forEach((b, i) => {
    const o = c[1 - i], k = B.k[i], d = Math.max(.001, b.mes || 1), t = kis((d - S.RAHAT) / (S.GERME - S.RAHAT), b.sapan ? .4 + .6 * b.sapan : 0, 1); k.group.position.set(b.p[0], b.p[1], b.p[2]); k.group.rotation.y = b.yaw; let gr = null; if (b.tut?.g) gr = V(tutYer(b.tut.g, 0, 0, 0, b.tut.s)); else if (b.tut) gr = new THREE.Vector3(b.p[0], b.p[1], b.p[2]);
    const pull = new THREE.Vector3(o.p[0] - b.p[0], o.p[1] - b.p[1], o.p[2] - b.p[2]).multiplyScalar(t / d);
    k.update(dt, B.ek.poz(i, { anim: animAdi(b, o), velocity: V(b.v), grounded: b.yer, normal: b.n, collide: (x, y, z, r) => dayan(B.D, b, o, x, y, z, r), wet: b.w, pull, grip: gr, hold: b.tut?.g ? { kind: b.tut.g.kind, n: b.tut.g.n } : null, reach: b.uzan && !b.tut ? V(tutYer(b.uzan.g, 0, 0, 0, b.uzan.s)) : null, look: b.sapan && B.g?.[i] ? V(b.p).addScaledVector(V(B.g[i].yon), 6) : d < 9 ? new THREE.Vector3(o.p[0], o.p[1] + .7, o.p[2]) : null, expression: b.kazandi ? 'happy' : b.sers || b.v[1] < -13 ? 'scared' : b.sapan ? 'effort' : b.ucus > 0 ? 'happy' : 'normal' }));
    const h = Math.hypot(b.v[0], b.v[2]); if (b.yer && h > 1) { B.adimS[i] += h * dt; if (B.adimS[i] > 1.25) { B.adimS[i] = 0; ses.play(b.w > .5 ? 'step_wet' : 'step_dry', { pos: b.p, volume: .35 }); } } if (b.w > .5 && Math.random() < dt * 9) toz(b.p, 1, true);
  });
  B.ek.ciz(dt); B.sahne.updateMatrixWorld(); B.k[0].anchors.link.getWorldPosition(_a); B.k[1].anchors.link.getWorldPosition(_b); const ger = Math.max(c[0].gerim || 0, c[1].gerim || 0, c[0].sapan * .9, c[1].sapan * .9); if (!B.yol.var) B.yol.kur(bag(c[0]), bag(c[1])); B.lastik.update(dt, _a, _b, ger, sarYol(B.k[0], B.k[1], B.yol.n)); B.gerS?.set?.({ tension: ger, volume: ger > .12 ? ger * .5 : 0, pos: [_a.x, _a.y, _a.z] });
  const i = B.aktif, b = c[i]; nisanCiz(B.mod === 'local' ? (c[1].sapan ? 1 : 0) : i); const en = !b.tut && !b.uz ? B.D.tutamak(b.p) : null; B.ip.visible = !!en; if (en) { B.ip.position.copy(V(tutYer(en.g, 0, 0, 0, en.s))); B.ip.scale.setScalar(1 + .1 * Math.sin(performance.now() / 130)); } parcaCiz(dt);
  const yari = B.mod === 'local'; for (const j of yari ? [0, 1] : [i]) {
    const q = B.kam[j]; kameraAdim(q, j, dt, yari ? W / 2 / H : W / H); B.ek.kamera(q, j, dt); if (B.ip.visible) B.ip.lookAt(q.k.position); if (m.sun && m.sun.shadow.camera.right - m.sun.shadow.camera.left < 36) { const f = m.sun.userData; f.y ||= m.sun.position.clone().sub(m.sun.target.getWorldPosition(new THREE.Vector3())); m.sun.target.position.set(Math.round(c[j].p[0] * 2) / 2, Math.round(c[j].p[1] * 2) / 2, Math.round(c[j].p[2] * 2) / 2); m.sun.position.copy(m.sun.target.position).add(f.y); }
    if (yari) { renderer.setScissorTest(true); renderer.setViewport(j * W / 2, 0, W / 2, H); renderer.setScissor(j * W / 2, 0, W / 2, H); } const gz = B.k[j].group; gz.visible = q.giris > 0 || q.k.position.distanceTo(q.p) > .9; renderer.render(B.sahne, q.k); gz.visible = true;
  } if (yari) { renderer.setScissorTest(false); renderer.setViewport(0, 0, W, H); }
  const q = B.kam[i].k, f = q.getWorldDirection(_a); ses.setListener?.(q.position.toArray(), f.toArray()); ses.setState?.({ wet: b.w, chase: Math.max(m.chase?.(b.p) || 0, B.ek.kovala()) }); B.ek.sonra(dt);
  const o = c[1 - i], pr = b.sapan ? null : !b.tut && en ? 'tutun' : capali(o) && o.p[1] > b.p[1] + 1.4 ? 'topla' : b.sapanOlur && b.yer ? 'sapan' : null; ui.hud?.({ time: B.sure, players: c.map((x, n) => ({ wet: x.w, grip: !!x.tut, name: B.k[n].ad || '' })), active: i, tension: ger, progress: B.bitti ? 1 : B.cp / ((m.checkpoints?.length || 0) + 1), prompt: B.ek.ipucu(i) || pr }); ui.guide?.({ mode: B.mod, chapter: B.ad, active: i, socks: c, cp: B.cp, checkpoints: m.checkpoints, goal: m.goal, cameras: B.kam.map(x => x.k), over: !!B.bitti, intro: B.kam[i].giris > 0 });
}
function dur() { if (B && !duruyor && !B.bitti) ui.pause?.(); } // duraklatma ekranını arayüz yönetir, game.pause() geri gelir

const game = {
  audio: ses, KARAKTERLER, createSock, bolumler: BOLUM, start: o => basla(o), pause() { duruyor = B?.mod !== 'online'; tus.ac(false); }, resume() { duruyor = false; if (B) tus.ac(true); }, restart() { if (B) return game.start({ chapter: B.ad, mode: B.mod }); }, toCheckpoint() { noktayaDon(); }, quit() { if (B?.mod === 'online' && ag.ev) ag.yolla({ t: 'cik' }); bitir(); duruyor = false; ses.music('menu'); },
  host: () => ag.kur(), join: k => ag.katil(k), leave() { ag.kapat(); B0.online = false; ag.sec = null; }, settings(v) { ayar = { ...ayar, ...v }; ses.setVolume('music', ayar.music); ses.setVolume('sfx', ayar.sfx); ses.setVolume('ambience', ayar.ambience); boyut(); if (B?.m.sun) B.m.sun.castShadow = ayar.quality !== 'low'; },
};
const kab = document.createElement('div'); kab.id = 'arayuz'; kok.append(kab);
const ui = createUI(THREE, { root: kab, renderer, game, createSock, KARAKTERLER }); boyut(); Promise.resolve(ses.load?.()).catch(() => {}).then(() => { if (!B) ses.music('menu'); });
let son = performance.now(); const kare = t => { const dt = Math.min(.05, Math.max(0, (t - son) / 1000)); son = t; cizKare(dt); };
function cizKare(dt) { if (B) { if (!duruyor) oyunAdim(dt); if (B) ciz(duruyor ? 0 : dt); } else if (ui.menuActive) ui.render?.(dt); }
Promise.resolve(ui.ready).then(() => renderer.setAnimationLoop(kare));
if (SINAMA) window.__ct = { ciz, fz: { adim, yeniCorap, bosTus, konum, Dunya, Ip, capali, sapanHiz, mesafe, tutYer }, THREE, game, ui, ag, S, get B() { return B; }, kare: cizKare, durdur() { renderer.setAnimationLoop(null); }, renderer, tus };
