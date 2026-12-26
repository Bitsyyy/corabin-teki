// bot.mjs'in açtığı sayfa: derlenmiş oyun, deneme kipi
import { createRequire } from 'module'; const t = createRequire(import.meta.url)('/home/user/tara.js'); const { b, p: g } = await t('/home/user/ct/cikti/corabin-teki.html?dene', { w: 960, h: 540 }); const hata = []; g.on('pageerror', e => hata.push(e.message)); export { b, g, hata };
// betikler birden çok değer yollar (puppeteer gibi)
const ev = g.evaluate.bind(g); g.evaluate = (f, ...a) => ev(([k, a]) => (0, eval)('(' + k + ')')(...a), [f.toString(), a]);
