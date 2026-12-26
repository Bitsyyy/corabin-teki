// Çorapların birbirine bağırdığı konuşma balonu. Ekranda hep aynı boydadır, bağıran görünmüyorsa ekranın kenarında durur.
const YAZI = {
  tr: { birak: 'BIRAK!', birakma: 'BIRAKMA!', tutuyor: 'BİN HADİ!', salla: 'SALLA!' },
  en: { birak: 'LET GO!', birakma: 'DON\'T LET GO!', tutuyor: 'HOP IN!', salla: 'SWING ME!' },
  de: { birak: 'LASS LOS!', birakma: 'FESTHALTEN!', tutuyor: 'STEIG EIN!', salla: 'SCHAUKEL!' },
}, RENK = { birak: ['#e5432d', '#fff6e2'], birakma: ['#ffd23f', '#3a2413'], tutuyor: ['#fff6e2', '#3a2413'], salla: ['#1f8a8c', '#fff6e2'] };
// İlk seferde ne yapılacağını anlatan yazı: [tutan oyuncuya, tek kişilikte, çevrimiçinde bağıran oyuncuya]
const ANLAT = {
  tr: { birak: ['Ortağın sepette! E\'yi bırak, onu uçur.', 'Sepet dolu! Tab ile ipteki çoraba geç, E\'ye basma: sepet uçar.', 'Sepettesin! Ortağına bağır: BIRAK!'], birakma: ['Bırakma! Sen tuttukça açık kalır.', 'Bu çorap tutuyor. Tab ile ötekine geç, sen ilerle.'], tutuyor: ['Sepet indi. Bırakma, ortağın binsin!', 'Sepet indi. Tab ile ötekine geç, sepete bin.'], salla: ['Ortağın aşağıda sarkıyor. Yön tuşlarıyla onu salla!', 'Aşağıdaki sarkıyor. E basılıyken Tab ile üsttekine geç, yön tuşlarıyla salla!', 'Sarkıyorsun! Ortağına bağır: SALLA!'] },
  en: { birak: ['Your partner is in the basket! Let go of E to launch them.', 'Basket is full! Tab to the hanging sock without holding E: up it goes.', 'You are in the basket! Shout: LET GO!'], birakma: ['Don\'t let go! It stays open while you hold.', 'This sock is holding. Tab to the other one and move on.'], tutuyor: ['The basket is down. Hold on until your partner hops in!', 'The basket is down. Tab to the other sock and hop in.'], salla: ['Your partner dangles below. Swing them with the move keys!', 'Hold E, Tab to the upper sock, then swing the lower one with the move keys!', 'You are dangling! Shout: SWING ME!'] },
  de: { birak: ['Dein Partner sitzt im Korb! Lass E los und schleudere ihn hoch.', 'Der Korb ist voll! Mit Tab zur hängenden Socke, ohne E zu halten: Er fliegt los.', 'Du sitzt im Korb! Ruf: LASS LOS!'], birakma: ['Nicht loslassen! Es bleibt offen, solange du hältst.', 'Diese Socke hält fest. Mit Tab zur anderen wechseln und weitergehen.'], tutuyor: ['Der Korb ist unten. Halt fest, bis dein Partner einsteigt!', 'Der Korb ist unten. Mit Tab zur anderen Socke wechseln und einsteigen.'], salla: ['Dein Partner baumelt unter dir. Schaukle ihn mit den Lauftasten!', 'Halte E, wechsle mit Tab zur oberen Socke und schaukle die untere mit den Lauftasten!', 'Du baumelst! Ruf: SCHAUKEL!'] },
};
export function balonYap({ THREE, sahne, c, ui, mod, aktif, kam }) {
  const gorulen = new Set(), dilOku = () => { const d = document.querySelector('.ct')?.lang; return YAZI[d] ? d : 'tr'; };
  const o = new THREE.Group(), doku = {}, B = [0, 1].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, sizeAttenuation: false })); s.center.set(.5, 0); s.renderOrder = 8; s.visible = false; o.add(s); return { s, ad: null, k: 0, t: 0 }; });
  const ciz = (ad, dil) => { const a = ad + dil; if (doku[a]) return doku[a]; const c = document.createElement('canvas'), x = c.getContext('2d'), y = YAZI[dil][ad], [zemin, yazi] = RENK[ad], f = '800 76px "CT Dar","Arial Narrow",system-ui,sans-serif'; x.font = f; const w = Math.ceil(x.measureText(y).width) + 84; c.width = w; c.height = 168;
    x.beginPath(); x.roundRect(8, 8, w - 16, 116, 40); x.moveTo(w / 2 - 24, 120); x.lineTo(w / 2, 158); x.lineTo(w / 2 + 24, 120); x.lineJoin = 'round'; x.lineWidth = 12; x.strokeStyle = '#3a2413'; x.stroke(); x.fillStyle = zemin; x.fill(); x.font = f; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = yazi; x.fillText(y, w / 2, 70);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.userData = { en: w / 168 }; return doku[a] = t; };
  const G = new THREE.Vector3(); // ekrandan taşan balonu kenara çeker
  const kenar = (p, q, olcek) => { q.updateMatrixWorld(); G.copy(p).applyMatrix4(q.matrixWorldInverse); const ty = Math.tan(q.fov * Math.PI / 360), tx = ty * q.aspect, arka = G.z > -.2, d = Math.max(.3, Math.abs(G.z)); let x = G.x / d / tx, y = G.y / d / ty; if (arka) { const l = Math.max(Math.abs(x), .01); x = Math.sign(x || 1) * Math.max(1, l); }
    const ex = 1 - olcek.x / tx / 2 - .03, X = Math.max(-ex, Math.min(ex, x)), Y = Math.max(-.45, Math.min(.5, y)); if (!arka && X === x && Y === y) return; p.set(X * d * tx, Y * d * ty, -d).applyMatrix4(q.matrixWorld); };
  sahne.add(o); let bitti = false;
  return {
    o, kapat() { bitti = true; },
    update(dt, isler) {
      const dil = dilOku(); if (bitti) isler = [null, null];
      B.forEach((b, i) => {
        const ad = isler[i]; if (ad && !gorulen.has(ad)) { const y = ANLAT[dil][ad][mod() === 'solo' ? 1 : mod() === 'online' && aktif() !== (ad === 'tutuyor' ? i : 1 - i) ? 2 : 0]; if (y) { gorulen.add(ad); ui.toast?.(y); } }
        if (!ad) b.bos = true; if (ad && (ad !== b.ad || b.bos)) { b.bos = false; b.ad = ad; b.k = 0; b.t = 0; b.s.material.map = ciz(ad, dil); b.s.material.needsUpdate = true; }
        b.t += dt; b.k += ((ad && (ad === 'birak' || ad === 'salla' || b.t < 3.5) ? 1 : 0) - b.k) * (1 - Math.exp(-dt * 16)); b.s.visible = b.k > .03; if (!b.s.visible) return;
        const acele = b.ad === 'birak' || b.ad === 'salla', n = b.k * (1 + (b.t < .25 ? .25 * Math.sin(b.t / .25 * Math.PI) : 0) + (acele ? .07 * Math.sin(b.t * 13) : 0)), h = .085 * n; b.s.scale.set(h * b.s.material.map.userData.en, h, 1);
        b.s.position.set(c[i].p[0], c[i].p[1] + 1.4, c[i].p[2]); if (mod() !== 'local') kenar(b.s.position, kam()[aktif()].k, b.s.scale); b.s.material.rotation = b.ad === 'birak' ? .05 * Math.sin(b.t * 17) : 0;
      });
    },
    dispose() { for (const a in doku) doku[a].dispose(); for (const b of B) b.s.material.dispose(); o.removeFromParent(); },
  };
}
