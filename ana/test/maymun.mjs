// Dört bölümde rastgele yerlere bırakılan çorap: durunca titriyor mu, sıkışıp kalıyor mu, fırlatınca eşyaya gömülüyor ya da dünyadan çıkıyor mu
import { chromium } from 'playwright-core'; import fs from 'fs';
const yol = fs.statSync('/opt/pw-browsers/chromium').isFile() ? '/opt/pw-browsers/chromium' : undefined, b = await chromium.launch({ executablePath: yol, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const N = +(process.argv[2] || 150), hepsi = process.argv[3] ? [process.argv[3]] : ['camasir-odasi', 'camasir-ipi', 'yatak-alti', 'cekmece'];
await Promise.all(hepsi.map(async ad => {
  const p = await b.newPage({ viewport: { width: 320, height: 180 } }); p.on('pageerror', e => console.log('HATA', ad, e.stack.slice(0, 500))); await p.goto('file:///home/user/ct/cikti/corabin-teki.html?dene');
  const r = await p.evaluate(async ([ad, N]) => {
    const c = __ct; c.game.settings({ quality: 'low' }); c.durdur(); c.renderer.render = () => {}; await c.game.start({ chapter: ad, mode: 'solo' }); const B = c.B, D = B.D, { adim, yeniCorap, bosTus, konum, Ip } = c.fz;
    let t = 7; const rs = () => (t = (t * 16807) % 2147483647) / 2147483647, bos = (q, r = .3) => !D.dolu(q[0], q[1] + .3, q[2], r) && !D.dolu(q[0], q[1] + .7, q[2], r);
    const mer = [...B.m.spawns.map(s => s.p), ...B.m.checkpoints.flatMap(k => k.spawns.map(s => s.p)), B.m.goal.c, ...D.G.filter(g => g.p).map(g => g.p)], yer = [];
    for (let z = 0; yer.length < N && z < N * 60; z++) { const m = mer[Math.floor(rs() * mer.length)], q = [m[0] + (rs() - .5) * 14, m[1] + (rs() - .3) * 6, m[2] + (rs() - .5) * 14]; if (!bos(q)) continue; let i = 0; while (i++ < 120 && !D.dolu(q[0], q[1] + .2, q[2], .28)) q[1] -= .1; if (i > 119) continue; q[1] += .12; if (bos(q, .28)) yer.push(q); }
    const S = { titrek: [], sikisik: [], gomulu: [], hizli: [], kosede: [] }, y3 = q => q.map(v => +v.toFixed(2)).join(' '), u = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    for (const q of yer) {
      const a = yeniCorap(), o = yeniCorap(); a.no = 0; o.no = 1; a.ip = o.ip = new Ip(); const kos = (sn, f) => { for (let i = 0; i < sn * 120; i++) { D.adim(1 / 120); const g = bosTus(), h = bosTus(); h.tut = true; f?.(g, i / 120); adim(a, o, g, D, 1 / 120); adim(o, a, h, D, 1 / 120); a.ip.adim([a.p[0], a.p[1] + .4, a.p[2]], [o.p[0], o.p[1] + .4, o.p[2]], D, 1 / 120); a.olay.length = o.olay.length = 0; if (a.dus || o.dus) return false; } return true; };
      let ok = null; for (let k = 0; k < 8 && !ok; k++) { const w = [q[0] + Math.cos(k * .785) * .8, q[1], q[2] + Math.sin(k * .785) * .8]; if (bos(w)) ok = w; } if (!ok) continue;
      konum(a, q); konum(o, ok); if (!kos(2)) continue; const d = [...a.p]; let tit = 0; const tas = a.zemin?._o; if (!kos(.6, () => { tit = Math.max(tit, u(a.p, d)); })) continue; if (tit > .05 && !tas && !a.sers) S.titrek.push(y3(q) + ' ±' + tit.toFixed(2) + (a.yer ? '' : ' havada') + ' ' + (a.zemin?.id || ''));
      const ev = [...a.p], ov = [...o.p]; let en = 0, enY = 0; for (let k = 0; k < 8; k++) { konum(a, ev); konum(o, ov); kos(.2); const s = [...a.p]; if (!kos(1.1, (g, t) => { g.x = Math.cos(k * .785); g.z = Math.sin(k * .785); g.zip = t % .4 < .01; g.zipBas = true; })) { en = 9; break; } en = Math.max(en, Math.hypot(a.p[0] - s[0], a.p[2] - s[2])); }
      if (en < .9) S.sikisik.push(y3(ev) + ' en çok ' + en.toFixed(2) + ' ' + (a.zemin?.id || 'havada'));
      for (let k = 0; k < 3; k++) { konum(a, ev); konum(o, ov); kos(.3); const h = rs() * 6.28, e = .3 + rs() * 1.1, yon = [Math.cos(h) * Math.cos(e), Math.sin(e), Math.sin(h) * Math.cos(e)]; let gm = 0, ge = 0, hz = 0, yr = null; kos(4, (g, t) => { g.sapan = t < .85; g.yon = yon; const v = Math.hypot(...a.v); if (v > hz) hz = v; if (D.dolu(a.p[0], a.p[1] + .5, a.p[2], -.08)) { if (++gm > ge) { ge = gm; yr = [...a.p]; } } else gm = 0; }); if (ge > 8) S.gomulu.push(y3(yr) + ' ' + ge + ' adım'); if (hz > 29) S.hizli.push(y3(ev) + ' ' + hz.toFixed(0)); }
    } return { n: yer.length, ...Object.fromEntries(Object.entries(S).map(([k, v]) => [k, [v.length, v.slice(0, 12)]])) };
  }, [ad, N]); console.log(ad, JSON.stringify(r, null, 1)); }));
await b.close();
