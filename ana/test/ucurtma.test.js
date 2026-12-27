// uçurtma: kuru çorap yalnız ıslak ortak tutarken uçar; ortak kuruysa ya da bırakırsa yükselemez
import { S, Dunya, yeniCorap, bosTus, adim, konum } from '../kaynak/fizik.js'; import { ucurtmaYap } from '../kaynak/ucurtma.js'; import { Ip } from '../kaynak/ip.js';
const bak = (ad, v, x = '') => { console.log(v ? 'ok ' : 'HATA', ad, x); if (!v) process.exitCode = 1; }, H = S.ADIM, kutu = (id, c, h) => ({ id, type: 'box', c, h, q: [0, 0, 0, 1] });
function kos({ w = [0, 1], sn = 6, kare = 1, birak = 1e9, git = [0, 1], tut = true }) {
  const m = { colliders: [kutu('yer', [0, -1, 0], [30, 1, 30]), kutu('ust', [0, 8.5, 9], [3, .5, 2.5])], grabs: [], zones: [{ type: 'ucurtma', id: 'u', c: [0, 7, 3], h: [5, 8, 6], tavan: 11, yon: [0, 1], it: 1 }, { type: 'wind', c: [0, 7, 3], h: [5, 8, 6], force: [0, 0, 0], gevsek: .08 }] };
  const D = new Dunya(m), c = [yeniCorap(), yeniCorap()], ip = new Ip(), E = ucurtmaYap({ m, D, c }), Y = b => [b.p[0], b.p[1] + .4, b.p[2]]; c.forEach((b, i) => { b.no = i; b.ip = ip; konum(b, [i, 0, 0]); b.w = w[i]; }); let ust = 0, en = 0, vardi = 0;
  for (let n = 0; n < sn / H; n++) { const t = n * H; D.adim(H); if (t > birak) c[1].w = 0; for (const i of [0, 1]) { const g = bosTus(); if (i === 0) { g.zip = t > .3 && t < .31; g.zipBas = c[0].p[2] < 7 && t > .3; const y = c[0].p[1] > 9.3; if (y) [g.x, g.z] = git; } else g.tut = tut; E.once(i, g, H); adim(c[i], c[1 - i], g, D, H); c[i].olay.length = 0; } ip.adim(Y(c[0]), Y(c[1]), D, H); E.adim(H); ust = Math.max(ust, c[0].p[1]); en = Math.max(en, c[0].mes); if (!vardi && c[0].yer && c[0].p[1] > 8) vardi = t; }
  return { ust, en, vardi, son: c[0].p.map(v => +v.toFixed(1)), ortak: c[1].p.map(v => +v.toFixed(1)) };
}
let r = kos({}); bak('ıslak ortakla 9 birim yukarı çıkıp konar', r.vardi > 0 && r.son[1] > 8.9, JSON.stringify(r)); bak('ıslak ortak yerinde kalır', Math.hypot(r.ortak[0] - 1, r.ortak[2]) < .3);
r = kos({ tut: false }); bak('ortak E basmadan da olur', r.vardi > 0, JSON.stringify(r));
r = kos({ w: [0, 0] }); bak('iki kuru çorap çıkamaz', r.ust < 3, JSON.stringify(r)); r = kos({ w: [1, 1] }); bak('iki ıslak çorap çıkamaz', r.ust < 2, JSON.stringify(r));
r = kos({ birak: 1.3 }); bak('ortak kuruyunca düşer', r.vardi === 0 && r.son[1] < .5, JSON.stringify(r));
