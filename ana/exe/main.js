const { app, BrowserWindow, Menu, shell, net } = require('electron');
const path = require('path'), fs = require('fs'), zlib = require('zlib'), crypto = require('crypto');
// Otomatik güncelleme: açılışta bu adresteki surum.json'a bakar, yeniyse yalnız oyun dosyasını indirir. Adres değişirse tek yer burası.
const INDIRME = 'https://github.com/Bitsyyy/corabin-teki/releases/latest/download/';
const KABUK = 1, PAKET = require('./package.json').surum || 0; // KABUK: exe'nin kendisi değişirse artar, o zaman yeni klasör gerekir
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns,CalculateNativeWinOcclusion');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('force_high_performance_gpu');
const olc = process.argv.map(a => /^--olc=(.+)$/.exec(a)?.[1]).find(Boolean); // hız ölçümü: her bölümü 6 sn çizer, sonucu dosyaya yazıp kapanır
if (olc) app.setPath('userData', path.join(app.getPath('temp'), 'corabin-teki-olcum'));
const OLCUM = `(async () => { const bekle = s => new Promise(r => setTimeout(r, s * 1000)), son = {}; await bekle(3); const g = __ct.renderer.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); son.kart = x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''; son.pencere = [innerWidth, innerHeight, devicePixelRatio]; __ct.game.settings({ music: 0, sfx: 0, ambience: 0 });
for (const quality of ['high', 'mid', 'low']) for (const chapter of ['camasir-odasi', 'camasir-ipi', 'yatak-alti', 'cekmece']) { __ct.game.settings({ quality }); const t0 = performance.now(); await __ct.game.start({ chapter, mode: 'solo' }); const yukleme = Math.round(performance.now() - t0); await bekle(1.5); const d = []; let e = performance.now(); const bit = e + 5000; await new Promise(r => { const f = t => { d.push(t - e); e = t; if (t < bit) requestAnimationFrame(f); else r(); }; requestAnimationFrame(f); }); d.sort((a, b) => a - b); son[quality + ' ' + chapter] = { yukleme, fps: Math.round(1000 / (d.reduce((a, b) => a + b) / d.length)), yavas_ms: Math.round(d[Math.floor(d.length * .99)]) }; } return son; })()`;
const adres = process.argv.map(a => /^--indirme=(http:\/\/127\.0\.0\.1:\d+\/)$/.exec(a)?.[1]).find(Boolean) || INDIRME; // yalnız yerel deneme için değişir
const ev = () => path.join(app.getPath('userData'), 'surum'), ozet = b => crypto.createHash('sha256').update(b).digest('hex');
function enYeni() { // indirilmiş sağlam sürüm paketten yeniyse onu, değilse paketi açar
  try { const k = JSON.parse(fs.readFileSync(path.join(ev(), 'kurulu.json'), 'utf8')), d = path.join(ev(), path.basename(k.dosya)); if (k.surum > PAKET && ozet(fs.readFileSync(d)) === k.ozet) return { surum: k.surum, dosya: d }; } catch { /* indirilmiş sürüm yok */ }
  return { surum: PAKET, dosya: path.join(__dirname, 'oyun.html') };
}
async function guncelle(simdiki) {
  const al = async a => { const c = new AbortController(), z = setTimeout(() => c.abort(), 10 * 60e3); try { const r = await net.fetch(a, { cache: 'no-store', signal: c.signal }); if (!r.ok) throw new Error(a + ' ' + r.status); return Buffer.from(await r.arrayBuffer()); } finally { clearTimeout(z); } };
  const k = JSON.parse((await al(adres + 'surum.json')).toString('utf8')); if (!Number.isInteger(k.surum) || k.surum <= simdiki || (k.kabuk || 1) > KABUK || !/^[\w.-]+$/.test(k.dosya)) return null;
  const g = await al(adres + k.dosya); if (ozet(g) !== k.sha256) throw new Error('indirilen dosya bozuk');
  const h = zlib.gunzipSync(g), ad = `oyun-${k.surum}.html`, d = path.join(ev(), ad); fs.mkdirSync(ev(), { recursive: true }); fs.writeFileSync(d + '.yeni', h); fs.renameSync(d + '.yeni', d);
  const j = path.join(ev(), 'kurulu.json'); fs.writeFileSync(j + '.yeni', JSON.stringify({ surum: k.surum, dosya: ad, ozet: ozet(h) })); fs.renameSync(j + '.yeni', j);
  for (const f of fs.readdirSync(ev())) if (/^oyun-\d+\.html$/.test(f) && f !== ad) try { fs.unlinkSync(path.join(ev(), f)); } catch { /* açık olabilir */ }
  return { surum: k.surum, dosya: d };
}
const HABER = `(() => { const d = document.createElement('button'); d.textContent = 'Yeni sürüm hazır. Geçmek için tıkla, istersen sonraki açılışta kendiliğinden gelir.'; d.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99999;padding:12px 20px;border:0;border-radius:12px;background:#e8442e;color:#fff3d6;font:600 16px system-ui;cursor:pointer;box-shadow:0 6px 20px #0006'; d.onclick = () => window.open('ct-guncelle:gec'); document.body.append(d); setTimeout(() => d.remove(), 25000); })()`;
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const simdi = enYeni(); let yeni = null;
  const p = new BrowserWindow({ width: 1280, height: 720, minWidth: 800, minHeight: 450, fullscreen: !olc, backgroundColor: '#0b3c40', icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true, webPreferences: { backgroundThrottling: false, contextIsolation: true, nodeIntegration: false } });
  p.webContents.setWindowOpenHandler(({ url }) => { if (/^ct-ekran:(tam|pencere)$/.test(url)) p.setFullScreen(url === 'ct-ekran:tam'); else if (url === 'ct-guncelle:gec' && yeni) p.loadFile(yeni.dosya); else if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  p.webContents.on('before-input-event', (o, t) => { if (t.type === 'keyDown' && (t.key === 'F11' || (t.key === 'Enter' && t.alt))) { p.setFullScreen(!p.isFullScreen()); o.preventDefault(); } });
  p.loadFile(simdi.dosya, olc ? { query: { dene: '1' } } : undefined);
  if (!olc) guncelle(simdi.surum).then(y => { if (y) { yeni = y; p.webContents.executeJavaScript(HABER).catch(() => {}); } }).catch(() => {}); // internet yoksa oyun olduğu gibi açılır
  if (olc) p.webContents.once('did-finish-load', () => p.webContents.executeJavaScript(OLCUM, true).catch(e => ({ hata: String(e) })).then(s => { require('fs').writeFileSync(olc, JSON.stringify(s, null, 1)); app.quit(); }));
});
app.on('window-all-closed', () => app.quit());
