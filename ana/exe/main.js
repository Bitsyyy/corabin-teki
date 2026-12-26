const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns,CalculateNativeWinOcclusion');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('force_high_performance_gpu');
const olc = process.argv.map(a => /^--olc=(.+)$/.exec(a)?.[1]).find(Boolean); // hız ölçümü: her bölümü 6 sn çizer, sonucu dosyaya yazıp kapanır
if (olc) app.setPath('userData', path.join(app.getPath('temp'), 'corabin-teki-olcum'));
const OLCUM = `(async () => { const bekle = s => new Promise(r => setTimeout(r, s * 1000)), son = {}; await bekle(3); const g = __ct.renderer.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); son.kart = x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''; son.pencere = [innerWidth, innerHeight, devicePixelRatio]; __ct.game.settings({ music: 0, sfx: 0, ambience: 0 });
for (const quality of ['high', 'mid', 'low']) for (const chapter of ['camasir-odasi', 'camasir-ipi', 'yatak-alti', 'cekmece']) { __ct.game.settings({ quality }); const t0 = performance.now(); await __ct.game.start({ chapter, mode: 'solo' }); const yukleme = Math.round(performance.now() - t0); await bekle(1.5); const d = []; let e = performance.now(); const bit = e + 5000; await new Promise(r => { const f = t => { d.push(t - e); e = t; if (t < bit) requestAnimationFrame(f); else r(); }; requestAnimationFrame(f); }); d.sort((a, b) => a - b); son[quality + ' ' + chapter] = { yukleme, fps: Math.round(1000 / (d.reduce((a, b) => a + b) / d.length)), yavas_ms: Math.round(d[Math.floor(d.length * .99)]) }; } return son; })()`;
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const p = new BrowserWindow({ width: 1280, height: 720, minWidth: 800, minHeight: 450, fullscreen: !olc, backgroundColor: '#0b3c40', icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true, webPreferences: { backgroundThrottling: false, contextIsolation: true, nodeIntegration: false } });
  p.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  p.webContents.on('before-input-event', (o, t) => { if (t.type === 'keyDown' && (t.key === 'F11' || (t.key === 'Enter' && t.alt))) { p.setFullScreen(!p.isFullScreen()); o.preventDefault(); } });
  p.loadFile(path.join(__dirname, 'oyun.html'), olc ? { query: { dene: '1' } } : undefined);
  if (olc) p.webContents.once('did-finish-load', () => p.webContents.executeJavaScript(OLCUM, true).catch(e => ({ hata: String(e) })).then(s => { require('fs').writeFileSync(olc, JSON.stringify(s, null, 1)); app.quit(); }));
});
app.on('window-all-closed', () => app.quit());
