import { S, Dunya, yeniCorap, bosTus, adim, konum } from '../kaynak/fizik.js';
const kutu = (id, c, h, x = {}) => ({ id, type: 'box', c, h, q: [0, 0, 0, 1], mat: 'wood', bounce: 0, slip: 0, ...x });
const kur = (ek = [], m = {}) => new Dunya({ colliders: [kutu('zemin', [0, -.5, 0], [60, .5, 60]), ...ek], grabs: [], zones: [], ...m });
let hata = 0; const bak = (ad, v, a, b) => { const ok = v >= a && v <= b; if (!ok) hata++; console.log(ok ? 'ok ' : 'HATA', ad, typeof v === 'number' ? v.toFixed(2) : v, `[${a}..${b}]`); };
function kos(D, b, o, f, sn, og = bosTus()) { let ust = -9, uz = 0; for (let i = 0; i < sn * 120; i++) { D.adim(S.ADIM); const g = bosTus(); f?.(g, i / 120, b); adim(b, o, g, D, S.ADIM); adim(o, b, og, D, S.ADIM); b.olay.length = o.olay.length = 0; ust = Math.max(ust, b.p[1]); } return ust; }
for (const w of [0, 1]) {
  let D = kur(), b = yeniCorap(), o = yeniCorap(); konum(o, [0, 0, 1]); b.w = w; kos(D, b, o, null, .3); b.w = w;
  bak('zıplama boyu w=' + w, kos(D, b, o, (g, t) => { g.zip = t < .02; g.zipBas = true; }, 1), w ? .8 : 1.45, w ? 1 : 1.7);
}
for (const [ad, w, ow, nokta, a, c] of [['kuru, sağlam çapa', 0, 1, 1, 7.3, 8.3], ['kuru, kuru çapa', 0, 0, 0, 5.5, 6.5], ['kuru, ıslak çapa', 0, 1, 0, 7.3, 8.3], ['ıslak, sağlam', 1, 1, 0, 2.1, 2.9]]) for (const dik of [1, 0]) {
  const D = kur([], { grabs: nokta ? [{ id: 'k', p: [1, 1, 0], r: .7, n: [0, 0, 0], kind: 'hook' }] : [] }), b = yeniCorap(), o = yeniCorap(); konum(b, [0, 0, 2]); konum(o, [1, 0, 0]); const og = bosTus(); og.tut = true; kos(D, b, o, null, .4, og); b.w = w; o.w = ow; const z0 = b.p[2]; let in_ = 0, uz = 0;
  const e = dik ? Math.PI / 2 : Math.PI / 4, ust = kos(D, b, o, (g, t, b) => { g.yon = [0, Math.sin(e), Math.cos(e)]; g.sapan = t < .9; if (t > 1.2 && b.yer && !in_) { in_ = 1; uz = b.p[2] - z0; } }, 4, og);
  bak(ad + (dik ? ' yukarı' : ' 45° uzak'), dik ? ust : uz, dik ? a : a * .8, dik ? c : 14);
}
{ // rafa çıkan ortağın yanına toplama, sonra lastikte sallanma
  const D = kur([kutu('raf', [0, 7.9, -2], [4, .1, 1.5])]), b = yeniCorap(), o = yeniCorap(); konum(o, [0, 8.05, -1.2]); konum(b, [0, 0, 1]); const og = bosTus(); og.tut = true; kos(D, b, o, null, .3, og); kos(D, b, o, g => { g.topla = true; }, 2, og); bak('toplayınca rafta', b.p[1], 7.95, 8.1);
  konum(b, [0, 5, 1.5]); kos(D, b, o, null, 5, og); bak('lastikte asılı kalır', b.p[1], 2, 4.5); bak('çapa kaymadı', Math.abs(o.p[2] + 1.2), 0, .6);
}
{ const D = kur([kutu('duvar', [0, 2, 3], [5, 2, .2])]), b = yeniCorap(), o = yeniCorap(); konum(b, [0, 0, 0]); konum(o, [0, 0, 0.5]); kos(D, b, o, g => { g.z = 1; }, 2); bak('duvardan geçmez', b.p[2], 2.3, 2.6); }
{ const D = kur(), b = yeniCorap(), o = yeniCorap(); konum(b, [0, 0, 0]); konum(o, [0, 0, 0.5]); let g2 = bosTus(); g2.x = -1; kos(D, b, o, g => { g.x = 1; }, 4, g2); bak('iki yana koşunca sınır', Math.abs(b.p[0] - o.p[0]), 5, 14.1); kos(D, b, o, null, 3); bak('bırakınca durulur', Math.hypot(...b.v), 0, .2); }
{ const c = kutu('oynar', [0, 1, 0], [2, .2, 2]), D = new Dunya({ colliders: [c], movers: [{ id: 'm', colliderIds: ['oynar'] }], update(dt, t) { c.c[0] = Math.sin(t) * 4; } }), b = yeniCorap(), o = yeniCorap(); konum(b, [.5, 1.3, 0]); konum(o, [0, 1.3, 0]); kos(D, b, o, null, .3); b.p[0] = c.c[0] + .5; kos(D, b, o, null, 6); bak('oynar zeminde taşınır', Math.abs(b.p[0] - c.c[0] - .5), 0, .15); }
console.log(hata ? hata + ' HATA' : 'hepsi tamam'); process.exit(hata ? 1 : 0);
