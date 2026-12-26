import { S, Dunya, yeniCorap, bosTus, adim, konum } from '/mnt/project-files/corabin-teki/ana/kaynak/fizik.js';
// yalnız sıcak hava sütunu: haritadaki değerlerle
const D = new Dunya({ colliders: [{ id: 'z', type: 'box', c: [0, 9.6, 0], h: [2, 1, 2] }], zones: [{ id: 'w', type: 'wind', c: [0, 14.1, 0], h: [1.4, 5.5, 1.5], force: [0, 34, 0] }] });
for (const w of [0, 1]) { const b = yeniCorap(), o = yeniCorap(); konum(b, [0, 10.7, 0]); konum(o, [0, 10.7, .5]); let mx = 0; for (let i = 0; i < 360; i++) { D.adim(S.ADIM); b.w = w; const g = bosTus(); g.zip = i === 20; g.zipBas = true; adim(b, { ...o, p: [b.p[0], b.p[1], b.p[2] + .5] }, g, D, S.ADIM); b.w = w; mx = Math.max(mx, b.p[1]); } console.log(w ? 'ıslak' : 'kuru', 'en yüksek', mx.toFixed(1)); }
