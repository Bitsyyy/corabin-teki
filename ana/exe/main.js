const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns,CalculateNativeWinOcclusion');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('force_high_performance_gpu');
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const p = new BrowserWindow({ width: 1280, height: 720, minWidth: 800, minHeight: 450, fullscreen: true, show: false, backgroundColor: '#f3e6cf', autoHideMenuBar: true, webPreferences: { backgroundThrottling: false, contextIsolation: true, nodeIntegration: false } });
  p.once('ready-to-show', () => p.show());
  p.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  p.webContents.on('before-input-event', (o, t) => { if (t.type === 'keyDown' && (t.key === 'F11' || (t.key === 'Enter' && t.alt))) { p.setFullScreen(!p.isFullScreen()); o.preventDefault(); } });
  p.loadFile(path.join(__dirname, 'oyun.html'));
});
app.on('window-all-closed', () => app.quit());
