import { createRequire } from 'module'; const t = createRequire(import.meta.url)('/home/user/tara.js');
const { b, p } = await t('/home/user/ct/cikti/corabin-teki.html?dene' + (process.argv[2] || ''), { w: 1280, h: 720 }); const ek = i => p.screenshot({ path: `/home/user/g${i}.png` });
await p.evaluate(async () => { __ct.durdur(); __ct.game.settings({ quality: 'low' }); await __ct.game.start({ chapter: 'camasir-odasi', mode: 'solo' }); document.querySelector('.g')?.style.setProperty('display', 'none'); });
const kos = (sn, tuslar = [], ek = '') => p.evaluate(([sn, l, ek]) => { const T = __ct.tus; T.b = new Set(l); T.yeni = new Set(l); eval(ek); const n = Math.round(sn * 60), W = __ct.renderer.render; for (let i = 0; i < n; i++) { if (i < n - 1) __ct.renderer.render = () => {}; else __ct.renderer.render = W; __ct.kare(1 / 60); } T.b.clear(); const B = __ct.B; return JSON.stringify({ a: B.aktif, p: B.c.map(c => c.p.map(v => +v.toFixed(2))), w: B.c.map(c => +c.w.toFixed(2)), tut: B.c.map(c => !!c.tut), cp: B.cp }); }, [sn, tuslar, ek]);
console.log(await kos(+(process.argv[3] || 3.3))); await ek(1);
console.log('yürü', await kos(1.2, ['KeyW'])); await ek(2);
console.log('sapan', await kos(.8, ['KeyF'], 'const q=__ct.B;q.kam[q.aktif].pit=.1')); await ek(3); console.log('uçuş', await kos(.5)); await ek(4); console.log('indi', await kos(1.5)); await ek(5);
await p.evaluate(() => __ct.game.start({ chapter: 'camasir-odasi', mode: 'local' })); await kos(3.3); console.log(await kos(.1)); await ek(6); await b.close();
