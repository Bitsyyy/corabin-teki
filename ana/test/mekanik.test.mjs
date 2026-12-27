// Tuşlar gerçek oyunda ne yapıyor: 165 Hz ekranda zıplama kaçmaz, hareket pürüzsüz çizilir, Tab ve menü yanlış fırlatmaz, asılıyken Tab düşürmez
import { chromium } from 'playwright-core'; import fs from 'fs';
const yol = fs.statSync('/opt/pw-browsers/chromium').isFile() ? '/opt/pw-browsers/chromium' : undefined, b = await chromium.launch({ executablePath: yol, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 320, height: 180 } }); let hata = 0; p.on('pageerror', e => { hata++; console.log('HATA', e.stack.slice(0, 600)); });
const bak = (ad, v, x = '') => { if (!v) hata++; console.log(v ? 'ok  ' : 'HATA', ad, x); };
await p.goto('file:///home/user/ct/cikti/corabin-teki.html?dene');
const basla = (ad, mode = 'solo') => p.evaluate(async ([ad, mode]) => {
  const c = window.__ct; c.game.settings({ quality: 'low' }); c.durdur(); c.renderer.render = () => {}; await c.game.start({ chapter: ad, mode });
  window.HZ = 165; window.kos = (sn, f) => { const n = Math.round(sn * HZ); for (let i = 0; i < n; i++) { f?.(i); c.kare(1 / HZ); } };
  window.bas = k => { c.tus.acik = true; dispatchEvent(new KeyboardEvent('keydown', { code: k })); }; window.cek = k => dispatchEvent(new KeyboardEvent('keyup', { code: k })); window.vur = k => { bas(k); c.kare(1 / HZ); cek(k); };
  for (let i = 0; i < 40 && c.B.ek.kilit(); i++) { vur('Space'); kos(.5); } kos(4); c.B.m.spawns.forEach((s, i) => c.fz.konum(c.B.c[i], s.p, s.yaw)); kos(.6);
}, [ad, mode]);
await basla('yatak-alti');
for (const hz of [60, 144, 165, 240]) { const n = await p.evaluate(hz => { HZ = hz; let n = 0; for (let i = 0; i < 30; i++) { const b = __ct.B.c[0]; vur('Space'); kos(.05); if (b.v[1] > 1) n++; kos(.9 + i * .0013); } return n; }, hz); bak(`${hz} Hz ekranda 30 zıplama tuşu`, n === 30, n + '/30'); }
bak('koşarken her karede ilerler (165 Hz)', ...(await p.evaluate(() => { HZ = 165; bas('KeyA'); kos(.4); const g = __ct.B.k[__ct.B.aktif].group.position, d = []; let x = g.clone(); kos(.3, () => { d.push(g.distanceTo(x)); x = g.clone(); }); cek('KeyA'); d.shift(); const o = d.reduce((a, v) => a + v) / d.length; return [Math.min(...d) > o * .6 && Math.max(...d) < o * 1.4, `en az ${Math.min(...d).toFixed(4)}, ortalama ${o.toFixed(4)}, en çok ${Math.max(...d).toFixed(4)}`]; })));
const kur = () => p.evaluate(() => { const B = __ct.B; ['KeyW', 'KeyA', 'KeyE', 'KeyF', 'KeyQ'].forEach(cek); B.m.spawns.forEach((s, i) => __ct.fz.konum(B.c[i], s.p, s.yaw)); B.aktif = 0; kos(1); });
await kur(); bak('sapan gerilmişken Tab fırlatmaz', ...(await p.evaluate(() => { const B = __ct.B; bas('KeyF'); kos(.6); const g = B.c[0].sapan; vur('Tab'); cek('KeyF'); kos(.3); return [g > .5 && B.c[0].v[1] < 2 && B.c[0].ucus <= 0, `gerim ${g.toFixed(2)}, uçuş ${B.c[0].ucus.toFixed(2)}`]; })));
await kur(); bak('sapan gerilmişken Boşluk vazgeçirir', ...(await p.evaluate(() => { const B = __ct.B; bas('KeyF'); kos(.5); vur('Space'); kos(.2); const s = B.c[0].sapan; cek('KeyF'); kos(.2); return [s === 0 && B.c[0].ucus <= 0, `gerim ${s.toFixed(2)}, uçuş ${B.c[0].ucus.toFixed(2)}`]; })));
await kur(); bak('normal fırlatma çalışır', ...(await p.evaluate(() => { const B = __ct.B; bas('KeyF'); kos(.6); cek('KeyF'); kos(.1); return [B.c[0].ucus > 1 && B.c[0].v[1] > 5, '']; })));
const as = () => p.evaluate(() => { const B = __ct.B, G = B.D.G.filter(g => g.p && !g.kay && !g.acik && !g.kol && g.kind !== 'rope').find(g => __ct.fz.tutYer && !B.D.dolu(g.p[0] + (g.n?.[0] || 0) * .4, g.p[1] - .4, g.p[2] + (g.n?.[2] || 0) * .4, .3)); B.aktif = 1; const b = B.c[1]; __ct.fz.konum(b, [G.p[0] + (g => g ? g[0] : 0)(G.n) * .4, G.p[1] - .8, G.p[2] + (G.n?.[2] || 0) * .4], 0); __ct.fz.konum(B.c[0], [b.p[0] + .9, b.p[1], b.p[2]], 0); bas('KeyE'); kos(1); return !!b.tut?.g; });
await kur(); bak('kanca tutulur', await as());
bak('asılı çoraba Tab ile dönünce düşmez', ...(await p.evaluate(() => { const B = __ct.B; cek('KeyE'); B.c[1].tut && 0; bas('KeyE'); vur('Tab'); cek('KeyE'); kos(.5); const a = !!B.c[1].tut?.g; vur('Tab'); kos(1); const s = !!B.c[1].tut?.g; bas('KeyA'); kos(.5); cek('KeyA'); const w = !!B.c[1].tut?.g; vur('Space'); kos(.1); return [a && s && w && !B.c[1].tut?.g, `ayrılınca ${a}, dönünce ${s}, sallanınca ${w}, zıplayınca ${!!B.c[1].tut?.g}`]; })));
await kur(); bak('Tab ile geçilen çorapta Q hemen çeker', ...(await p.evaluate(() => { const B = __ct.B; bas('KeyA'); kos(.7); cek('KeyA'); kos(.3); const o = () => Math.hypot(...B.c[0].p.map((v, i) => v - B.c[1].p[i])), a = o(); vur('Tab'); kos(.2); bas('KeyQ'); kos(1.2); cek('KeyQ'); return [a > 2 && o() < 1.5, `${a.toFixed(1)} -> ${o().toFixed(1)}`]; })));
await b.close(); console.log(hata ? hata + ' HATA' : 'hepsi tamam'); process.exit(hata ? 1 : 0);
