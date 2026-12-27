// Yatak Altı Ormanı'nın karanlığı ve feneri: biri kayışı tutup ışığı çevirir, öteki hüzmenin içinde yürür; karşıdaki otobüsün farı yanınca sıra ortağa geçer.
// Harita verisi: m.yatak.fener = { p, lens, yaw:[az,çok] }, m.yatak.far = { p, yon }. Yoksa parça hiç kurulmaz.
// Yazdığı durumlar: fenerA, fenerE (haritadaki fenerin dönüşü). 'fener' (kayış tutuluyor) ve 'far' (kalıcı) duzenek.js'indir.
// Çevrimiçi: ışığın yönüne kayışı tutan karar verir (saniyede en çok 8 ileti).
const kis = (v, a, b) => v < a ? a : v > b ? b : v, aci = a => Math.atan2(Math.sin(a), Math.cos(a)), yum = (h, dt) => 1 - Math.exp(-dt * h);
export const F = {
  KARA: [.08, .5, .44, .36, .24, .2, .2, .16], SAKIN: .08, // kayıt yerine göre karanlık; dev top gidince ortalık açılır
  HIZ: 2.4, ACI: .23, MENZIL: 15, FAR_ACI: .27, FAR_MENZIL: 14, EGIM: [-.4, .16], DUSUK: -.46, // dönüş hızı (radyan/sn), hüzme yarı açısı, erişim, bakış aralığı, bırakılınca eğildiği açı
};
const YAZI = {
  tr: { tut: 'Işık sende! Etrafa bakarak feneri çevir, ortağın hüzmenin içinde yürüsün.', tek: 'Bu çorap feneri tutuyor. Tab ile ötekine geç: ışık seni izler.', bana: 'Işığı bana tut, BANA!', far: 'Far yandı! Şimdi sıra ortağında: ışığın içinden gel.' },
  en: { tut: 'You have the light! Look around to turn it and keep your partner in the beam.', tek: 'This sock holds the lamp. Tab to the other one: the light follows you.', bana: 'Shine it on me, ON ME!', far: 'Headlight on! Now it\'s your partner\'s turn: walk inside the beam.' },
  de: { tut: 'Du hast das Licht! Schau dich um, um die Lampe zu drehen, und halte deinen Partner im Strahl.', tek: 'Diese Socke hält die Lampe. Mit Tab zur anderen: Das Licht folgt dir.', bana: 'Leuchte mich an, MICH!', far: 'Der Scheinwerfer brennt! Jetzt ist dein Partner dran: Geh im Lichtstrahl.' },
};
export const dilYazi = Y => a => { let l = 'tr'; try { l = JSON.parse(localStorage.getItem('ct-dil')) || 'tr'; } catch { /* dil kaydı yok */ } return (Y[l] || Y.tr)[a]; };

