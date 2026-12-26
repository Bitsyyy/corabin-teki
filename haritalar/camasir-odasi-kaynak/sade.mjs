// sadeleştirilmiş üçgen listeleri: doku/hafif.bin. Köşeler aynı kalır, yalnız dizin değişir. A: yüksek, B: orta ve düşük ayar.
import fs from 'fs'; import { MeshoptSimplifier as S } from 'meshoptimizer'; await S.ready;
const J = JSON.parse(fs.readFileSync('bl/oda.json')), B = fs.readFileSync('bl/oda.bin'), f32 = (o, n) => new Float32Array(B.buffer.slice(B.byteOffset + o, B.byteOffset + o + n * 4)), u32 = (o, n) => new Uint32Array(B.buffer.slice(B.byteOffset + o, B.byteOffset + o + n * 4));
const ISK = fs.readFileSync('doku/isik.bin'); let ky = 0; // ışık da korunur: duvardaki yumuşak geçişler kaybolmasın
const SEV = [[.005, .3], [.014, .8]], bas = [], by = [], say = [0, 0, 0], son = { v: 0 }, yaz = a => { let p = 0; for (const x of a) { const d = x - p; p = x; let z = d < 0 ? -d * 2 - 1 : d * 2; while (z > 127) { by.push(z & 127 | 128); z = Math.floor(z / 128); } by.push(z); } };
for (const m of J) {
  const P = f32(m.p, m.n * 3), N = f32(m.nn, m.n * 3), C = f32(m.c, m.n * 3), I = u32(m.i, m.t * 3), ic = [], dis = [], A = new Float32Array(m.n * 9); for (let i = 0; i < m.n; i++) { A.set(N.subarray(i * 3, i * 3 + 3), i * 9); A.set(C.subarray(i * 3, i * 3 + 3), i * 9 + 3); for (let k = 0; k < 3; k++) A[i * 9 + 6 + k] = ISK[(ky + i) * 3 + k] / 255; } ky += m.n;
  for (let i = 0; i < I.length; i += 3) (P[I[i] * 3] > 60 ? dis : ic).push(I[i], I[i + 1], I[i + 2]);
  const r = SEV.map(([ei, ed]) => m.gok ? I : Uint32Array.from([[ic, ei, ei < .01 ? .04 : .07], [dis, ed, .3]].flatMap(([a, e, w]) => a.length ? [...S.simplifyWithAttributes(Uint32Array.from(a), P, 3, A, 9, [w, w, w, w, w, w, ...Array(3).fill(e > .2 ? 1 : .5)], null, 0, e, ['ErrorAbsolute'])[0]] : [])));
  bas.push([m.t, r[0].length, r[1].length]); r.forEach(yaz); say[0] += m.t; say[1] += r[0].length / 3; say[2] += r[1].length / 3;
}
const h = Buffer.from(JSON.stringify(bas)), n = Buffer.alloc(4); n.writeUInt32LE(h.length); fs.writeFileSync('doku/hafif.bin', Buffer.concat([n, h, Buffer.from(by)])); console.log('üçgen', say, 'bayt', by.length);
