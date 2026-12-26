// kişilik: her çorabın kendi lafı var, balon çıkar ve kapanır, bakış alanı dolar, dört bölümde hata yok
import { chromium } from 'playwright-core'; import fs from 'fs';
const yol = ['/opt/pw-browsers/chromium_headless_shell', '/opt/pw-browsers/chromium'].find(y => fs.existsSync(y) && fs.statSync(y).isFile()), S = process.env.SAYFA || '/home/user/ct/cikti/corabin-teki.html';
const b = await chromium.launch({ executablePath: yol, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 480, height: 270 } });
const bak = (ad, v, x = '') => { console.log(v ? 'ok ' : 'HATA', ad, x); if (!v) process.exitCode = 1; }; p.on('pageerror', e => bak('sayfa hatası', false, e.stack.slice(0, 500)));
await p.goto(`file://${S}?dene`); await p.waitForFunction('window.__ct');
for (const [ad, mod, x, y] of [['camasir-odasi', 'solo', 'kedi', 'yumurta'], ['camasir-ipi', 'local', 'kapibara', 'muz'], ['yatak-alti', 'solo', 'corap', 'kedi'], ['cekmece', 'local', 'muz', 'corap']]) {
  const r = await p.evaluate(async ([ad, mod, x, y]) => {
    __ct.durdur(); localStorage.setItem('ct-acilis', '1'); __ct.game.settings({ quality: 'low' }); __ct.ui.selection[0] = { karakter: x, renk: 0 }; __ct.ui.selection[1] = { karakter: y, renk: 0 }; await __ct.game.start({ chapter: ad, mode: mod }); __ct.renderer.render = () => {};
    const B = __ct.B, laf = new Set(), yuz = new Set(); let bak = 0, nan = 0; const E = B.ek.poz; B.ek.poz = (i, s) => { const r = E(i, s); if (r.faceTo) bak++; yuz.add(r.expression); return r; };
    for (let i = 0; i < 60 * 40; i++) { __ct.tus.b = new Set(i % 900 > 700 ? ['KeyW'] : []); __ct.kare(1 / 60); if (i % 20 === 0) document.querySelectorAll('#arayuz [aria-hidden] span').forEach(e => { if (getComputedStyle(e.parentElement).opacity > .5 || +e.style.opacity > .5) laf.add(e.textContent); }); if (![...B.k[0].group.position].every(Number.isFinite)) nan++; }
    return { laf: [...laf].filter(Boolean), yuz: [...yuz], bak, nan, kar: B.k.map(k => k.options.karakter) };
  }, [ad, mod, x, y]);
  bak(ad + ' ' + mod, r.laf.length >= 2 && r.bak > 100 && !r.nan && r.kar[0] === x, JSON.stringify(r));
}
await b.close();
