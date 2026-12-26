import * as THREE from 'three'; import fs from 'fs';
import { S, Dunya, yeniCorap, bosTus, adim, konum, sapanHiz, tutYer } from '/mnt/project-files/corabin-teki/ana/kaynak/fizik.js';
const any = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 1 : k === 'width' ? 1 : any(), apply: () => any(), set: () => true });
globalThis.document = { createElement: () => ({ getContext: () => any() }) }; globalThis.Image = class { decode() {} }; URL.createObjectURL = () => ''; URL.revokeObjectURL = () => {};
const { build } = await import('./camasir-odasi.js'); const m = await build(THREE, { yukle: async a => { const b = fs.readFileSync(new URL('doku/' + a.split('/').pop(), import.meta.url)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); } });
const D = new Dunya(m), c = [yeniCorap(), yeniCorap()]; let hata = 0; const bad = (...a) => { hata++; console.log('SORUN', ...a); };
for (const k of m.colliders) { if (![...k.c, ...k.q, ...(k.h || [k.r, k.hh])].every(Number.isFinite)) bad('sayı', k.id); if (k.type === 'box' && Math.min(...k.h) < .07) bad('ince', k.id, k.h); }
for (const g of m.grabs) { const p = tutYer(g, ...g.p, g.a ? .5 : undefined), k = D.dolu(p[0] + g.n[0] * .3, p[1] - .3, p[2] + g.n[2] * .3, -.15); if (k && !k.id.startsWith('gomlek')) console.log('gömülü tutamak', g.id, 'içinde', k.id); }
// düğümler
const N = [], ekle = (p, g, ad) => { if (!g && N.some(n => !n.g && Math.hypot(n.p[0] - p[0], n.p[1] - p[1], n.p[2] - p[2]) < 1.2)) return; N.push({ p, g, ad }); };
const q = new THREE.Quaternion(), free = (x, y, z) => !D.dolu(x, y + .36, z, .28) && !D.dolu(x, y + .75, z, .28);
for (const k of m.colliders) { q.set(...k.q); const M = new THREE.Matrix4().makeRotationFromQuaternion(q).elements, h = k.type === 'box' ? k.h : [k.r * .75, k.hh, k.r * .75]; for (let a = 0; a < 3; a++) { const s = M[a * 4 + 1]; if (Math.abs(s) < .8) continue; const b = (a + 1) % 3, d = (a + 2) % 3, big = h[b] > 20, st = big ? 4 : 2.2, nb = Math.max(1, Math.round(2 * h[b] / st)), nd = Math.max(1, Math.round(2 * h[d] / st)); for (let i = 0; i < nb; i++) for (let j = 0; j < nd; j++) { const l = [0, 0, 0]; l[a] = Math.sign(s) * h[a]; l[b] = ((i + .5) / nb * 2 - 1) * h[b]; l[d] = ((j + .5) / nd * 2 - 1) * h[d]; const v = new THREE.Vector3(...l).applyQuaternion(q); const p = [v.x + k.c[0], v.y + k.c[1] + .02, v.z + k.c[2]]; if (p[1] > -.5 && p[1] < 26 && p[0] < 33 && free(...p)) ekle(p, null, k.id); } } }
for (const g of m.grabs) for (const s of g.a ? [.15, .5, .85] : [0]) ekle(tutYer(g, 0, 0, 0, g.a ? s : undefined).slice(0, 3), g, g.id);
console.log('düğüm', N.length, 'çarpışma', m.colliders.length, 'tutamak', m.grabs.length);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), T0 = 5;
const kur = n => { D.t = T0; D.m.update(0, T0); for (const o of D.oynak) { o._o.c = [...o.c]; o._o.q = [...o.q]; } for (const i of [0, 1]) { const b = c[i]; Object.assign(b, yeniCorap()); if (n.g) { const s = n.g.a ? n.s ?? .5 : 0, t = tutYer(n.g, 0, 0, 0, s); konum(b, [t[0] + n.g.n[0] * .22, t[1] - .8, t[2] + n.g.n[2] * .22]); b.tut = { g: n.g, s, oto: i === 0 ? 1 : 0 }; } else { konum(b, n.p); b.tut = i ? { g: null } : null; } } };
const adimla = (g0, g1) => { D.adim(S.ADIM); adim(c[0], c[1], g0, D, S.ADIM); adim(c[1], c[0], g1, D, S.ADIM); c[0].olay.length = c[1].olay.length = 0; };
const enYakin = b => { let e = -1, m = 1.7; N.forEach((n, i) => { if (b.tut?.g ? n.g !== b.tut.g : n.g) return; const d = b.tut?.g ? 0 + dist(n.p, b.p) * .01 : dist(n.p, b.p); if (d < m) { m = d; e = i; } }); return e; };
function dene(n, h) {
  kur(n); const G1 = bosTus(); G1.tut = true; for (let i = 0; i < 24; i++) { adimla(bosTus(), G1); } if (dist(c[0].p, c[1].p) > 2.5) return -1;
  const coz = []; for (let e = .15; e < 1.52; e += .05) for (const k of [.45, .7, 1]) { const x = h.p[0] - c[0].p[0], z = h.p[2] - c[0].p[2], u = Math.max(.05, Math.hypot(x, z)), yon = [x / u * Math.cos(e), Math.sin(e), z / u * Math.cos(e)], v = sapanHiz(c[0], c[1], yon, k), T = u / Math.hypot(v[0], v[2]), y = c[0].p[1] + v[1] * T - S.G * T * T / 2, ty = h.g ? h.p[1] - .75 : h.p[1] + .2; if (Math.abs(y - ty) < .5 && (h.g || v[1] - S.G * T < 0)) coz.push({ yon, k, T }); }
  for (const s of [coz[0], coz[coz.length >> 1], coz.at(-1)].filter((x, i, a) => x && a.indexOf(x) === i)) {
    kur(n); for (let i = 0; i < 24; i++) adimla(bosTus(), G1); const g = bosTus(); g.yon = s.yon; g.sapan = true; for (let i = 0; i < s.k * .8 * 120; i++) adimla(g, G1); g.sapan = false; g.tut = !!h.g;
    let ok = false; for (let i = 0; i < 210; i++) { if (h.g) g.tut = i > 25; adimla(g, G1); if (c[0].dus) break; if (i > 20 && (c[0].tut?.g || c[0].yer)) { ok = true; if (c[0].yer) { g.tut = true; } if (i > 40) break; } } if (!ok || !c[1].tut) continue;
    const son = enYakin(c[0]); if (son < 0 || N[son] === n) continue; const f = bosTus(); f.tut = true; const G2 = bosTus(); for (let i = 0; i < 20; i++) adimla(f, G1); G2.topla = true; for (let i = 0; i < 260; i++) adimla(f, G2); if (dist(c[0].p, c[1].p) < 1.9) { dene.s = s; return son; }
  } return -1;
}
const bas = enYakinP(m.spawns[0].p); function enYakinP(p) { let e = 0; N.forEach((n, i) => { if (!n.g && dist(n.p, p) < dist(N[e].p, p)) e = i; }); return e; }

