// Kaçak yükselme: zıplama tuşuna basıp durarak köşeye, dar aralığa, ortağın üstüne ya da kancaya tırmanılamaz
import { S, Dunya, yeniCorap, bosTus, adim, konum } from '../kaynak/fizik.js'; import { Ip } from '../kaynak/ip.js';
const kutu = (id, c, h, q = [0, 0, 0, 1]) => ({ id, type: 'box', c, h, q, mat: 'wood', bounce: 0, slip: 0 }), don = (e, a) => [e === 0 ? Math.sin(a / 2) : 0, e === 1 ? Math.sin(a / 2) : 0, e === 2 ? Math.sin(a / 2) : 0, Math.cos(a / 2)];
let hata = 0; const bak = (ad, v, en) => { if (v > en) hata++; console.log(v > en ? 'HATA' : 'ok  ', ad, v.toFixed(2), 'en çok', en); };
const kos = (ek, grabs, f, sn = 20, q = [0, 0, 0], r = [1.5, 0, -1.5]) => { const D = new Dunya({ colliders: [kutu('zemin', [0, -.5, 0], [40, .5, 40]), ...ek], grabs, zones: [] }), b = yeniCorap(), o = yeniCorap(); b.no = 0; o.no = 1; b.ip = o.ip = new Ip(); konum(b, q); konum(o, r); let en = 0; for (let i = 0; i < sn * 120; i++) { D.adim(S.ADIM); const g = bosTus(), h = bosTus(); h.tut = true; f(g, h, i, b, o); adim(b, o, g, D, S.ADIM); adim(o, b, h, D, S.ADIM); b.ip.adim([b.p[0], b.p[1] + .4, b.p[2]], [o.p[0], o.p[1] + .4, o.p[2]], D, S.ADIM); b.olay.length = o.olay.length = 0; en = Math.max(en, b.p[1], o.p[1]); } return en; };
const zip = (g, i, n = 45) => { g.zip = i % n === 0; g.zipBas = i % n < n - 1; };
bak('iç köşe', kos([kutu('a', [0, 10, 2], [10, 10, 1]), kutu('b', [2, 10, 0], [1, 10, 10])], [], (g, h, i) => { zip(g, i); g.x = g.z = .7; }), 1.8);
for (const ar of [.5, .62, .7]) bak('dar aralık ' + ar, kos([kutu('a', [0, 10, 1 + ar / 2], [10, 10, 1]), kutu('b', [0, 10, -1 - ar / 2], [10, 10, 1])], [], (g, h, i) => { zip(g, i); g.z = i % 40 < 20 ? 1 : -1; }, 20, [0, .1, 0], [-1.5, .1, 0]), 1.8);
for (const a of [45, 55, 70, 80]) bak(`${a} derece yokuş`, kos([kutu('a', [0, 0, 8], [10, .5, 14], don(0, -a * Math.PI / 180))], [], (g, h, i) => { zip(g, i); g.z = 1; g.x = i % 60 < 30 ? .5 : -.5; }, 20, [0, 0, -3]), 3);
for (const a of [45, 60]) bak(`iki ${a} derece yokuşun oyuğu`, kos([kutu('a', [0, 0, 8], [10, .5, 14], don(0, -a * Math.PI / 180)), kutu('b', [8, 0, 0], [14, .5, 10], don(2, a * Math.PI / 180))], [], (g, h, i) => { zip(g, i); g.z = g.x = .7; }, 20, [-3, 0, -3], [-4, 0, -4]), 4.5);
const K = [{ id: 'k', p: [0, 3, 0], r: .7, n: [0, 0, 0], kind: 'hook' }];
bak('tek kancadan zıpla, yine tut', kos([], K, (g, h, i) => { g.tut = i % 45 < 40; g.zip = i % 45 === 39; g.zipBas = true; }, 20, [0, 2.2, 0]), 4.2);
bak('ortağın üstünden', kos([], [], (g, h, i, b, o) => { zip(g, i); g.x = Math.sign(o.p[0] - b.p[0]); g.z = Math.sign(o.p[2] - b.p[2]); }), 1.8);
bak('ikisi de zıplar, sırayla tutunup çeker', kos([], [], (g, h, i, b) => { const s = i % 80 < 40; g.tut = s; h.tut = !s; g.topla = !s; h.topla = s; zip(s ? h : g, i); }), 2.2);
bak('sapanı art arda geri çekmek', kos([], [], (g, h, i) => { g.sapan = i % 110 < 100; g.yon = [0, 1, 0]; }, 20), 8.6);
console.log(hata ? hata + ' HATA' : 'hepsi tamam'); process.exit(hata ? 1 : 0);
