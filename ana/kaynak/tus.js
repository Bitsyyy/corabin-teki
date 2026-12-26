// Klavye, fare, oyun kolu -> oyun girdisi
const KL = [
  { sol: ['KeyA'], sag: ['KeyD'], ileri: ['KeyW'], geri: ['KeyS'], zip: ['Space'], tut: ['KeyE'], sapan: ['KeyF'], topla: ['KeyQ'], gec: ['Tab'], don: ['KeyR'] },
  { sol: ['ArrowLeft'], sag: ['ArrowRight'], ileri: ['ArrowUp'], geri: ['ArrowDown'], zip: ['ShiftRight'], tut: ['Enter', 'NumpadEnter'], sapan: ['ControlRight'], topla: ['Backspace'], gec: [], don: ['Delete'] },
];
export class Tuslar {
  constructor(el) {
    this.b = new Set(); this.yeni = new Set(); this.fx = this.fy = 0; this.acik = false; this.el = el; this.kilitDus = () => {};
    const bas = k => { if (!this.b.has(k)) this.yeni.add(k); this.b.add(k); };
    addEventListener('keydown', e => { if (!this.acik) return; if (/^(Tab|Space|Arrow|Backspace|Delete|Control|Enter|Numpad)/.test(e.code)) e.preventDefault(); if (!e.repeat) bas(e.code); });
    addEventListener('keyup', e => this.b.delete(e.code)); addEventListener('blur', () => this.b.clear());
    el.addEventListener('mousedown', e => { if (!this.acik) return; if (document.pointerLockElement !== el) { this.kilitle(); return; } bas('Fare' + e.button); });
    addEventListener('mouseup', e => this.b.delete('Fare' + e.button)); el.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('mousemove', e => { if (this.acik && document.pointerLockElement === el) { this.fx += Math.max(-200, Math.min(200, e.movementX)); this.fy += Math.max(-200, Math.min(200, e.movementY)); } });
    document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement === el) this.tutuldu = true; else { this.b.clear(); if (this.acik && this.tutuldu) { this.tutuldu = false; this.kilitDus(); } } });
  }
  kilitle() { try { this.el.requestPointerLock()?.catch?.(() => {}); } catch { /* kilit yoksa oklarla da oynanır */ } }
  ac(v) { this.acik = v; this.tutuldu = document.pointerLockElement === this.el && v; this.b.clear(); this.yeni.clear(); this.fx = this.fy = 0; if (v) this.kilitle(); else if (document.pointerLockElement) document.exitPointerLock(); }
  var(l) { return l.some(k => this.b.has(k)); } basti(l) { return l.some(k => this.yeni.has(k)); }
  // no: klavye düzeni, kol: oyun kolu sırası ya da -1. Dönen: ham girdi
  oku(no, kol, fare) {
    const K = KL[no], f = (a) => fare && this.b.has(a), fy = a => fare && this.yeni.has(a);
    const r = { x: (this.var(K.sag) ? 1 : 0) - (this.var(K.sol) ? 1 : 0), y: (this.var(K.ileri) ? 1 : 0) - (this.var(K.geri) ? 1 : 0), zip: this.basti(K.zip), zipBas: this.var(K.zip), tut: this.var(K.tut) || f('Fare0'), sapan: this.var(K.sapan) || f('Fare2'), topla: this.var(K.topla), gec: this.basti(K.gec), don: this.basti(K.don), bx: 0, by: 0, dur: false };
    const g = kol >= 0 ? navigator.getGamepads?.()[kol] : null;
    if (g) { const o = v => Math.abs(v) < .18 ? 0 : (v - Math.sign(v) * .18) / .82, B = i => !!g.buttons[i]?.pressed, e = (this['k' + kol] ||= {}), y = i => { const n = B(i) && !e[i]; e[i] = B(i); return n; }; r.x += o(g.axes[0]); r.y -= o(g.axes[1]); r.bx = o(g.axes[2]); r.by = o(g.axes[3]); r.zip = y(0) || r.zip; r.zipBas ||= B(0); r.tut ||= B(7); r.sapan ||= B(6); r.topla ||= B(2); r.gec = y(3) || r.gec; r.don = y(8) || r.don; r.dur = y(9); }
    const b = Math.hypot(r.x, r.y); if (b > 1) { r.x /= b; r.y /= b; } return r;
  }
  fare() { const r = [this.fx, this.fy]; this.fx = this.fy = 0; return r; }
  son() { this.yeni.clear(); }
}
export const kolSayisi = () => [...(navigator.getGamepads?.() || [])].filter(Boolean).map(g => g.index);
