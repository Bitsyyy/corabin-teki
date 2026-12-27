// HÜPLER 3000: çorap yiyen elektrikli süpürge. Yalnız model ve canlandırma, kovalama kuralları kovalama.js'te.
// supurgeYap({ THREE, eklenti, kalite }) -> { group, agiz, update(dt, st), yut(renk), oksur(), dispose }
// group yerde durur, +Z'ye bakar. st = { hiz, emis, isik, bakis, uc, ofke, dolu, bitik, uyku }; bakis ve uc dünya noktasıdır.
const TAU = Math.PI * 2, kis = (v, a, b) => v < a ? a : v > b ? b : v, yum = t => t * t * (3 - 2 * t);

export function supurgeYap({ THREE, eklenti = {}, kalite = 'high' }) {
  const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), at = [], dusuk = kalite === 'low', yuksek = kalite === 'high', sak = o => (at.push(o), o);
  let toh = 11; const rn = () => (toh = toh * 16807 % 2147483647) / 2147483647, ar = (a, b) => a + (b - a) * rn();
  const grup = new THREE.Group(), govde = new THREE.Group(), sasi = new THREE.Group(); grup.name = 'supurge'; grup.scale.setScalar(.86); grup.add(govde); govde.add(sasi);

  // ---------- dokular
  const doku = (w, h, ciz, { srgb = true, sar = false } = {}) => { const c = document.createElement('canvas'); c.width = w; c.height = h; ciz(c.getContext('2d'), w, h); const t = sak(new THREE.CanvasTexture(c)); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (sar) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const N = yuksek ? 1024 : 512;
  // gövde boyası: ince çizik, alt kenarda toz, köşelerde aşınma; yükseklik yolu kabartmaya da gider
  const yipranma = (ana, koyu, cizik) => doku(N, N, (g, w, h) => {
    g.fillStyle = ana; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { const x = rn() * w, y = rn() * h, r = ar(20, 130) * w / 1024, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rn() < .5 ? '255,235,210' : '20,8,8'},${ar(.01, .045)})`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
    g.lineCap = 'round'; for (let i = 0; i < cizik; i++) { const x = rn() * w, y = rn() * h, a = ar(-.5, .5) + (rn() < .2 ? 1.5 : 0), l = ar(8, 120) * w / 1024; g.strokeStyle = rn() < .6 ? `rgba(255,240,225,${ar(.05, .28)})` : `rgba(20,5,5,${ar(.05, .25)})`; g.lineWidth = ar(.4, 1.6); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5, y + Math.sin(a) * l * .5 + ar(-6, 6), x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    for (let i = 0; i < 90; i++) { g.fillStyle = koyu; g.globalAlpha = ar(.2, .8); g.beginPath(); g.ellipse(rn() * w, rn() * h, ar(.8, 4), ar(.6, 2.4), rn() * 3, 0, TAU); g.fill(); } g.globalAlpha = 1;
  }, { sar: true });
  const puruzD = (n, taban, tane) => doku(n, n, (g, w, h) => { const d = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { const v = taban + (rn() - .5) * tane; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } g.putImageData(d, 0, 0); g.lineCap = 'round'; for (let i = 0; i < 150; i++) { const x = rn() * w, y = rn() * h, a = rn() * 6.3, l = ar(10, 90); g.strokeStyle = `rgba(255,255,255,${ar(.1, .5)})`; g.lineWidth = ar(.5, 1.5); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } }, { srgb: false, sar: true });
  const pBoya = puruzD(512, 120, 34), pPlastik = puruzD(512, 150, 70), kaba = puruzD(256, 128, 120);
  const mat = o => sak(o.clearcoat && !dusuk ? new THREE.MeshPhysicalMaterial(o) : new THREE.MeshStandardMaterial((({ clearcoat, clearcoatRoughness, ...k }) => k)(o)));
  const kirmizi = mat({ map: yipranma('#b3202a', '#5b5450', 420), roughnessMap: pBoya, roughness: .72, metalness: .08, clearcoat: .8, clearcoatRoughness: .22 });
  const siyah = mat({ map: yipranma('#2c2b30', '#76706a', 260), roughnessMap: pPlastik, roughness: .95, bumpMap: kaba, bumpScale: .5 });
  const krem = mat({ map: yipranma('#e9ddc4', '#8a7a62', 260), roughnessMap: pBoya, roughness: .85, clearcoat: .3, clearcoatRoughness: .4 });
  const krom = mat({ color: '#d9dde2', metalness: 1, roughness: .2, roughnessMap: null }), lastikM = mat({ map: yipranma('#232224', '#5c564e', 120), roughness: .92, bumpMap: kaba, bumpScale: 1.1 });
  const pirinc = mat({ color: '#d8a545', metalness: 1, roughness: .3 }), bogaz = mat({ color: '#1a0b0d', roughness: 1, side: THREE.DoubleSide }), hortumM = mat({ map: yipranma('#4a474d', '#8d867c', 160), roughness: .7, roughnessMap: pPlastik }), dudak = mat({ color: '#d2464a', roughness: .55, clearcoat: .5, clearcoatRoughness: .3 });

  // ---------- gövdeler
  const ekle = (geo, m, anne = sasi, p, r, golge = true) => { const o = new THREE.Mesh(sak(geo), m); if (p) o.position.set(...p); if (r) o.rotation.set(...r); o.castShadow = golge && !dusuk; o.receiveShadow = true; anne.add(o); return o; };
  const oynak = o => { o.userData.oynak = true; return o; };
  const kutu = (w, h, d, r = .1) => eklenti.RoundedBoxGeometry ? new eklenti.RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d);
  const boru = (l, r, n = 40, k = 12) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(l.map(p => V(...p))), n, r, k);
  const torna = (l, n = 48) => new THREE.LatheGeometry(l.map(p => new THREE.Vector2(...p)), n);
  // kesitleri yumuşak bağlayan kabuk: her kesit { z, y, w, h, n } (yarı ölçüler, n köşe yuvarlaklığı)
  const egri = (K, t) => { const i = Math.min(K.length - 2, Math.floor(t)), f = t - i, a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)], o = {}; for (const k of ['z', 'y', 'w', 'h', 'n']) { const v = .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3); o[k] = k === 'w' || k === 'h' ? Math.max(.001, v) : v; } return o; };
  const nokta = (K, t, a, pay = 0) => { const s = egri(K, t), c = Math.cos(a), q = Math.sin(a), e = 2 / s.n; return [Math.sign(c) * Math.abs(c) ** e * (s.w + pay), s.y + Math.sign(q) * Math.abs(q) ** e * (s.h + pay), s.z]; };
  function kabuk(K, nz = 48, na = 56, a0 = 0, a1 = TAU, t0 = 0, t1 = K.length - 1, pay = 0, uvK = [2, 1]) {
    const p = [], uv = [], ix = [], tam = a1 - a0 > 6.28; for (let j = 0; j <= nz; j++) for (let i = 0; i <= na; i++) { p.push(...nokta(K, t0 + (t1 - t0) * j / nz, a0 + (a1 - a0) * i / na, pay)); uv.push(i / na * uvK[0], j / nz * uvK[1]); }
    for (let j = 0; j < nz; j++) for (let i = 0; i < na; i++) { const a = j * (na + 1) + i, c = a + na + 1; ix.push(a, a + 1, c, a + 1, c + 1, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
    if (tam) { const n = g.attributes.normal; for (let j = 0; j <= nz; j++) { const a = j * (na + 1), b = a + na, v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } } return g;
  }

  // alt tabla ve tampon
  const TABAN = [{ z: -3.5, y: 1.25, w: .3, h: .2, n: 3 }, { z: -3.35, y: 1.25, w: 1.7, h: .55, n: 3.5 }, { z: -2.4, y: 1.2, w: 2.1, h: .75, n: 4 }, { z: 0, y: 1.15, w: 2.2, h: .75, n: 4 }, { z: 2.2, y: 1.15, w: 1.9, h: .7, n: 3.5 }, { z: 3.2, y: 1.25, w: 1.2, h: .5, n: 3 }, { z: 3.4, y: 1.3, w: .3, h: .2, n: 3 }];
  ekle(kabuk(TABAN, 40, 48, 0, TAU, 0, 6, 0, [3, 2]), siyah);
  { const l = []; for (let i = 0; i <= 48; i++) { const t = .5 + 5 * (i / 48), s = egri(TABAN, t); l.push([s.w + .1, s.y + .1, s.z]); } const sag = l, sol = l.map(([x, y, z]) => [-x, y, z]).reverse(); ekle(boru([...sag, [0, 1.4, 3.62], ...sol, [0, 1.35, -3.62], sag[0]], .17, 160, 10), lastikM); }
  // üst kabuk: arkada motor kamburu, önde hazne yuvası
  const UST = [{ z: -3.3, y: 2.2, w: .25, h: .25, n: 2.4 }, { z: -3.12, y: 2.35, w: 1.35, h: .95, n: 2.8 }, { z: -2.1, y: 2.75, w: 1.95, h: 1.65, n: 3 }, { z: -.7, y: 2.7, w: 2.1, h: 1.72, n: 3 }, { z: .5, y: 2.1, w: 2.05, h: 1.05, n: 3.2 }, { z: 2, y: 1.95, w: 1.75, h: .8, n: 3 }, { z: 3, y: 1.95, w: 1.1, h: .62, n: 2.6 }, { z: 3.22, y: 1.95, w: .35, h: .25, n: 2.4 }];
  ekle(kabuk(UST, 64, 64, 0, TAU, 0, 7, 0, [2, 1.6]), kirmizi);
  // krem kuşak
  for (const [t0, t1] of [[3.02, 3.16], [1.02, 1.1]]) ekle(kabuk(UST, 4, 64, 0, TAU, t0, t1, .025, [3, .3]), krem, sasi, null, null, false);
  // havalandırma ızgarası
  for (const s of [0, Math.PI]) for (let i = 0; i < 7; i++) { const t = 1.25 + i * .07, a = s ? Math.PI + .02 : -.42; ekle(kabuk(UST, 2, 10, a, a + .4, t, t + .05, .03, [1, .1]), siyah, sasi, null, null, false); }

  // yazılar
  const yazi = (g, m, x, y, p, renk, font = 'Arial Black, Impact, sans-serif') => { g.font = `900 ${p}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = renk; g.fillText(m, x, y); };
  const etiket = ciz => mat({ map: ciz, transparent: true, roughness: .45, polygonOffset: true, polygonOffsetFactor: -2 });
  const adE = etiket(doku(1024, 384, (g, w, h) => { g.save(); g.translate(0, 8); yazi(g, 'HÜPLER', w / 2 + 7, 137, 208, '#3a060a'); yazi(g, 'HÜPLER', w / 2, 128, 208, '#fff1d2'); g.fillStyle = '#f0b52e'; g.fillRect(120, 252, 784, 10); yazi(g, '3000', 270, 318, 96, '#f0b52e'); yazi(g, 'ÇORAP CANAVARI', 650, 318, 48, '#fff1d2'); g.restore(); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 70; i++) { g.globalAlpha = ar(.2, .8); g.fillRect(rn() * w, rn() * h, ar(4, 60), ar(1, 2.5)); } }));
  // yan etiket: kabuğun iki yanına oturur (a: 0 sağ yan, PI sol yan)
  for (const s of [1, -1]) { const g = kabuk(UST, 24, 16, s > 0 ? .02 : Math.PI - 1.02, s > 0 ? 1.02 : Math.PI - .02, 2.98, 1.3, .035, [1, 1]), p = g.attributes.uv; for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i); p.setXY(i, s > 0 ? v : 1 - v, s > 0 ? u : 1 - u); } if (s > 0) { const t = g.index.array; for (let i = 0; i < t.length; i += 3) [t[i], t[i + 1]] = [t[i + 1], t[i]]; g.computeVertexNormals(); } else { const t = g.index.array; for (let i = 0; i < t.length; i += 3) [t[i], t[i + 1]] = [t[i + 1], t[i]]; g.computeVertexNormals(); } ekle(g, adE, sasi, null, null, false); }

  // tekerlekler
  const donen = [];
  const teker = (x, z, r, k) => { const o = new THREE.Group(); o.position.set(x, r, z); sasi.add(o); const d = new THREE.Group(); o.add(d); donen.push([d, r]);
    ekle(torna([[r * .62, -k], [r * .9, -k], [r * .98, -k * .8], [r, -k * .35], [r, k * .35], [r * .98, k * .8], [r * .9, k], [r * .62, k]], 56), lastikM, d, null, [0, 0, Math.PI / 2]);
    const dis = sak(new THREE.InstancedMesh(sak(new THREE.BoxGeometry(k * 1.7, .1, .16)), lastikM, 28)), m = new THREE.Matrix4(), q = new THREE.Quaternion(); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; q.setFromAxisAngle(V(1, 0, 0), a); m.compose(V(0, Math.cos(a) * r, Math.sin(a) * r), q, V(1, 1, 1)); dis.setMatrixAt(i, m); } d.add(dis);
    const y = Math.sign(x) || 1; ekle(torna([[0, .2], [r * .2, .2], [r * .24, .1], [r * .5, .04], [r * .6, .1], [r * .66, 0], [r * .66, -.2]], 40), krem, d, [y * k * .8, 0, 0], [0, 0, -y * Math.PI / 2]); ekle(torna([[0, .16], [r * .12, .14], [r * .17, .04], [r * .17, -.1]], 24), krom, d, [y * (k * .8 + .18), 0, 0], [0, 0, -y * Math.PI / 2]);
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ekle(kutu(.1, r * .32, .16, .05), siyah, d, [y * (k * .8 + .06), Math.cos(a) * r * .4, Math.sin(a) * r * .4], [a, 0, 0], false); } };
  teker(2.2, -1.75, 1.3, .32); teker(-2.2, -1.75, 1.3, .32); teker(1.2, 2.35, .55, .22); teker(-1.2, 2.35, .55, .22);

  ekle(torna([[0, .22], [.2, .2], [.3, .1], [.32, 0]], 28), dudak, sasi, [0, 2.25, -3.28], [-Math.PI / 2, 0, 0]); ekle(new THREE.TorusGeometry(.33, .06, 10, 32), krom, sasi, [0, 2.25, -3.28]);
  // sap, düğmeler, emiş göstergesi
  ekle(boru([[-.95, 4.15, -2.1], [-.95, 5, -2], [0, 5.25, -1.9], [.95, 5, -2], [.95, 4.15, -2.1]], .2, 40, 12), siyah); ekle(boru([[-.6, 5.17, -1.94], [0, 5.26, -1.9], [.6, 5.17, -1.94]], .245, 20, 12), lastikM);
  const pano = new THREE.Group(); pano.position.set(0, 4.42, -.72); pano.rotation.x = .16; sasi.add(pano);
  const gosterge = mat({ map: doku(256, 256, (g, w) => { g.fillStyle = '#f7efdc'; g.fillRect(0, 0, w, w); g.lineWidth = 22; for (const [a, b, c] of [[2.5, 3.9, '#58a55c'], [3.9, 5.2, '#f0b52e'], [5.2, 6.9, '#d2322d']]) { g.strokeStyle = c; g.beginPath(); g.arc(128, 132, 88, a, b); g.stroke(); } yazi(g, 'AZ', 52, 206, 28, '#333'); yazi(g, 'ÇORAP!', 178, 206, 28, '#b3202a'); yazi(g, 'EMİŞ', 128, 92, 30, '#333'); }), roughness: .35 });
  ekle(new THREE.CylinderGeometry(.52, .56, .16, 40), krom, pano, [0, 0, 0]); ekle(new THREE.CircleGeometry(.46, 40), gosterge, pano, [0, .085, 0], [-Math.PI / 2, 0, 0], false); const ibre = new THREE.Group(); ibre.position.set(0, .1, 0); pano.add(ibre); ekle(kutu(.045, .03, .4, .01), mat({ color: '#8f1218', roughness: .4 }), ibre, [0, 0, -.17], null, false);
  const dugme = oynak(ekle(torna([[0, .2], [.2, .19], [.27, .12], [.28, 0]], 28), mat({ color: '#e8b13a', roughness: .35, clearcoat: .7 }), pano, [.95, -.04, .05])); ekle(new THREE.CylinderGeometry(.34, .36, .08, 28), krom, pano, [.95, -.04, .05]); ekle(torna([[0, .3], [.24, .28], [.3, .2], [.3, 0]], 6), siyah, pano, [-.95, -.05, .05]);

  // saydam hazne: içinde toz, düğme ve önceden yutulmuş tek çoraplar
  const hazne = new THREE.Group(); hazne.position.set(0, 2.75, 1.05); hazne.rotation.x = .2; sasi.add(hazne);
  ekle(torna([[0, 0], [1.25, 0], [1.42, .12], [1.46, .3], [1.46, .42]], 56), siyah, hazne); ekle(torna([[1.46, 0], [1.52, .05], [1.52, .2], [1.46, .25]], 56), krom, hazne, [0, .32, 0]);
  const cam = sak(dusuk ? new THREE.MeshStandardMaterial({ color: '#cfe3e6', transparent: true, opacity: .22, roughness: .1, depthWrite: false }) : new THREE.MeshPhysicalMaterial({ color: '#d9ecee', transparent: true, opacity: .2, roughness: .06, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.6 }));
  { const c = ekle(torna([[1.4, .4], [1.42, 1.4], [1.38, 2.55]], 56), cam, hazne, null, null, false); c.renderOrder = 3; }
  ekle(torna([[1.38, 2.5], [1.52, 2.54], [1.54, 2.75], [1.4, 2.95], [.8, 3.12], [0, 3.16]], 56), kirmizi, hazne); ekle(torna([[1.5, 0], [1.57, .05], [1.5, .1]], 56), krom, hazne, [0, 2.56, 0]); ekle(boru([[-.6, 3.05, 0], [-.5, 3.45, 0], [.5, 3.45, 0], [.6, 3.05, 0]], .12, 24, 10), siyah, hazne);
  ekle(torna([[.52, 2.5], [.5, 1.9], [.3, .9], [.22, .5]], 32), mat({ color: '#8d979a', metalness: .5, roughness: .4 }), hazne);
  const uyari = etiket(doku(512, 256, (g, w, h) => { g.fillStyle = '#f0b52e'; g.fillRect(0, 0, w, h); g.fillStyle = '#26221e'; g.fillRect(10, 10, w - 20, h - 20); g.fillStyle = '#f0b52e'; g.fillRect(18, 18, w - 36, h - 36); yazi(g, 'DİKKAT!', w / 2, 74, 74, '#26221e'); yazi(g, 'TEK ÇORAP YER', w / 2, 142, 50, '#26221e'); yazi(g, 'çiftlere dişi geçmez', w / 2, 200, 34, '#6b2a12'); }));
  { const g = new THREE.CylinderGeometry(1.43, 1.43, .8, 24, 1, true, -.8, 1.6); const e = ekle(g, uyari, hazne, [0, .95, 0], null, false); e.renderOrder = 4; }
  // yutulan çorabın hazneye sığan küçük hâli
  const corapG = sak(boru([[0, .62, 0], [0, .3, .02], [0, 0, .04], [0, -.22, .14], [0, -.27, .42]], .17, 20, 10)), agizG = sak(new THREE.TorusGeometry(.16, .055, 8, 18)), corapM = new Map();
  const corapMat = r => { if (!corapM.has(r)) corapM.set(r, mat({ map: doku(64, 128, (g, w, h) => { g.fillStyle = r; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.globalAlpha = .75; for (let i = 0; i < 4; i++) g.fillRect(i * 32 + 6, 0, 9, h); g.globalAlpha = .1; g.fillStyle = '#000'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1.5); }), roughness: .95 })); return corapM.get(r); };
  const yenik = []; function hazneye(renk) { const o = new THREE.Group(), m = corapMat(renk), g = new THREE.Mesh(corapG, m), a = new THREE.Mesh(agizG, m); a.position.y = .62; a.rotation.x = Math.PI / 2; o.add(g, a); hazne.add(o); yenik.push({ o, a: rn() * TAU, r: ar(.82, .98), y: ar(.8, 2), h: ar(.8, 1.3), s: rn() * 9 }); if (yenik.length > 7) { const e = yenik.shift(); hazne.remove(e.o); } }
  ['#3d7f8c', '#e0a13c', '#7a4f93', '#6f9a52'].forEach(hazneye);
  const tuyN = dusuk ? 26 : 60, tuyG = sak(new THREE.IcosahedronGeometry(.13, 1)), tuyM = mat({ color: '#a59c92', roughness: 1 }), tuy = sak(new THREE.InstancedMesh(tuyG, tuyM, tuyN)), tuyB = Array.from({ length: tuyN }, () => ({ a: rn() * TAU, r: ar(.62, 1.24), y: ar(.45, .85), s: ar(.6, 1.9), h: ar(.6, 1.6) })); { const c = new THREE.Color(); tuyB.forEach((b, i) => tuy.setColorAt(i, c.setHSL(.08, ar(.02, .12), ar(.4, .75)))); } hazne.add(tuy);

  // ---------- hortum
  const YER = V(0, 2.02, 3.05), HN = dusuk ? 44 : 70; ekle(torna([[.5, 0], [.78, 0], [.84, .1], [.84, .3], [.7, .42], [.62, .8], [.5, .8]], 36), krom, sasi, [0, 2.02, 2.95], [Math.PI / 2, 0, 0]);
  const halka = sak(new THREE.InstancedMesh(sak(new THREE.TorusGeometry(.5, .105, dusuk ? 6 : 8, dusuk ? 16 : 22)), hortumM, HN)), icB = sak(new THREE.InstancedMesh(sak(new THREE.CylinderGeometry(.5, .5, 1, dusuk ? 14 : 22, 1, true)), siyah, HN)); for (const o of [halka, icB]) { o.frustumCulled = false; o.castShadow = !dusuk; o.receiveShadow = true; grup.add(o); } halka.instanceMatrix.setUsage(THREE.DynamicDrawUsage); icB.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

  // ---------- başlık: süpürgenin yüzü. Ağız +Z'ye bakar, alt çene açılır
  const bas = new THREE.Group(); grup.add(bas); const kafa = new THREE.Group(); bas.add(kafa);
  const CENE = [{ z: -1.15, y: .2, w: .5, h: .42, n: 2.4 }, { z: -.8, y: .16, w: .8, h: .5, n: 2.6 }, { z: -.2, y: .1, w: 1.5, h: .52, n: 3 }, { z: .45, y: .08, w: 1.82, h: .56, n: 3.4 }, { z: 1.02, y: .08, w: 1.9, h: .58, n: 3.6 }];
  ekle(kabuk(CENE, 36, 40, 0, Math.PI, 0, 4, 0, [1.4, .8]), kirmizi, kafa); { const k = kabuk(CENE, 24, 40, 0, Math.PI, 0, 4, -.09); const t = k.index.array; for (let i = 0; i < t.length; i += 3) [t[i], t[i + 1]] = [t[i + 1], t[i]]; k.computeVertexNormals(); ekle(k, bogaz, kafa, null, null, false); }
  const kenar = (y, isaret) => { const l = []; for (let i = 0; i <= 28; i++) { const a = Math.PI * i / 28, p = nokta(CENE, 4, isaret * a); l.push([p[0], p[1] - y, 1.03]); } return boru(l, .095, 60, 10); };
  ekle(kenar(0, 1), dudak, kafa); const alt = new THREE.Group(); alt.position.set(0, .08, -.75); kafa.add(alt); { const k = kabuk(CENE, 30, 36, Math.PI, TAU, .8, 4, 0, [1.4, .8]); k.translate(0, -.08, .75); ekle(k, siyah, alt); const i = kabuk(CENE, 20, 36, Math.PI, TAU, .8, 4, -.09); i.translate(0, -.08, .75); const t = i.index.array; for (let j = 0; j < t.length; j += 3) [t[j], t[j + 1]] = [t[j + 1], t[j]]; i.computeVertexNormals(); ekle(i, bogaz, alt, null, null, false); const d = kenar(.0, -1); d.translate(0, -.08, .75); ekle(d, dudak, alt); }
  ekle(new THREE.SphereGeometry(.62, 24, 16), siyah, kafa, [0, .2, -1.1]);
  // kıl dişler: üst ve alt çenede sıra sıra fırça tutamı
  const kilM = mat({ color: '#e9dcc0', roughness: .8 }), kilG = sak(new THREE.ConeGeometry(.075, .42, 7)); kilG.translate(0, -.2, 0);
  const disler = (anne, y, yon, n, dz) => { const o = sak(new THREE.InstancedMesh(kilG, kilM, n)), m = new THREE.Matrix4(), q = new THREE.Quaternion(); for (let i = 0; i < n; i++) { const x = (i / (n - 1) - .5) * 3.35; q.setFromEuler(new THREE.Euler(yon > 0 ? 0 : Math.PI, 0, ar(-.14, .14))); m.compose(V(x, y - yon * Math.pow(Math.abs(x) / 1.75, 5) * .2, dz), q, V(1, ar(.8, 1.15), 1)); o.setMatrixAt(i, m); } anne.add(o); return o; };
  disler(kafa, .56, 1, 27, .92); disler(alt, -.5, -1, 25, 1.66);
  // dönen fırça silindiri
  const firca = new THREE.Group(); firca.position.set(0, .06, .28); kafa.add(firca); ekle(new THREE.CylinderGeometry(.2, .2, 3, 20), pirinc, firca, null, [0, 0, Math.PI / 2], false); { const n = dusuk ? 60 : 130, o = sak(new THREE.InstancedMesh(sak(new THREE.CylinderGeometry(.018, .035, .2, 5)), mat({ color: '#c7362f', roughness: .8 }), n)), m = new THREE.Matrix4(), q = new THREE.Quaternion(); for (let i = 0; i < n; i++) { const u = i / n, x = (u * 2 % 1 - .5) * 2.8, a = u * 2 * TAU + (u > .5 ? Math.PI : 0); q.setFromAxisAngle(V(1, 0, 0), a); m.compose(V(x, Math.cos(a) * .27, Math.sin(a) * .27), q, V(1, 1, 1)); o.setMatrixAt(i, m); } firca.add(o); }
  // göz farlar ve kaş kapakları
  const farM = sak(new THREE.MeshStandardMaterial({ color: '#fff3cf', emissive: '#ffd98a', emissiveIntensity: 0, roughness: .2 })), bebekM = sak(new THREE.MeshStandardMaterial({ color: '#1a0c08', roughness: .3 })), goz = [];
  for (const s of [-1, 1]) { const o = new THREE.Group(); o.position.set(s * .8, 1.02, .3); kafa.add(o); ekle(torna([[.2, -.32], [.44, -.26], [.52, 0], [.52, .2], [.45, .26], [.42, .2]], 32), siyah, o, null, [Math.PI / 2, 0, 0]); ekle(torna([[.44, .2], [.5, .2], [.5, .28], [.44, .28]], 32), krom, o, null, [Math.PI / 2, 0, 0]); ekle(new THREE.SphereGeometry(.44, 28, 18, 0, TAU, 0, 1.3), farM, o, null, [Math.PI / 2, 0, 0], false);
    const b = new THREE.Group(); o.add(b); const bb = ekle(new THREE.SphereGeometry(.2, 18, 12), bebekM, b, [0, 0, .435], null, false); oynak(bb); bb.scale.z = .35; const kapak = new THREE.Group(); o.add(kapak); ekle(new THREE.SphereGeometry(.565, 28, 12, 0, TAU, 0, Math.PI / 2), kirmizi, kapak, [0, 0, .02]); goz.push({ o, b, bb, kapak, s, x: 0, y: 0 }); }
  const isikS = new THREE.SpotLight('#ffe2a8', 0, 26, .5, .7, 1.3); isikS.position.set(0, .9, .4); isikS.target.position.set(0, -.6, 8); kafa.add(isikS, isikS.target);
  const huzme = sak(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 } }, vertexShader: 'varying float u; varying vec3 n, e; void main(){ u = uv.y; vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix*normal); e = normalize(-p.xyz); gl_Position = projectionMatrix*p; }', fragmentShader: 'uniform float k; varying float u; varying vec3 n, e; void main(){ float f = pow(abs(dot(normalize(n),normalize(e))), 1.6); gl_FragColor = vec4(1.,.82,.5, k*f*u*u*.3); }' })), huzmeG = sak(new THREE.CylinderGeometry(.36, 1.9, 7, 32, 1, true)); huzmeG.rotateX(-Math.PI / 2); huzmeG.translate(0, 0, 3.5); for (const g of goz) { const h = new THREE.Mesh(huzmeG, huzme); h.position.z = .25; h.rotation.x = .1; h.renderOrder = 4; g.o.add(h); }
  // boğulunca ağzında kalan puantiyeli don
  const don_ = new THREE.Group(); don_.position.set(0, -.1, .8); don_.visible = false; kafa.add(don_); { const dm = mat({ map: doku(256, 256, (g, w) => { g.fillStyle = '#f6efe2'; g.fillRect(0, 0, w, w); g.fillStyle = '#d8485a'; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(i * 51 + (j % 2) * 25 + 12, j * 51 + 25, 11, 0, TAU); g.fill(); } g.globalAlpha = .08; g.fillStyle = '#000'; for (let i = 0; i < w; i += 3) g.fillRect(0, i, w, 1); }, { sar: true }), roughness: .95, side: THREE.DoubleSide }), g = new THREE.PlaneGeometry(2.5, 2.4, 22, 20), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), u = (1.2 - y) / 2.4, bel = 1 - .16 * Math.sin(u * Math.PI), bacak = u > .62 && Math.abs(x) < .32 * (u - .62) / .38 * 1.6 ? .5 * (u - .62) : 0; q.setXYZ(i, x * bel, -u * 1.9 + bacak * 1.7, .25 + Math.sin(u * 2.4) * .75 + Math.sin(x * 7 + u * 3) * .09 * u); } g.computeVertexNormals(); ekle(g, dm, don_); ekle(boru([[-1.25, 0, .25], [-.5, .03, .33], [.4, -.02, .2], [1.25, 0, .25]], .06, 30, 8), dudak, don_); }
  const agiz = new THREE.Object3D(); agiz.position.set(0, .05, 1.1); kafa.add(agiz);

  // emilen hava: ağza doğru koşan çizgiler ve toz
  const AN = dusuk ? 26 : 56, havaM = sak(new THREE.MeshBasicMaterial({ color: '#fff4de', transparent: true, opacity: .42, depthWrite: false })), hava = sak(new THREE.InstancedMesh(sak(new THREE.SphereGeometry(1, 6, 5)), havaM, AN)), havaB = Array.from({ length: AN }, () => ({ t: rn(), a: rn() * TAU, r: ar(.35, 1), h: ar(.8, 1.5) })); hava.frustumCulled = false; kafa.add(hava);
  // duman ve öksürük bulutu
  const DN = 40, dumanM = sak(new THREE.MeshStandardMaterial({ color: '#b9afa4', transparent: true, opacity: .55, roughness: 1, depthWrite: false })), duman = sak(new THREE.InstancedMesh(sak(new THREE.IcosahedronGeometry(1, 1)), dumanM, DN)), dumanB = Array.from({ length: DN }, () => ({ t: 0 })); duman.frustumCulled = false; duman.renderOrder = 4; grup.add(duman);
  function puf(p, n, hiz = 2, yon = null) { for (const d of dumanB) { if (n <= 0) break; if (d.t > 0) continue; n--; const a = rn() * TAU, e = ar(-.3, 1); Object.assign(d, { t: 1, u: ar(.6, 1.3), b: ar(.25, .6), p: p.clone().add(V(ar(-.4, .4), ar(-.2, .3), ar(-.4, .4))), v: V(Math.cos(a) * hiz * .5, e * hiz * .6 + .4, Math.sin(a) * hiz * .5).add(yon || V()) }); } }

  // uyurken yükselen Z'ler
  const zD = doku(128, 128, (g, w) => { g.lineJoin = 'round'; g.lineWidth = 16; g.font = '900 104px Arial Black, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = '#5a2a1c'; g.strokeText('Z', w / 2, w / 2 + 6); g.fillStyle = '#fff1d2'; g.fillText('Z', w / 2, w / 2 + 6); }), zler = [0, 1, 2].map(() => { const z = new THREE.Sprite(sak(new THREE.SpriteMaterial({ map: zD, transparent: true, depthWrite: false }))); z.visible = false; grup.add(z); return z; });

  // kablo: arkada sürünür
  const KN = 26, kabloB = Array.from({ length: KN }, () => V()), kablo = sak(new THREE.InstancedMesh(sak(new THREE.CylinderGeometry(.1, .1, 1, 8)), lastikM, KN - 1)); kablo.frustumCulled = false; grup.add(kablo); let kabloVar = false; const fis = new THREE.Group(); grup.add(fis); ekle(kutu(.5, .5, .7, .16), siyah, fis); for (const s of [-1, 1]) ekle(new THREE.CylinderGeometry(.06, .06, .5, 10), krom, fis, [s * .13, 0, -.5], [Math.PI / 2, 0, 0]);

  // aynı annedeki aynı malzemeli durağan parçalar tek çizim olur
  if (eklenti.mergeGeometries) { const anneler = []; grup.traverse(o => { if (o.children.length) anneler.push(o); }); for (const an of anneler) { const G = new Map(); for (const o of an.children) if (o.isMesh && !o.isInstancedMesh && !o.userData.oynak && !o.children.length && !o.renderOrder) { const a = o.material.uuid + o.castShadow; if (!G.has(a)) G.set(a, []); G.get(a).push(o); }
    for (const l of G.values()) { if (l.length < 2) continue; const g = eklenti.mergeGeometries(l.map(o => { o.updateMatrix(); let q = o.geometry.clone(); q.applyMatrix4(o.matrix); if (q.index) q = q.toNonIndexed(); for (const n of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(n)) q.deleteAttribute(n); return q; })); if (!g) continue; const m = new THREE.Mesh(sak(g), l[0].material); m.castShadow = l[0].castShadow; m.receiveShadow = true; l.forEach(o => an.remove(o)); an.add(m); } } }

  // ---------- canlandırma
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _a = V(), _b = V(), _c = V(), _d = V(), Y = V(0, 1, 0), Z = V(0, 0, 1), ters = new THREE.Matrix4(), uc = V(), ucV = V(), yonB = V(0, 0, 1), P = [V(), V(), V(), V()];
  let T = 0, ilk = true, emis = 0, isik = 0, ofke = 0, cene = 0, sapma = 0, lunge = 0, bitik = 0, oks = 0, uyku = 0; const yumru = [];
  const bez = (t, o) => { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return o.set(P[0].x * a + P[1].x * b + P[2].x * c + P[3].x * d, P[0].y * a + P[1].y * b + P[2].y * c + P[3].y * d, P[0].z * a + P[1].z * b + P[2].z * c + P[3].z * d); };

  function update(dt, st = {}) {
    T += dt; const k = h => 1 - Math.exp(-dt * h), hiz = st.hiz || 0; emis += ((st.emis || 0) - emis) * k(7); isik += ((st.isik ?? 1) - isik) * k(6); ofke += ((st.ofke ?? .5) - ofke) * k(5); bitik += ((st.bitik || 0) - bitik) * k(3); oks = Math.max(0, oks - dt); uyku = ilk ? st.uyku || 0 : uyku + ((st.uyku || 0) - uyku) * k(st.uyku ? 2 : 7); const nefes = Math.sin(T * 1.5) * uyku;
    grup.updateMatrixWorld(true); ters.copy(grup.matrixWorld).invert();
    // gövde: motor titremesi, hızda öne eğilme
    const tit = (.012 + emis * .03) * (1 - bitik) * (1 - uyku); sasi.scale.set(1 + nefes * .008, 1 + nefes * .022, 1); sasi.position.set(Math.sin(T * 61) * tit, Math.abs(Math.sin(T * 47)) * tit + Math.abs(Math.sin(T * 7)) * .03 * Math.min(1, hiz / 4), 0); sasi.rotation.set(-.03 * Math.min(1, hiz / 5) + Math.sin(T * 53) * tit * .4 + (oks ? Math.sin(oks * 26) * .05 : 0), 0, Math.sin(T * 5.3) * .012 * Math.min(1, hiz / 3) + Math.sin(T * 43) * tit * .4);
    for (const [d, r] of donen) d.rotation.x += hiz * dt / r; ibre.rotation.y = 2.1 - 4.1 * kis(.12 + emis * .8 + Math.sin(T * 31) * .03, 0, 1) * (1 - bitik); dugme.position.y = -.04 - .06 * emis;
    // hazne: toz ve çoraplar döner
    const don = (1.2 + emis * 7) * (1 - bitik); tuyB.forEach((b, i) => { b.a += dt * don * b.h; const y = b.y + (emis * .9 + .12) * (1 - bitik) * (1 + Math.sin(T * b.s + b.a)) * .7; _m.makeScale(b.s * .8, b.s * .55, b.s * .8).setPosition(Math.cos(b.a) * b.r, y, Math.sin(b.a) * b.r); tuy.setMatrixAt(i, _m); }); tuy.instanceMatrix.needsUpdate = true;
    for (const c of yenik) { c.a += dt * don * .5 * c.h; c.o.position.set(Math.cos(c.a) * c.r, .95 + (c.y - .95) * kis(.25 + emis, 0, 1) * (1 - bitik) + Math.sin(T * 2 + c.s) * .08, Math.sin(c.a) * c.r); c.o.rotation.set(Math.sin(T * 1.7 + c.s) * .7, -c.a, Math.cos(T * 1.3 + c.s) * .9 + 1.2 * (1 - emis)); }

    // başlığın yeri
    const H = _a; if (st.uc) H.set(...st.uc).applyMatrix4(ters); else H.set(Math.sin(T * 1.7) * .9 * (1 - bitik) * (1 - uyku) + 2.6 * uyku, .62, 7.4 + Math.sin(T * 2.3) * .2 * (1 - uyku) - 2.1 * uyku); H.y = Math.max(H.y, .64 + Math.sin(cene) * 1.85);
    H.x += Math.sin(T * 38) * .03 * emis; H.y += Math.sin(T * 44) * .03 * emis; if (oks) H.y += Math.sin(oks * 22) * .5 * Math.min(1, oks); const uz = _b.copy(H).sub(YER), l = uz.length(); if (l > 12.5) H.copy(YER).addScaledVector(uz, 12.5 / l);
    if (ilk) uc.copy(H); else if (st.uc) uc.copy(H); else uc.lerp(H, k(6)); _c.copy(uc).sub(bas.userData.e || uc); bas.userData.e = (bas.userData.e || V()).copy(uc);
    // yönü: hedefe, hedef yoksa hortumun gidişine bakar
    if (st.bakis) _d.set(...st.bakis).applyMatrix4(ters).sub(uc); else _d.set(uc.x * .5 + uyku * 1.6, -.05, Math.max(.6, uc.z - YER.z) * (1 - uyku * .7)); if (_d.lengthSq() < .04) _d.copy(yonB); _d.normalize(); if (uc.y < 1.6) _d.y = Math.max(_d.y, -.25); yonB.lerp(_d, ilk ? 1 : k(9)).normalize();
    bas.position.copy(uc); _m.lookAt(yonB, _d.set(0, 0, 0), Y); bas.quaternion.setFromRotationMatrix(_m); sapma += (kis(-_c.x * 6, -.5, .5) - sapma) * k(5); kafa.rotation.set(-emis * .1, 0, (sapma + Math.sin(T * 3.1) * .05) * kis((uc.y - .6) / 2, .12, 1) * (1 - uyku) + (st.dolu ? Math.sin(T * 21) * .16 : 0) + bitik * .5);
    cene += (Math.max(emis * .55 + ofke * .12 + Math.sin(T * 9) * .03 * (1 - uyku) + Math.max(0, nefes) * .14 - .06 * uyku, st.dolu ? .3 + Math.sin(T * 17) * .12 : 0) * (1 - bitik * .4) + bitik * .35 - cene) * k(12); alt.rotation.x = cene; firca.rotation.x += dt * (4 * (1 - uyku) + emis * 34) * (1 - bitik);
    don_.visible = bitik > .15; if (don_.visible) { don_.scale.set(1, Math.min(1, bitik * 1.3), 1); don_.rotation.x = Math.sin(T * 4) * .08; }
    // gözler
    farM.emissiveIntensity = isik * (1.6 + 1.2 * emis) * (bitik > .5 ? (Math.sin(T * 30) > .3 ? .25 : 0) : 1); huzme.uniforms.k.value = isik * (1 - bitik); isikS.intensity = isik * (26 + 26 * emis) * (1 - bitik); isikS.color.set('#ffe2a8').lerp(_renk, ofke * .5);
    const kirp = Math.sin(T * .9) > .985 ? 1 : 0; for (const g of goz) { let x = 0, y = 0; if (st.bakis) { g.o.getWorldPosition(_d); _b.set(...st.bakis).sub(_d); g.o.getWorldQuaternion(_q).invert(); _b.applyQuaternion(_q).normalize(); x = kis(_b.x, -.55, .55); y = kis(_b.y, -.5, .5); } y -= .16 + ofke * .16; g.x += (x - g.x) * k(12); g.y += (y - g.y) * k(12); g.b.rotation.set(-g.y, g.x, 0); { const q = 1 - .28 * ofke; g.bb.scale.set(q, q, .35); } const h = kirp ? 1.2 : bitik > .5 ? .75 : -.65 + ofke * .75; g.kapak.rotation.set(h + (1.25 + nefes * .06 - h) * uyku, 0, -g.s * (.05 + ofke * .42) * (1 - bitik * 2) * (1 - uyku)); }

    // hortum: bağlantıdan başlığın ensesine, kobra gibi kıvrılır
    sasi.updateMatrix(); P[0].copy(YER).applyMatrix4(sasi.matrix); P[0].z += .5; _q.copy(bas.quaternion); P[3].set(0, .2, -1.35).applyQuaternion(_q).add(uc); const ara = P[0].distanceTo(P[3]), bol = Math.max(0, 9.5 - ara); P[1].set(P[0].x + Math.sin(T * 1.9) * .5 * (1 - bitik) * (1 - uyku), P[0].y + 1.2 + bol * .42 + Math.max(0, uc.y - 4) * .2, P[0].z + 1.6 + ara * .16); P[2].set(0, .25 + bol * .2, -2.2 - ara * .22).applyQuaternion(_q).add(uc); P[2].y = Math.max(P[2].y, .7); P[1].y -= bitik * 2.2 + uyku * (1.3 - nefes * .2); P[2].y = Math.max(.7, P[2].y - bitik * 1.5);
    for (let i = yumru.length; i--;) { const y = yumru[i]; y.t -= dt * 1.25; if (y.t <= 0) { yumru.splice(i, 1); hazneye(y.renk); emis = Math.max(emis, .8); } }
    // eşit aralıklı halkalar
    let boy = 0; bez(0, _a); const L = update.L ||= new Float32Array(65); L[0] = 0; for (let i = 1; i <= 64; i++) { bez(i / 64, _b); boy += _b.distanceTo(_a); L[i] = boy; _a.copy(_b); }
    let j = 1; const ad = boy / (HN - 1); for (let i = 0; i < HN; i++) { const h = i * ad; while (j < 64 && L[j] < h) j++; const t = (j - 1 + kis((h - L[j - 1]) / Math.max(1e-5, L[j] - L[j - 1]), 0, 1)) / 64; bez(t, _a); bez(Math.min(1, t + .01), _b); if (t > .98) { bez(t - .01, _c); _b.copy(_a).multiplyScalar(2).sub(_c); } _b.sub(_a).normalize(); let s = 1 + Math.sin(T * 14 - i * .55) * .03 * emis; for (const y of yumru) s += .75 * Math.exp(-(((i / HN - y.t) * 9) ** 2)); _q.setFromUnitVectors(Z, _b); _m.compose(_a, _q, _c.set(s, s, 1)); halka.setMatrixAt(i, _m); _q2.setFromUnitVectors(Y, _b); _m.compose(_a, _q2, _c.set(s, ad * 1.15, s)); icB.setMatrixAt(i, _m); } halka.instanceMatrix.needsUpdate = icB.instanceMatrix.needsUpdate = true;

    // hava çizgileri
    hava.visible = emis > .06 && !st.dolu; if (hava.visible) { havaM.opacity = .5 * Math.min(1, emis * 1.5); havaB.forEach((b, i) => { b.t += dt * b.h * (1 + emis * 1.3); if (b.t > 1) { b.t -= 1; b.a = rn() * TAU; b.r = ar(.3, 1); } const u = 1 - b.t, z = 1.1 + u * u * 6, r = (.15 + u * 2.4) * b.r, a = b.a + b.t * 1.6; _m.makeScale(.013, .013, .12 + .55 * b.t).setPosition(Math.cos(a) * r * 1.3, .05 + Math.sin(a) * r * .75 + u * .25, z); hava.setMatrixAt(i, _m); }); hava.instanceMatrix.needsUpdate = true; }
    zler.forEach((z, i) => { const u = (T * .33 + i / 3) % 1; z.visible = uyku > .5; if (!z.visible) return; z.position.set(uc.x + Math.sin(u * 7 + i) * .35 + u * .5, uc.y + 1.5 + u * 3.2, uc.z); z.scale.setScalar(.5 + u * 1.1); z.material.opacity = Math.sin(u * Math.PI) * .95 * uyku; });
    // duman (dünya yerinde kalır)
    let dn = 0; for (const d of dumanB) { if (d.t <= 0) continue; d.t -= dt / d.u; if (d.t <= 0) continue; d.v.multiplyScalar(Math.exp(-dt * 1.8)); d.v.y += dt * .8; d.p.addScaledVector(d.v, dt); const s = d.b * Math.sin(Math.min(1, (1 - d.t) * 3) * Math.PI / 2) * (.4 + .6 * d.t) * (1.5 - .5 * d.t); _m.makeScale(s, s, s).setPosition(_a.copy(d.p).applyMatrix4(ters)); duman.setMatrixAt(dn++, _m); } duman.count = dn; duman.instanceMatrix.needsUpdate = true;
    // kablo
    _a.set(0, .9, -3.5).applyMatrix4(grup.matrixWorld); if (!kabloVar || _a.distanceTo(kabloB[0]) > 6) { kabloVar = true; _b.set(0, 0, -1).applyQuaternion(grup.getWorldQuaternion(_q)); kabloB.forEach((p, i) => { p.copy(_a).addScaledVector(_b, i * .45); p.y = Math.max(grup.position.y + .1, _a.y - i * .3); p.x += Math.sin(i * .7) * .3; }); }
    kabloB[0].copy(_a); for (let i = 1; i < KN; i++) { const p = kabloB[i]; p.y = Math.max(grup.position.y + .1, p.y - dt * 5); _b.copy(p).sub(kabloB[i - 1]); const u = _b.length(); if (u > .45) p.copy(kabloB[i - 1]).addScaledVector(_b, .45 / u); }
    for (let i = 0; i < KN - 1; i++) { _a.copy(kabloB[i]).applyMatrix4(ters); _b.copy(kabloB[i + 1]).applyMatrix4(ters); _c.copy(_b).sub(_a); const u = _c.length() || .01; _q.setFromUnitVectors(Y, _c.divideScalar(u)); _m.compose(_d.copy(_a).add(_b).multiplyScalar(.5), _q, _c.set(1, u * 1.08, 1)); kablo.setMatrixAt(i, _m); } kablo.instanceMatrix.needsUpdate = true; _a.copy(kabloB[KN - 1]).applyMatrix4(ters); fis.position.copy(_a); fis.position.y += .16; _b.copy(kabloB[KN - 2]).applyMatrix4(ters); fis.lookAt(_c.copy(_b).applyMatrix4(grup.matrixWorld));
    ilk = false;
  }
  const _renk = new THREE.Color('#ff5a3c');
  return {
    group: grup, agiz, kafa: bas, update, parca: { halka, icB, kablo, fis, sasi }, // final kendi uzun hortumunu ve kablosunu çizer (final.js)
    yut(renk = '#e07a5f') { yumru.push({ t: 1, renk }); },
    oksur(n = 12) { oks = 1.1; agiz.getWorldPosition(_a); agiz.getWorldDirection(_b); puf(_a, n, 2.4, _b.clone().multiplyScalar(4)); },
    puf(p, n = 8, h = 2) { puf(p.isVector3 ? p : V(...p), n, h); },
    isinla() { ilk = true; kabloVar = false; bas.userData.e = null; },
    dispose() { for (const o of at) o.dispose?.(); isikS.dispose(); grup.removeFromParent(); },
  };
}
