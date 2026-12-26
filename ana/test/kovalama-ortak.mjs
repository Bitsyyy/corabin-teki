// kovalamaca denemelerinin ortak başlangıcı: oyunu açar, çorapları kovalamacanın kayıt yerine koyar, yolu izleyen bir oyuncu verir
import { createRequire } from 'module'; import fs from 'fs'; const t = createRequire(import.meta.url)('/home/user/tara.js');
export const ac = async (ek = '', mod = 'solo') => { const { b, p } = await t('/home/user/ct/cikti/corabin-teki.html?dene' + ek, { w: 960, h: 540 }); await p.evaluate(async mod => { __ct.durdur(); __ct.game.settings({ quality: 'mid', music: 0, sfx: 0, ambience: 0 }); await __ct.game.start({ chapter: 'camasir-odasi', mode: mod }); window.W = __ct.renderer.render; __ct.renderer.render = () => {};
  const B = () => __ct.B, bas = new Set(), ol = (t, k) => dispatchEvent(new KeyboardEvent(t, { code: k, bubbles: true }));
  window.A = { kov: () => B().ek_ || (B().ek_ = B().ek.bul?.('kovalama') || window.__kov), tus(l) { for (const k of [...bas]) if (!l.includes(k)) { ol('keyup', k); bas.delete(k); } for (const k of l) if (!bas.has(k)) { ol('keydown', k); bas.add(k); } },
    kur() { const V = B().m.kovalayan, n = B().m.checkpoints.findIndex(k => k.id === V.cp); B().cp = n < 0 ? B().m.checkpoints.length : n + 1; __ct.game.toCheckpoint(); __ct.game.resume(); __ct.tus.kilitDus = () => {}; B().kam.forEach(k => k.giris = 0); },
    // yolun d birim ilerisine koşar; hata: 0..1 dalgınlık
    kos(hedef, ek = []) { const c = B().c[B().aktif], q = B().kam[B().aktif], x = hedef[0] - c.p[0], z = hedef[2] - c.p[2]; q.yaw = Math.atan2(x, z); A.tus(['KeyW', ...ek]); }, };
  }, mod); return { b, p }; };
export const foto = async (p, ad) => { const u = await p.evaluate(() => { __ct.renderer.render = W; __ct.kare(1 / 60); const d = __ct.renderer.domElement.toDataURL('image/jpeg', .88); __ct.renderer.render = () => {}; return d; }); fs.writeFileSync(ad, Buffer.from(u.split(',')[1], 'base64')); };
