// Çevrimiçi: PeerJS ile iki bilgisayar doğrudan bağlanır. Herkes kendi çorabının sahibidir, konumunu yollar: kendi tuşunda gecikme olmaz.
import Peer from 'peerjs';
const HARF = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ON = 'corabinteki-2-' /* iletiler değişince artar: farklı sürümler birbirinin odasına giremez */;
const kodYap = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), n => HARF[n % HARF.length]).join('');
export class Ag {
  constructor(olay) { this.olay = olay; this.peer = null; this.c = null; this.ev = false; this.rtt = 0; this.fark = null; this.yap = o => new Peer(...o); }
  get bagli() { return !!this.c?.open; }
  sunucu() { const q = new URLSearchParams(location.search).get('peer'); return q ? { host: q.split(':')[0], port: +q.split(':')[1], path: '/', secure: false, config: { iceServers: [] } } : {}; }
  kur(deneme = 0) {
    this.kapat(); this.ev = true; const kod = kodYap(), p = this.peer = this.yap([ON + kod, this.sunucu()]);
    return new Promise((ok, ret) => {
      p.on('open', () => { this.kod = kod; ok(kod); });
      p.on('error', e => { if (e.type === 'unavailable-id' && deneme < 4) this.kur(deneme + 1).then(ok, ret); else if (!this.bagli) ret({ reason: 'offline' }); });
      p.on('disconnected', () => setTimeout(() => this.peer === p && !p.destroyed && p.reconnect(), 1500));
      p.on('connection', c => { if (this.c?.open || this.bekleyen) { c.on('open', () => { c.send({ t: 'dolu' }); setTimeout(() => c.close(), 400); }); return; } this.bekleyen = c; const iptal = setTimeout(() => { if (this.bekleyen === c) { this.bekleyen = null; c.close(); } }, 15000); c.on('open', () => { clearTimeout(iptal); this.bekleyen = null; this.bagla(c); this.olay.katildi(); }); });
    });
  }
  katil(kod) {
    this.kapat(); this.ev = false; kod = String(kod).toUpperCase().replace(/[^A-Z0-9]/g, ''); const p = this.peer = this.yap([this.sunucu()]);
    return new Promise((ok, ret) => {
      let bitti = false; const dus = reason => { if (bitti) return; bitti = true; this.kapat(); ret({ reason }); }, z = setTimeout(() => dus('offline'), 18000);
      p.on('error', e => { if (!this.bagli) { clearTimeout(z); dus(e.type === 'peer-unavailable' ? 'notfound' : 'offline'); } });
      p.on('open', () => { const c = p.connect(ON + kod, { reliable: true }); c.on('open', () => { const ilk = m => { if (bitti) return; clearTimeout(z); if (m.t === 'dolu') return dus('full'); if (m.v !== SURUM) { c.send({ t: 'surum', v: SURUM }); this.olay.surumFarkli(m.v); return setTimeout(() => dus('version'), 300); } bitti = true; this.kod = kod; c.off('data', ilk); this.bagla(c); this.olay.mesaj(m); ok(); }; c.on('data', ilk); }); });
    });
  }
  bagla(c) { this.c = c; this.sonT = performance.now(); clearInterval(this.saatT); c.on('data', m => { if (m && typeof m === 'object') this.gelen(m); }); c.on('close', () => { if (this.c === c) { this.c = null; this.olay.gitti(); } }); c.on('iceStateChanged', s => { if ((s === 'failed' || s === 'closed') && this.c === c) c.close(); }); let onceki = performance.now(); this.saatT = setInterval(() => { if (this.c !== c) return; const an = performance.now(); if (an - onceki > 3000) this.sonT = an; onceki = an; // kendi sayfam donduysa suç ortakta değil
    if (performance.now() - this.sonT > 8000 && performance.now() > (this.bekle || 0)) { this.c = null; c.close(); clearInterval(this.saatT); return this.olay.gitti(); } if (performance.now() - this.sonT > 2500) this.zayifla(true); this.yolla({ t: 'p', a: performance.now() }); }, 1000); }
  zayifla(v) { if (!!this.zayif !== v) { this.zayif = v; this.olay.zayif?.(v); } }
  // karşı taraf bilerek ayrıldı: 8 sn beklemeden kapat, oda açık kalır
  ayrildi() { const c = this.c; this.c = null; clearInterval(this.saatT); this.zayifla(false); c?.close(); this.olay.gitti(true); }
  gelen(m) { this.sonT = performance.now(); if (m.t === 'd') this.bekle = 0; /* ortak yüklendi */ this.zayifla(false); if (m.t === 'p') return this.yolla({ t: 'q', a: m.a, s: this.olay.saat() }); if (m.t === 'q') { const r = performance.now() - m.a; this.rtt = this.rtt ? this.rtt * .8 + r * .2 : r; if (!this.ev) this.fark = m.s + r / 2000; return this.olay.saatGeldi?.(m.s + r / 2000); } this.olay.mesaj(m); }
  yolla(m) { if (this.c?.open) try { this.c.send(m); } catch { /* kapanırken */ } }
  // bekle: son iletinin yola çıkması için kapanış bu kadar ms gecikir
  kapat(bekle = 0) { clearInterval(this.saatT); const c = this.c, p = this.peer, son = () => { c?.close(); p?.destroy(); }; this.c = null; this.bekleyen = null; this.peer = null; this.rtt = 0; this.zayif = false; if (bekle && c) setTimeout(son, bekle); else son(); }
}
