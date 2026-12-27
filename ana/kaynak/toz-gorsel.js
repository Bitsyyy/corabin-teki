// toz.js'in görünen yüzü: tüylü toz tavşanları, silinen toz duvarı, dev top ve toz bulutları. Oyun kuralı burada yoktur.
const kis = (v, a, b) => v < a ? a : v > b ? b : v;
export const rast = t => { let s = t >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; };

// Tüy yumağı: girintili küre ve üstünde ince kıllar; renk köşelerde
function yumak(THREE, { r, kil, boy, en, detay, basik = 1, tohum = 5 }) {
  const R = rast(tohum), g0 = new THREE.IcosahedronGeometry(1, detay), a = g0.attributes.position, P = [], N = [], C = [], v = new THREE.Vector3(), n = new THREE.Vector3(), t = new THREE.Vector3(), u = new THREE.Vector3(), ac = new THREE.Color('#d9ccc2'), ko = new THREE.Color('#85766f'), c = new THREE.Color();
  const kab = q => 1 + .07 * Math.sin(q.x * 9 + q.y * 5) + .06 * Math.sin(q.y * 11 - q.z * 7) + .05 * Math.sin(q.z * 13 + q.x * 6), it = (q, m, k) => { P.push(q.x * r, q.y * r * basik, q.z * r); N.push(m.x, m.y, m.z); c.copy(ko).lerp(ac, kis(k, 0, 1)); C.push(c.r, c.g, c.b); };
  for (let i = 0; i < a.count; i++) { n.fromBufferAttribute(a, i).normalize(); const k = kab(n); v.copy(n).multiplyScalar(k); it(v, n, (k - .85) * 2.2 + .18 * n.y); }
  for (let i = 0; i < kil; i++) { const z = R() * 2 - 1, f = R() * 6.283, h = Math.sqrt(1 - z * z); n.set(Math.cos(f) * h, z, Math.sin(f) * h); t.set(R() - .5, R() - .5, R() - .5).cross(n).normalize(); u.copy(n).addScaledVector(t, (R() - .5) * 1.3).normalize(); u.y -= .15; const k = kab(n) * .96, w = en * (.6 + R()), l = boy * (.45 + R() * .9), T = .35 + R() * .5; v.copy(n).multiplyScalar(k).addScaledVector(t, w); it(v, n, T - .2); v.addScaledVector(t, -2 * w); it(v, n, T - .2); v.addScaledVector(t, w).addScaledVector(u, l); it(v, n, T + .35); }
  g0.dispose(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); return g;
}
function birles(THREE, l) { const o = {}; for (const ad of ['position', 'normal', 'color']) { const d = []; for (const g of l) for (const v of g.attributes[ad].array) d.push(v); o[ad] = d; } const g = new THREE.BufferGeometry(); for (const ad in o) g.setAttribute(ad, new THREE.Float32BufferAttribute(o[ad], 3)); for (const x of l) x.dispose(); return g; }
const boya = (THREE, g, renk) => { const h = g.index ? g.toNonIndexed() : g; if (h !== g) g.dispose(); const n = h.attributes.position.count, c = new THREE.Color(renk), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); h.setAttribute('color', new THREE.BufferAttribute(a, 3)); h.deleteAttribute('uv'); return h; };

