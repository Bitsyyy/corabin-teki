import { createRequire } from 'module'; const t = createRequire(import.meta.url)('/home/user/tara.js'); const { b, p } = await t('/home/user/ct/cikti/corabin-teki.html?dene&gri', { w: 1280, h: 720 });
const son = [], g = async (n, z = 400) => { await p.waitForTimeout(z); await p.screenshot({ path: `/home/user/u${n}.png`, timeout: 60000 }); }; await p.waitForTimeout(3000); await g(1);
await p.evaluate(() => { __ct.game.settings({ quality: 'low' }); return __ct.game.start({ chapter: 'camasir-odasi', mode: 'solo' }); }); await g(2, 1500);
await p.keyboard.press('Escape'); await g(3, 700); console.log('duraklatınca süre durdu', await p.evaluate(async () => { const a = __ct.B.sure; await new Promise(r => setTimeout(r, 500)); return a === __ct.B.sure; }));
await p.evaluate(() => { __ct.game.resume(); __ct.B.c.forEach((c, i) => { c.p = [-19 + i, 13.5, 4]; c.v = [0, 0, 0]; }); }); await g(4, 9000); await b.close();
