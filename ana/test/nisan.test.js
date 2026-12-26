// Nişan yolu gerçek uçuşla aynı mı: ıslak/kuru, duvar, rüzgâr, uzak hedef, E basılı; bir de hesap süresi
import { S, Dunya, yeniCorap, bosTus, adim, konum } from '../kaynak/fizik.js'; import { Ip } from '../kaynak/ip.js'; import { ucusYolu, nisanYonu, pitten, aciya } from '../kaynak/nisan.js';
const kutu = (id, c, h) => ({ id, type: 'box', c, h, q: [0, 0, 0, 1] }); let hata = 0; const N = 80, bak = (ad, v, en) => { if (!(v <= en)) hata++; console.log(v <= en ? 'ok  ' : 'HATA', ad, v.toFixed(3), '<=', en); };
const D = new Dunya({ colliders: [kutu('z', [0, -.5, 0], [60, .5, 60]), kutu('duvar', [6, 3, 6], [2, 3, .3]), kutu('raf', [-5, 3, 6], [3, .1, 2])], grabs: [{ id: 'k', p: [0, 5, 6], r: .7, n: [0, 0, -1], kind: 'hook' }], zones: [{ id: 'r', type: 'wind', c: [0, 3, -6], h: [5, 3, 3], force: [6, 0, 0] }] });
let sure = 0, say = 0;
for (const w of [0, .5, 1]) for (const ow of [0, 1]) for (const [ad, yaw, e, tut, guc] of [['açık', 2.4, .8, 0, 1], ['yarım güç', 2.4, .8, 0, .5], ['duvar', .785, .6, 0, 1], ['raf', -.7, 1.1, 0, 1], ['rüzgâr', 3.14, .9, 0, 1], ['askı, E basılı', 0, 1.15, 1, .9]]) {
  const b = yeniCorap(), o = yeniCorap(), og = { ...bosTus(), tut: true }; b.no = 0; o.no = 1; konum(b, [0, 0, 0]); konum(o, [1.2, 0, -.6]); b.ip = o.ip = new Ip(); const Y = c => [c.p[0], c.p[1] + .4, c.p[2]];
  const yon = [Math.sin(yaw) * Math.cos(e), Math.sin(e), Math.cos(yaw) * Math.cos(e)], don = g => { D.adim(S.ADIM); b.w = b.sapan || !b.ucus ? w : b.w; o.w = ow; adim(b, o, g, D, S.ADIM); adim(o, b, og, D, S.ADIM); b.ip.adim(Y(b), Y(o), D, S.ADIM); b.olay.length = o.olay.length = 0; };
  for (let i = 0; i < 40; i++) don(bosTus()); while (b.sapan < guc - 1e-6) don({ ...bosTus(), sapan: true, yon }); b.w = w;
  const yol = Array.from({ length: N }, () => [0, 0, 0]), once = JSON.stringify([b.p, b.v, b.w, b.sapan, o.p]), g = { ...bosTus(), yon, tut: !!tut }, t0 = performance.now(), u = ucusYolu(b, o, g, D, yol); sure += performance.now() - t0; say++;
  if (once !== JSON.stringify([b.p, b.v, b.w, b.sapan, o.p])) { hata++; console.log('HATA nişan çorabı değiştirdi'); }
  let en = 0, a = 0; for (; a < 320; a++) { if (a % 4 === 0) en = Math.max(en, Math.hypot(...b.p.map((v, e) => v - yol[a / 4][e]))); don(g); if (a > 2 && (b.yer || b.tut || b.dus)) break; }
  bak(`${ad}, w=${w}, ortak w=${ow}: yol`, en, .15); bak('   iniş', a < 320 ? Math.hypot(...b.p.map((v, e) => v - u.son[e])) : 0, .15);
}
// bırakma: askıda sallanan çorap E'yi bırakınca gösterilen yoldan uçar
for (const w of [0, 1]) for (const an of [40, 95, 150, 210]) {
  const b = yeniCorap(), o = yeniCorap(), og = { ...bosTus(), tut: true }; b.no = 0; o.no = 1; konum(b, [0, 4.15, 5.8]); konum(o, [1.2, 0, 3]); b.ip = o.ip = new Ip(); b.tut = { g: D.G[0], s: 0 }; const Y = c => [c.p[0], c.p[1] + .4, c.p[2]], don = g => { D.adim(S.ADIM); adim(b, o, g, D, S.ADIM); adim(o, b, og, D, S.ADIM); b.ip.adim(Y(b), Y(o), D, S.ADIM); b.olay.length = o.olay.length = 0; };
  b.w = w; for (let i = 0; i < 240 + an; i++) don({ ...bosTus(), tut: true, x: Math.sin(i / 26) > 0 ? 1 : -1 }); b.ip.dolasik = false; const yol = Array.from({ length: N }, () => [0, 0, 0]), u = ucusYolu(b, o, { ...bosTus(), tut: true }, D, yol, true); let en = 0, a = 0;
  for (; a < 320; a++) { if (a % 4 === 0) en = Math.max(en, Math.hypot(...b.p.map((v, e) => v - yol[a / 4][e]))); don(bosTus()); if (a > 2 && (b.yer || b.tut)) break; } bak(`bırakma, w=${w}, ${an}: yol`, en, .3);
}
// titreme: elin bir piksellik oynaması yönü değiştirmez, gerçek dönüşü yakından izler
{ const q = { yaw: 0, pit: 0 }, dt = 1 / 165; let en = 0; for (let i = 0; i < 40; i++) nisanYonu(q, dt); const y0 = nisanYonu(q, dt); for (let i = 0; i < 200; i++) { q.yaw = (i % 3 - 1) * .0022; q.pit = (i % 2) * .0022; const y = nisanYonu(q, dt); en = Math.max(en, Math.hypot(...y.map((v, e) => v - y0[e]))); } bak('bir piksel titreme', en, 1e-9);
  for (let i = 0; i < 165; i++) { q.yaw += .01; nisanYonu(q, dt); } for (let i = 0; i < 40; i++) nisanYonu(q, dt); const y = nisanYonu(q, dt), e = pitten(q.pit); bak('dönüş sonrası sapma', Math.abs(Math.atan2(y[0], y[2]) - q.yaw), .0036); bak('açı', Math.abs(aciya(e) - q.pit), 1e-9); }
console.log('hesap', (sure / say).toFixed(2), 'ms / kare'); console.log(hata ? hata + ' HATA' : 'hepsi tamam'); process.exit(hata ? 1 : 0);
