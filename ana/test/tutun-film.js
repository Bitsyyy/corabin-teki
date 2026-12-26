// tutunma film şeridi: uzan, yakala, asıl, sallan, bırak; yandan kamera, kare kare
import { createRequire } from 'module'; import fs from 'fs'; const t = createRequire(import.meta.url)('/home/user/tara.js');
const { b, p } = await t('/home/user/ct/cikti/corabin-teki.html?dene', { w: 420, h: 480 }); const cik = process.argv[2] || '/tmp/film'; fs.mkdirSync(cik, { recursive: true });
await p.evaluate(async () => { __ct.durdur(); __ct.game.settings({ quality: 'mid', music: 0, sfx: 0, ambience: 0 }); await __ct.game.start({ chapter: 'camasir-odasi', mode: 'solo' }); });
console.log(await p.evaluate(() => JSON.stringify(__ct.B.D.G.map(g => [g.id, g.kind, g.p?.map(v => +v.toFixed(1)), g.b?.map?.(v => +v.toFixed(1))]).slice(0, 80))));
const ids = (process.argv[3] || '').split(',').filter(Boolean);
for (const id of ids) { const l = await p.evaluate(id => { const C = __ct, B = C.B, T = C.THREE, g = B.D.G.find(g => g.id === id), b = B.c[B.aktif], o = B.c[1 - B.aktif], P = C.fz.tutYer(g, ...b.p, .5); const n = g.n && Math.hypot(...g.n) > .1 ? g.n : [0, 0, 1], f = Math.hypot(n[0], n[2]) > .1 ? [n[0], n[2]] : [0, 1];
    C.fz.konum(b, [P[0] + f[0] * .5, P[1] - 2.3, P[2] + f[1] * .5], 0); C.fz.konum(o, [P[0] + f[0] * .6 + 1, P[1] - 2.3, P[2] + f[1] * .6], 0); B.kam.forEach(k => k.giris = 0);
    const cam = new T.PerspectiveCamera(38, 420 / 480, .05, 300), yan = [f[1], -f[0]], R = C.renderer.render, kare = [], log = [], W = C.renderer.domElement; C.renderer.setSize(420, 480); b.v = [0, 9.5, 0]; b.yer = false;
    for (let i = 0; i < 132; i++) { const K = C.tus; K.b = new Set(); K.yeni = new Set(); if (i > 3 && i < 105) K.b.add('KeyE'); if (b.tut && i > 30 && i < 105) { const s = b.v[0] * yan[0] + b.v[2] * yan[1], q = B.kam[B.aktif]; K.b.add((Math.abs(s) < .2 ? Math.floor(i / 20) % 2 : s > 0) ? 'KeyD' : 'KeyA'); }
      C.renderer.render = () => {}; C.kare(1 / 60); C.renderer.render = R; if (i % 11 === 4) { cam.position.set(P[0] + f[0] * 4.2 + yan[0] * 1.6, P[1] + .1, P[2] + f[1] * 4.2 + yan[1] * 1.6); cam.lookAt(P[0], P[1] - .7, P[2]); C.renderer.render(B.sahne, cam); kare.push(W.toDataURL('image/jpeg', .85)); log.push([i, b.tut ? 'tut' : b.uzan ? 'uzan' : '-', b.p.map((v, e) => +(v - P[e]).toFixed(2)).join(' ')].join(' ')); } } return { kare, log, kind: g.kind }; }, id);
  l.kare.forEach((k, i) => fs.writeFileSync(`${cik}/${id}-${String(i).padStart(2, '0')}.jpg`, Buffer.from(k.split(',')[1], 'base64'))); console.log(id, l.kind, l.log.join(' | ')); }
await b.close();