export function fenerYap(K) {
  const V = K.m.yatak; if (!V?.fener || !V.far) return null;
  const { THREE, m, D, c, sahne, ses, ui } = K, d = D.durum, P = V.fener.p, L = V.fener.lens, [Y0, Y1] = V.fener.yaw, yazi = dilYazi(YAZI);
  const s = { a: 0, e: F.DUSUK, ha: 0, he: 0, guc: 0, far: 0, kara: F.KARA[0] }, yon = [1, 0, 0], uc = [0, 0, 0], fl = Math.hypot(...V.far.yon), farYon = V.far.yon.map(v => v / fl);
  let yollaT = 0, son = '', soylendi = new Set(), farS = false, kivil = 0;
  const tutan = () => c.findIndex(b => b.tut?.g?.kol === 'fener');
  const yonBul = () => { const k = Math.cos(s.e); yon[0] = Math.cos(s.a) * k; yon[1] = Math.sin(s.e); yon[2] = -Math.sin(s.a) * k; for (let i = 0; i < 3; i++) uc[i] = P[i] + yon[i] * L; };
  const yaz = () => { d.fenerA = s.a; d.fenerE = s.e; yonBul(); }; yaz();

  // ---------- ışıklar: hep sahnede durur, sönükken gücü sıfırdır (gölgelendiriciler yeniden derlenmez)
  const G = new THREE.Group(), cop = [], yuk = K.ayar?.()?.quality !== 'low'; sahne.add(G);
  const isik = (renk, aci, golge) => { const l = new THREE.SpotLight(renk, 0, 44, aci * 1.45, .75, 1.35); l.castShadow = golge; l.shadow.mapSize.setScalar(K.ayar?.()?.quality === 'high' ? 1024 : 512); l.shadow.bias = -.002; l.shadow.normalBias = .03; l.shadow.camera.near = .3; G.add(l, l.target); return l; };
  const L1 = isik('#ffe0a0', F.ACI, yuk), L2 = isik('#fff0c8', F.FAR_ACI, false);
  const huzme = (aci, boy, renk) => { // havadaki tozda görünen ışık: açık uçlu koni, kenarı ve ucu yumuşak
    const g = new THREE.CylinderGeometry(Math.tan(aci) * boy + .55, .55, boy, 40, 1, true); g.translate(0, -boy / 2, 0); g.rotateX(-Math.PI / 2); // tepesi başta, +z'ye açılır
    const mt = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { r: { value: new THREE.Color(renk) }, g: { value: 0 }, b: { value: boy }, t: { value: 0 } },
      vertexShader: 'varying vec3 w; varying vec3 n; varying vec3 v; void main(){ w = position; vec4 m = modelViewMatrix * vec4( position, 1.0 ); n = normalize( normalMatrix * normal ); v = -m.xyz; gl_Position = projectionMatrix * m; }',
      fragmentShader: 'uniform vec3 r; uniform float g, b, t; varying vec3 w; varying vec3 n; varying vec3 v; void main(){ float u = w.z / b; float k = abs( dot( normalize( n ), normalize( v ) ) ); float a = pow( k, 1.7 ) * smoothstep( 1.0, 0.25, u ) * smoothstep( 0.0, 0.05, u ) * smoothstep( 0.4, 2.2, length( v ) ); a *= 0.82 + 0.18 * sin( w.x * 2.3 + w.y * 1.7 + w.z * 0.8 - t * 0.7 ); gl_FragColor = vec4( r * a * g, 1.0 ); }' });
    cop.push(g, mt); const o = new THREE.Mesh(g, mt); o.renderOrder = 5; o.frustumCulled = false; G.add(o); return o; };
  const H1 = huzme(F.ACI, F.MENZIL, '#ffd68c'), H2 = huzme(F.FAR_ACI, F.FAR_MENZIL, '#ffe9b8');
  const el = [0, 1].map(() => { const l = new THREE.PointLight('#ffcf9a', 0, 8, 1.1); G.add(l); return l; }); // karanlıkta çorabın çevresindeki hafif ışık: çorap da bastığı yer de seçilir
  const pr = (() => { const x = document.createElement('canvas'); x.width = x.height = 64; const q = x.getContext('2d'), g = q.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.25, '#ffe9b0cc'); g.addColorStop(1, '#ffb84000'); q.fillStyle = g; q.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(x); t.colorSpace = THREE.SRGBColorSpace; cop.push(t); return t; })();
  const parla = b => { const t = new THREE.SpriteMaterial({ map: pr, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }); cop.push(t); const o = new THREE.Sprite(t); o.scale.setScalar(b); o.renderOrder = 6; G.add(o); return o; }, S1 = parla(3.4), S2 = parla(2.6);

  // ---------- karanlık: pişmiş ışık, güneş ve gökyüzü birlikte kısılır, yol hep okunur kalır
  const A = { lm: [], duz: [], nokta: [], gun: m.sun?.intensity || 0, gunR: m.sun?.color.clone(), env: sahne.environmentIntensity, sis: sahne.fog && { r: sahne.fog.color.clone(), n: sahne.fog.near, f: sahne.fog.far }, zemin: sahne.background?.isColor ? sahne.background.clone() : null }, MOR = new THREE.Color('#2a2036'), MOR2 = new THREE.Color('#3a2a3c'), KOR = new THREE.Color('#ff7a4a'); let uygulanan = -1;
  { const gor = new Set(); m.group.traverse(o => { if (o.isPointLight) A.nokta.push([o, o.intensity]); if (o.isMesh) for (const t of [].concat(o.material)) { if (gor.has(t)) continue; gor.add(t); if (t.lightMap) A.lm.push([t, t.lightMapIntensity]); else if (t.isMeshBasicMaterial && !/isik|led/.test(t.name)) A.duz.push([t, t.color.clone()]); } }); if (A.zemin) sahne.background = A.zemin.clone(); }
  function karart(k) { if (Math.abs(k - uygulanan) < .002) return; uygulanan = k; const l = 1 - .9 * k; for (const [t, v] of A.lm) t.lightMapIntensity = v * l; for (const [t, r] of A.duz) t.color.copy(r).multiplyScalar(1 - .75 * k); for (const [o, v] of A.nokta) o.intensity = v * (1 - .55 * k);
    if (m.sun) { m.sun.intensity = A.gun * (1 - k) * (1 - .5 * kis(k * 2, 0, 1)); m.sun.color.copy(A.gunR).lerp(KOR, kis(k * 1.4, 0, 1)); } sahne.environmentIntensity = A.env * l * (1 + .2 * k); const u = kis(k * 1.5, 0, 1); if (A.sis) { sahne.fog.color.copy(A.sis.r).lerp(MOR, u); sahne.fog.near = A.sis.n + (14 - A.sis.n) * u; sahne.fog.far = A.sis.f + (90 - A.sis.f) * u; } if (A.zemin) sahne.background.copy(A.zemin).lerp(MOR2, u); }
  const hedefKara = () => d.hapsu >= .5 ? F.SAKIN : F.KARA[Math.min(F.KARA.length - 1, K.cp() || 0)];

  // ---------- ışığın içinde mi: hüzmenin açısı, erişimi ve arada eşya olup olmadığı
  const hat = (a, p) => { const X = p[0] - a[0], Y = p[1] - a[1], Z = p[2] - a[2], l = Math.hypot(X, Y, Z), n = Math.ceil(l / .45); for (let i = 1; i < n; i++) { const k = i / n; if (D.dolu(a[0] + X * k, a[1] + Y * k, a[2] + Z * k, -.02)) return false; } return true; };
  function koni(a, y, p, ac, men) { const X = p[0] - a[0], Y = p[1] - a[1], Z = p[2] - a[2], l = Math.hypot(X, Y, Z); if (l > men) return false; if (l < .5) return true; const u = X * y[0] + Y * y[1] + Z * y[2]; if (u <= 0) return false; const r = Math.sqrt(Math.max(0, l * l - u * u)); return r < Math.tan(ac) * u + .55 && hat(a, p); }
  const isikta = p => s.guc > .6 && koni(uc, yon, p, F.ACI, F.MENZIL) || s.far > .6 && koni(V.far.p, farYon, p, F.FAR_ACI, F.FAR_MENZIL);

  const bak = b => { const X = b.p[0] - P[0], Y = b.p[1] + .35 - P[1], Z = b.p[2] - P[2], h = Math.hypot(X, Z) || 1; return [Math.atan2(-Z, X), Math.atan2(Y, h)]; };
  const soyle = a => { if (soylendi.has(a)) return; soylendi.add(a); ui.toast?.(yazi(a)); };
  return {
    s, isikta, kara: () => s.kara, uc, yon,
    adim(dt) {
      const i = tutan(), yanik = i >= 0; yollaT -= dt;
      if (yanik && !c[i].uz) { // benim çorabım tutuyor
        const otomatik = K.mod() === 'solo' && i !== K.aktif(); if (otomatik) [s.ha, s.he] = bak(c[1 - i]); else { const q = K.kam()?.[i]; if (q) { s.ha = aci(q.yaw - Math.PI / 2); s.he = q.pit * .7 + .12; } }
        s.ha = Math.abs(s.ha) > 2 ? s.a : kis(s.ha, Y0, Y1); s.he = kis(s.he, ...F.EGIM); const y = s.ha.toFixed(2) + s.he.toFixed(2); if (yollaT <= 0 && y !== son) { yollaT = .125; son = y; K.yolla({ a: +s.ha.toFixed(3), e: +s.he.toFixed(3) }); }
        if (otomatik) soyle('tek'); else if (K.mod() !== 'solo') soyle('tut');
      } else if (yanik && c[i].uz && !(d.far >= .5)) soyle('bana');
      const he = yanik ? s.he : F.DUSUK, k = F.HIZ * dt; s.a += kis(s.ha - s.a, -k, k); s.e += kis(he - s.e, -k, k) * (yanik ? 1 : .7);
      if (kivil > 0) kivil -= dt; s.guc += ((yanik ? 1 : .3) - s.guc) * yum(7, dt); const f = d.far >= .5 ? 1 : 0; if (f && !farS) { farS = true; kivil = .9; ses.play('unlock', { pos: V.far.p, rate: .8 }); if ((K.cp() || 0) < 3) ui.toast?.(yazi('far')); } if (!f) farS = false; s.far += (f - s.far) * yum(6, dt); yaz();
      s.kara += kis(hedefKara() - s.kara, -dt * .22, dt * .22);
    },
    al(o) { if (Number.isFinite(o?.a)) s.ha = kis(o.a, Y0, Y1); if (Number.isFinite(o?.e)) s.he = kis(o.e, ...F.EGIM); },
    hepsi() { son = ''; K.yolla({ a: +s.ha.toFixed(3), e: +s.he.toFixed(3) }); },
    ciz() {
      karart(s.kara); const t = D.t, z = .4 + .6 * kis(s.kara * 1.8, 0, 1), tit = 1 + .02 * Math.sin(t * 31) + .015 * Math.sin(t * 47), g = s.guc * tit, f = s.far * (kivil > 0 && Math.sin(t * 60) < .2 ? .25 : 1);
      L1.intensity = 140 * g * z; L1.position.set(...uc); L1.target.position.set(uc[0] + yon[0] * 8, uc[1] + yon[1] * 8, uc[2] + yon[2] * 8); L2.intensity = 150 * f * z; const q = V.far.p; L2.position.set(...q); L2.target.position.set(q[0] + farYon[0] * 8, q[1] + farYon[1] * 8, q[2] + farYon[2] * 8);
      el.forEach((l, i) => { const p = c[i].p; l.position.set(p[0], p[1] + 2.1, p[2]); l.intensity = 7.5 * kis(s.kara * 2.6, 0, 1); });
      H1.position.set(...uc); H1.lookAt(L1.target.position); H2.position.set(...q); H2.lookAt(L2.target.position); H1.material.uniforms.g.value = .62 * g * z; H2.material.uniforms.g.value = .55 * f * z; H1.material.uniforms.t.value = H2.material.uniforms.t.value = t; H1.visible = g > .02; H2.visible = f > .02;
      S1.position.set(uc[0] + yon[0] * .12, uc[1] + yon[1] * .12, uc[2] + yon[2] * .12); S1.material.opacity = .85 * g; S2.position.set(q[0] + farYon[0] * .15, q[1], q[2]); S2.material.opacity = .85 * f; S2.visible = f > .02;
    },
    at() { karart(0); for (const x of cop) x.dispose(); L1.dispose(); L2.dispose(); el.forEach(l => l.dispose()); G.removeFromParent(); },
  };
}