// bölüm bölüm zorluk: node bolum.mjs <bölüm no> [saniye]. Nişan ±3°, güç ±%8 titretilir; bir atışın tutma olasılığı p ise bedeli 1/p denemedir
let R = 7; const rn = () => (R = (R * 16807) % 2147483647) / 2147483647, gau = () => Math.sqrt(-2 * Math.log(rn())) * Math.cos(6.283 * rn());
function at(n, h, yon, k) { kur(n); for (let i = 0; i < 24; i++) adimla(bosTus(), G1s); const g = bosTus(); g.yon = yon; g.sapan = true; for (let i = 0; i < k * .8 * 120; i++) adimla(g, G1s); g.sapan = false; g.tut = !!h.g; let ok = false; for (let i = 0; i < 210; i++) { if (h.g) g.tut = i > 25; adimla(g, G1s); if (c[0].dus) return -1; if (i > 20 && (c[0].tut?.g || c[0].yer)) { ok = true; if (c[0].yer) g.tut = true; if (i > 40) break; } } return ok && c[1].tut ? enYakin(c[0]) : -1; }
const G1s = bosTus(); G1s.tut = true;
const kut = (z, p) => Math.abs(p[0] - z.c[0]) <= z.h[0] + .2 && Math.abs(p[1] + .5 - z.c[1]) <= z.h[1] + .5 && Math.abs(p[2] - z.c[2]) <= z.h[2] + .2;

// node dene.mjs <kaynak ad başı> <hedef ad başı>: bu ikisi arasındaki atışlar tutuyor mu
const [,, A0, Z0] = process.argv; for (const [i, n] of N.entries()) if (n.ad.startsWith(A0)) for (const h of N) if (h.ad.startsWith(Z0) && dist(h.p, n.p) < 13) { const e = dene(n, h); let d = ''; if (e < 0) { const y = Math.atan2(h.p[0] - n.p[0], h.p[2] - n.p[2]); d = [.5, .7, .9, 1.1, 1.3].map(a => { const r = at(n, h, [Math.sin(y) * Math.cos(a), Math.sin(a), Math.cos(y) * Math.cos(a)], 1); return a + ':' + (r < 0 ? '-' : N[r].ad) + '@' + c[0].p.map(v => v.toFixed(1)); }).join(' '); } console.log(n.ad, n.p.map(v => v.toFixed(1)).join(), '->', h.ad, h.p.map(v => v.toFixed(1)).join(), h.g ? 'tutamak' : 'yüzey', e < 0 ? 'OLMADI ' + d : 'oldu ' + N[e].ad); }
process.exit(0);