export function tozGorselYap(THREE, sahne, { n, duvar, kalite }) {
  const G = new THREE.Group(), cop = [], iyi = kalite !== 'low', M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), O = new THREE.Vector3(), U = new THREE.Vector3(0, 1, 0), R = rast(77); sahne.add(G); const sakla = (...x) => { cop.push(...x); return x[0]; };
  const tuy = sakla(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, side: THREE.DoubleSide, envMapIntensity: .75 })), parlak = sakla(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .25, emissive: '#fff2dc', emissiveIntensity: 0 })), goz = sakla(new THREE.MeshBasicMaterial({ vertexColors: true }));

  // ---------- tavşan: +z'ye bakar, tabanı y=0
  const ku = s => { const g = new THREE.SphereGeometry(1, 10, 8); g.scale(.085, .3, .05); g.translate(0, .27, 0); g.rotateZ(-.22 * s); g.rotateX(-.12); g.translate(.15 * s, .56, -.02); return boya(THREE, g, '#b7a79d'); }, ic = s => { const g = new THREE.SphereGeometry(1, 8, 6); g.scale(.045, .2, .03); g.translate(0, .27, .032); g.rotateZ(-.22 * s); g.rotateX(-.12); g.translate(.15 * s, .56, -.02); return boya(THREE, g, '#e9a79f'); };
  const gv = yumak(THREE, { r: .36, kil: iyi ? 620 : 240, boy: .42, en: .02, detay: 3, basik: .92 }); gv.translate(0, .36, 0); const ky = yumak(THREE, { r: .12, kil: 60, boy: .5, en: .05, detay: 1, tohum: 9 }); ky.translate(0, .3, -.36);
  const govde = birles(THREE, [gv, ky, ku(1), ku(-1), ic(1), ic(-1)]);
  const top = (r, x, y, z, renk, e = [1, 1, 1]) => { const g = new THREE.SphereGeometry(r, 12, 10); g.scale(...e); g.translate(x, y, z); return boya(THREE, g, renk); }, acikG = birles(THREE, [-1, 1].flatMap(s => [top(.088, .13 * s, .45, .315, '#fffaf0', [1, 1.12, .6]), top(.052, .125 * s, .45, .362, '#2b1c1a', [1, 1.15, .6]), top(.017, .108 * s, .478, .392, '#ffffff')])), burun = top(.032, 0, .37, .375, '#e2776f', [1.25, .85, .8]);
  const cizgi = s => { const g = new THREE.TorusGeometry(.066, .015, 6, 12, Math.PI); g.rotateZ(Math.PI); g.translate(.13 * s, .47, .355); return boya(THREE, g, '#3a2a28'); }, kapaliG = birles(THREE, [cizgi(-1), cizgi(1)]), acG = birles(THREE, [acikG, burun.clone()]), kaG = birles(THREE, [kapaliG, burun]); sakla(govde, acG, kaG);
  const I = (g, m) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; G.add(o); return o; }, T = [I(govde, tuy), I(acG, goz), I(kaG, goz)]; T[0].castShadow = iyi; T[0].receiveShadow = true; const renk = new THREE.Color(); for (let i = 0; i < n; i++) T[0].setColorAt(i, renk.setHSL(.05 + .06 * R(), .1 + .14 * R(), .74 + .2 * R()));
  const ziyan = new THREE.Matrix4().makeScale(0, 0, 0);
  function tavsan(i, b) { // b: { p, yaw, ez: basıklık, boy, uyu, eg: yana eğilme, q: verilirse yön }
    const s = b.boy ?? 1; if (s <= .01) { for (const o of T) o.setMatrixAt(i, ziyan); return; } if (b.q) Q.copy(b.q); else Q.setFromEuler(E.set(b.on || 0, b.yaw, b.eg || 0, 'YXZ')); const e = b.ez || 0; O.set(s * (1 + e * .5), s * (1 - e), s * (1 + e * .5)); M.compose(P.set(...b.p), Q, O); T[0].setMatrixAt(i, M); T[1].setMatrixAt(i, b.uyu ? ziyan : M); T[2].setMatrixAt(i, b.uyu ? M : ziyan);
  }

  // ---------- dev top
  const tg = sakla(yumak(THREE, { r: 1, kil: iyi ? 5200 : 2000, boy: .3, en: .009, detay: 5, tohum: 21 })), dev = new THREE.Mesh(tg, tuy); dev.castShadow = iyi; dev.visible = false; G.add(dev);

  // ---------- toz duvarı: kabuk kabuk tüy, silinen hücreler bir dokuda
  const gurul = (() => { const N = 256, d = new Uint8Array(N * N * 4), r = rast(3), kaba = Array.from({ length: 24 * 24 }, () => r()), ky2 = (x, y, m) => { const X = x / N * m, Y = y / N * m, i = Math.floor(X), j = Math.floor(Y), f = X - i, h = Y - j, s = f * f * (3 - 2 * f), t = h * h * (3 - 2 * h), k = (a, b) => kaba[((b % m + m) % m % 24) * 24 + (a % m + m) % m % 24]; return (k(i, j) * (1 - s) + k(i + 1, j) * s) * (1 - t) + (k(i, j + 1) * (1 - s) + k(i + 1, j + 1) * s) * t; };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; d[i] = r() * 255; d[i + 1] = (.6 * ky2(x, y, 6) + .4 * ky2(x, y, 16)) * 255; d[i + 2] = ky2(x, y, 24) * 255; d[i + 3] = 255; } const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return sakla(t); })();
  const ort = { cz: { value: new THREE.Vector3() }, tt: { value: 0 } }, kat = iyi ? 7 : 4;
  const D = duvar.map(w => {
    const nz = Math.round((w.z1 - w.z0) / .55), ny = Math.round((w.y1 - w.y0) / .55), ps = [], uv = [], kt = [], nr = [], ix = []; for (let l = -kat + 1; l < kat; l++) { const b0 = ps.length / 3, s = Math.sign(l) || 1; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nz; i++) { ps.push(l * .075, w.y0 + (w.y1 - w.y0) * j / ny, w.z0 + (w.z1 - w.z0) * i / nz); uv.push(i / nz, j / ny); kt.push(l / (kat - 1)); nr.push(s, 0, 0); } for (let j = 0; j < ny; j++) for (let i = 0; i < nz; i++) { const a = b0 + j * (nz + 1) + i; ix.push(a, a + 1, a + nz + 1, a + 1, a + nz + 2, a + nz + 1); } }
    const g = sakla(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(ps, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('kat', new THREE.Float32BufferAttribute(kt, 1)); g.setIndex(ix);
    const dt = sakla(new THREE.DataTexture(w.v, w.nz, w.ny, THREE.RedFormat)); dt.magFilter = dt.minFilter = THREE.LinearFilter; dt.unpackAlignment = 1; dt.needsUpdate = true;
    const m = sakla(new THREE.MeshStandardMaterial({ color: '#a89a90', roughness: 1, side: THREE.DoubleSide, envMapIntensity: .55 })); const u = { gurul: { value: gurul }, sil: { value: dt }, olc: { value: new THREE.Vector2(w.z1 - w.z0, w.y1 - w.y0) }, asil: { value: w.y0 > 0 ? 1 : 0 }, sx: { value: w.x }, ...ort };
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float kat; varying float vK; varying vec2 vS; varying vec3 vW; uniform float tt, sx;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = kat; vS = uv; float dal = sin( position.z * 0.9 + position.y * 0.6 ) * 0.16 + sin( position.z * 2.3 - position.y * 1.4 ) * 0.07 + sin( tt * 0.7 + position.z * 0.5 + position.y ) * 0.035; transformed.x += dal + sx; transformed.z += sin( position.y * 3.0 ) * 0.03 * kat; vW = transformed;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK; varying vec2 vS; varying vec3 vW; uniform sampler2D gurul, sil; uniform vec2 olc; uniform float asil; uniform vec3 cz;').replace('#include <color_fragment>', `#include <color_fragment>
        vec2 yz = vS * olc; vec3 g1 = texture2D( gurul, yz * vec2( 0.11, 0.09 ) ).rgb, g2 = texture2D( gurul, yz * vec2( 0.034, 0.027 ) + 0.3 ).rgb; float tel = texture2D( gurul, yz * vec2( 0.2, 0.055 ) + g1.gb * 0.02 ).r;
        float si = texture2D( sil, vS ).r, ka = abs( vK ), kl = 0.55 * tel + 0.75 * g1.g * g2.g * 2.0; kl *= smoothstep( 0.62, 0.12, si + ( g1.b - 0.5 ) * 0.25 );
        if ( ka > 0.02 && kl < ka * 0.86 || si + ( g1.b - 0.5 ) * 0.34 > 0.5 ) discard; if ( asil > 0.5 && yz.y < 1.0 * g2.g + 0.55 * g1.b + 0.25 * tel ) discard;
        vec3 cs = cz - cameraPosition, cf = vW - cameraPosition; float cl = length( cs ), tk = clamp( dot( cf, cs ) / max( 0.01, cl * cl ), 0.0, 1.0 ), yk = length( cf - cs * tk ); float sey = max( smoothstep( 1.5, 0.6, length( cf ) ), ( 1.0 - smoothstep( 1.1, 2.3, yk ) ) * step( tk, 0.93 ) * 0.93 );
        if ( sey > 0.02 && fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) < sey ) discard;
        float ay = 0.36 + 0.64 * ka; diffuseColor.rgb = mix( diffuseColor.rgb * vec3( 0.7, 0.64, 0.66 ), diffuseColor.rgb * vec3( 1.22, 1.16, 1.08 ), g1.g * 0.6 + tel * 0.4 ) * ay; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.13, 0.1, 0.095 ) * ( 0.5 + ka ), smoothstep( 0.1, 0.36, si ) * 0.85 );`); };
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.receiveShadow = true; G.add(o); return { w, dt, o };
  });

  // ---------- toz bulutu
  const PN = 170, pp = new Float32Array(PN * 3), ps = new Float32Array(PN * 2), pg = sakla(new THREE.BufferGeometry()), parca = Array.from({ length: PN }, () => ({ t: 0 })); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); pg.setAttribute('s', new THREE.BufferAttribute(ps, 2));
  const pm = sakla(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { r: { value: new THREE.Color('#b9a99d') }, h: { value: 500 } }, vertexShader: 'attribute vec2 s; varying float a; uniform float h; void main(){ a = s.y; vec4 m = modelViewMatrix * vec4( position, 1.0 ); gl_PointSize = s.x * h / max( 0.4, -m.z ); gl_Position = projectionMatrix * m; }', fragmentShader: 'uniform vec3 r; varying float a; void main(){ vec2 u = gl_PointCoord - 0.5; float d = length( u ) + 0.06 * sin( atan( u.y, u.x ) * 5.0 + a * 9.0 ); gl_FragColor = vec4( r, smoothstep( 0.5, 0.12, d ) * a ); }' })), po = new THREE.Points(pg, pm); po.frustumCulled = false; po.renderOrder = 7; G.add(po); let sonP = 0;
  function puf(p, n, hiz = 1, boy = .5) { for (let i = 0; i < n; i++) { const o = parca[sonP = (sonP + 1) % PN], f = Math.random() * 6.283, y = Math.random(); Object.assign(o, { t: 1, u: .55 + Math.random() * .7, x: p[0] + (Math.random() - .5) * boy, y: p[1] + (Math.random() - .5) * boy, z: p[2] + (Math.random() - .5) * boy, vx: Math.cos(f) * hiz * (.4 + y), vy: hiz * (.2 + Math.random() * .7), vz: Math.sin(f) * hiz * (.4 + y), b: boy * (.6 + Math.random() * .9) }); } }
  return {
    G, dev, tavsan, puf, sil: i => { D[i].dt.needsUpdate = true; }, duvar: D,
    top(p, r, q) { dev.visible = r > .02; if (!dev.visible) return; dev.position.set(...p); dev.scale.setScalar(r); dev.quaternion.copy(q); },
    yuzey(i, q, p, r, o) { const y = 1 - 2 * (i + .5) / n, f = i * 2.39996, h = Math.sqrt(1 - y * y); O.set(Math.cos(f) * h, y, Math.sin(f) * h).applyQuaternion(q); o.p[0] = p[0] + O.x * r * .86; o.p[1] = p[1] + O.y * r * .86; o.p[2] = p[2] + O.z * r * .86; Q2.setFromUnitVectors(U, O); o.q = (o.q || new THREE.Quaternion()).copy(Q2); return o; },
    ciz(dt, t, coz, kamY) {
      ort.tt.value = t; ort.cz.value.set(coz[0], coz[1] + .5, coz[2]); pm.uniforms.h.value = kamY; for (const o of T) o.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < PN; i++) { const o = parca[i]; if (o.t > 0) { o.t -= dt / o.u; const k = Math.exp(-dt * 2.4); o.vx *= k; o.vy *= k; o.vz *= k; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; pp.set([o.x, o.y, o.z], i * 3); const u = kis(o.t, 0, 1); ps[i * 2] = o.b * (1.7 - u); ps[i * 2 + 1] = .5 * u * Math.min(1, (1 - u) * 8); } else ps[i * 2 + 1] = ps[i * 2] = 0; } pg.attributes.position.needsUpdate = pg.attributes.s.needsUpdate = true;
    },
    dispose() { for (const o of T) o.dispose(); for (const x of cop) x.dispose(); G.removeFromParent(); },
  };
}
