// Çorabın Teki haritası: yatak-alti  (üretilmiş dosya; kaynak: haritalar/kaynak/)
// Sözleşme sürüm 1. Durağan dünyanın dolaylı ışığı lightmap'te, güneş gerçek zamanlı.
const AD = 'yatak-alti';
export async function build(THREE, opts) {
  const yukle = (f) => opts.yukle(AD + '/' + f);
  const veri = JSON.parse(new TextDecoder().decode(await yukle('veri.json')));
  const { GLTFLoader, MeshoptDecoder } = opts.eklenti;
  const group = new THREE.Group(); group.name = AD;
  const cop = [];                                   // dispose edilecekler
  const aniso = opts.anisotropy || 4;
  async function doku(f, srgb, tekrar = true, ters = false) {
    const b = new Blob([await yukle(f)], { type: 'image/webp' });
    const im = await createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none', imageOrientation: ters ? 'flipY' : 'none' });
    const t = new THREE.Texture(im); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    if (tekrar) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = aniso; t.needsUpdate = true; cop.push(t); return t;
  }
  // yüzey ayrıntısı: gri yükseklik -> RG eğim, B değer; UV'siz, konumdan üç yönlü kaplanır
  async function ayrinti(f) {
    const im = await createImageBitmap(new Blob([await yukle(f)], { type: 'image/webp' }), { colorSpaceConversion: 'none' }), n = im.width;
    if (typeof OffscreenCanvas === 'undefined' && typeof document === 'undefined') { const t = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); cop.push(t); return t; } // Node'daki rota denemesi
    const cv = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(n, n) : Object.assign(document.createElement('canvas'), { width: n, height: n });
    const c = cv.getContext('2d', { willReadFrequently: true }); c.drawImage(im, 0, 0); im.close?.(); const s = c.getImageData(0, 0, n, n).data, o = new Uint8Array(n * n * 4), e = n - 1;
    for (let y = 0; y < n; y++) { const u = ((y - 1) & e) * n, a = ((y + 1) & e) * n, b = y * n;
      for (let x = 0; x < n; x++) { const i = (b + x) * 4; o[i] = Math.max(0, Math.min(255, 128 - (s[(b + ((x + 1) & e)) * 4] - s[(b + ((x - 1) & e)) * 4]) * 1.1)); o[i + 1] = Math.max(0, Math.min(255, 128 - (s[(a + x) * 4] - s[(u + x) * 4]) * 1.1)); o[i + 2] = s[i]; o[i + 3] = 255; } }
    const t = new THREE.DataTexture(o, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; cop.push(t); return t;
  }
  const isimler = new Set(); for (const m of Object.values(veri.mats)) { if (m.d) isimler.add('s' + m.d); if (m.n) isimler.add('n' + m.n); if (m.r) isimler.add('n' + m.r); }
  const ayr = {}; await Promise.all([...new Set(Object.values(veri.mats).filter(m => m.a).map(m => m.a[0]))].map(async f => { ayr[f] = await ayrinti(f); }));
  const dokular = {}; await Promise.all([...isimler].map(async k => { dokular[k] = await doku(k.slice(1), k[0] === 's'); }));
  const lm = await doku('isik.webp', true, false); lm.channel = 1; lm.generateMipmaps = false; lm.minFilter = THREE.LinearFilter;
  const cevre = await doku('cevre.webp', true, false, true); cevre.mapping = THREE.EquirectangularReflectionMapping;
  const gok = veri.env.gok ? await doku('gok.webp', true, false, true) : null; if (gok) gok.mapping = THREE.EquirectangularReflectionMapping;
  const kir = await doku('kir.webp', false);
  const uZaman = { value: 0 }, uGuc = { value: 1 };
  const SC = THREE.ShaderChunk;
  const begin0 = SC.lights_fragment_begin.replace(/#if \( NUM_POINT_LIGHTS > 0 \) && defined\( RE_Direct \)/, '#if 0');
  const maps0 = SC.lights_fragment_maps
    .replace('irradiance += getIBLIrradiance( geometryNormal );', '')
    .replace('radiance += iblRadiance;', 'float lmL = dot( lightMapIrradiance, vec3( 0.3, 0.5, 0.2 ) ); radiance += iblRadiance * ' + (1 / (veri.env.dolayli || 1)).toFixed(3) + ' * clamp( lmL * ' + (veri.speculark || 1.2).toFixed(2) + ', 0.04, 1.0 );');
  const kumasEk = `
#if NUM_DIR_LIGHTS > 0
  { float arka = saturate( -dot( geometryNormal, directLight.direction ) ); float on = saturate( dot( geometryNormal, directLight.direction ) );
    reflectedLight.directDiffuse += directLight.color * ( arka * 0.5 + 0.10 * ( 1.0 - on ) ) * BRDF_Lambert( pow( material.diffuseContribution, vec3( 0.85 ) ) ); }
#endif`;
  const mats = {};
  function malzeme(ad, isikli) {
    const key = ad + (isikli ? '' : '*'); if (mats[key]) return mats[key];
    const m = veri.mats[ad]; if (!m) throw new Error('malzeme yok: ' + ad);
    const saydam = m.alpha < 1 || m.kesik;
    let o;
    if (m.emis) { o = new THREE.MeshBasicMaterial({ color: new THREE.Color(m.renk).multiplyScalar(m.emis), map: m.d ? dokular['s' + m.d] : null, toneMapped: true, fog: m.fog !== 0 }); }
    else {
      o = new THREE.MeshStandardMaterial({ color: m.renk, roughness: m.rough, metalness: m.metal, map: m.d ? dokular['s' + m.d] : null, normalMap: m.n ? dokular['n' + m.n] : null });
      if (m.n) o.normalScale.set(m.nor, m.nor);
      if (m.r) { o.roughnessMap = dokular['n' + m.r]; o.roughness = m.rough / .7; }
      if (isikli && !(m.alpha < 1)) { o.lightMap = lm; o.lightMapIntensity = Math.PI * veri.lm * (veri.env.dolayli || 1); }
      o.onBeforeCompile = (s) => {
        if (o.lightMap) s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', begin0 + (m.kumas ? kumasEk : '')).replace('#include <lights_fragment_maps>', maps0);
        else if (m.kumas) s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', SC.lights_fragment_begin + kumasEk);
        const kirli = !m.kumas && m.kir !== 0 && !(m.alpha < 1);
        if (kirli || m.a) {   // yaşanmışlık (dünya ölçekli leke) + yüzey ayrıntısı; hareketlilerde nesneyle birlikte taşınır
          s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDun, vDn;').replace('#include <fog_vertex>', `#include <fog_vertex>\nvDun = position * length( modelMatrix[ 0 ].xyz )${isikli ? ' + modelMatrix[ 3 ].xyz' : ''}; vDn = normal;`);
          let bas = 'varying vec3 vDun, vDn;', renk = '', puruz = '';
          if (kirli) { s.uniforms.uKir = { value: kir }; bas += ' uniform sampler2D uKir; vec3 kirG;'; const g = (m.kir ?? .6).toFixed(2);
            renk += `{ vec3 an = abs( vDn ); vec2 ku = an.y > max( an.x, an.z ) ? vDun.xz : an.x > an.z ? vDun.zy : vDun.xy; vec3 k1 = texture2D( uKir, ku * 0.045 ).rgb, k2 = texture2D( uKir, ku * 0.21 + 0.37 ).rgb; kirG = vec3( k1.r * 0.6 + k2.r * 0.4, k2.g, k1.b ) - 0.5;
              diffuseColor.rgb *= 1.0 + ( kirG.x * 0.55 + kirG.z * 0.35 ) * ${g}; }`;
            puruz += `roughnessFactor += ( kirG.y * 0.7 + kirG.x * 0.3 ) * ${g};`; }
          if (m.a) { s.uniforms.uAyr = { value: ayr[m.a[0]] }; s.uniforms.uAyrP = { value: new THREE.Vector4(m.a[1], m.a[2], m.a[3], m.a[4]) };
            bas += ' uniform sampler2D uAyr; uniform vec4 uAyrP; uniform mat4 modelViewMatrix; vec3 ayrD; float ayrV;';
            renk += `{ vec3 aw = abs( vDn ); aw = aw * aw; aw = aw * aw; aw /= aw.x + aw.y + aw.z + 1e-5; vec3 ap = vDun * uAyrP.x; vec3 ax = texture2D( uAyr, ap.zy ).rgb - 0.5, ay = texture2D( uAyr, ap.xz ).rgb - 0.5, az = texture2D( uAyr, ap.xy ).rgb - 0.5;
              ayrV = dot( aw, vec3( ax.b, ay.b, az.b ) ); ayrD = aw.x * vec3( 0.0, ax.g, ax.r ) + aw.y * vec3( ay.r, 0.0, ay.g ) + aw.z * vec3( az.r, az.g, 0.0 ); diffuseColor.rgb *= max( 0.0, 1.0 + ayrV * uAyrP.z * 2.0 ); }`;
            puruz += 'roughnessFactor -= ayrV * uAyrP.w * 2.0;';
            s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize( normal + mat3( modelViewMatrix ) * ayrD * ( 2.0 * uAyrP.y / length( modelViewMatrix[ 0 ].xyz ) ) );'); }
          s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + bas).replace('#include <color_fragment>', '#include <color_fragment>\n' + renk).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + puruz + ' roughnessFactor = clamp( roughnessFactor, 0.04, 1.0 );');
        }
        if (m.ruzgar) {
          s.uniforms.uZaman = uZaman; s.uniforms.uGuc = uGuc;
          s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uZaman, uGuc;')
            .replace('#include <begin_vertex>', `#include <begin_vertex>
            { vec3 dp = ( modelMatrix * vec4( position, 1.0 ) ).xyz; float ust = ${veri.ruzgarUst || '1e3'}; float w = clamp( ( ust - dp.y ) / 4.0, 0.0, 1.4 ); w *= w * ${(+m.ruzgar).toFixed(2)};
              float f = sin( uZaman * 1.7 + dp.x * 0.55 + dp.z * 0.3 ) + 0.5 * sin( uZaman * 3.3 + dp.x * 1.3 - dp.y * 0.8 ); transformed.z += w * uGuc * ( 0.16 * f + 0.12 ) / length( modelMatrix[ 2 ].xyz ); }`);
        }
      };
      o.customProgramCacheKey = () => [!!o.lightMap, m.kumas, m.ruzgar, m.kir, m.alpha < 1, !!m.a, isikli, AD].join();
    }
    if (m.cift) o.side = THREE.DoubleSide;
    if (m.alpha < 1) { o.transparent = true; o.opacity = m.alpha; o.depthWrite = false; }
    if (m.kesik) { o.alphaTest = .5; }
    if (m.pof) { o.polygonOffset = true; o.polygonOffsetFactor = -1; o.polygonOffsetUnits = -2; }
    o.name = ad; cop.push(o); mats[key] = o; return o;
  }
  const ld = new GLTFLoader(); ld.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await ld.parseAsync(await yukle('oda.glb'), '');
  const dugum = {}; gltf.scene.updateMatrixWorld(true);
  for (const n of [...gltf.scene.children]) {
    const du = n.name.startsWith('duragan'), uz = n.name === 'duragan_uzak'; const g = n; group.add(g);
    g.traverse(o => { if (!o.isMesh) return; const ad = o.material.name, m = veri.mats[ad]; o.material = malzeme(ad, du); cop.push(o.geometry);
      const golge = !(m.emis || m.alpha < 1 || m.golge === 0 || uz); o.castShadow = golge; o.receiveShadow = !m.emis; if (m.alpha < 1) o.renderOrder = 2; if (du) o.matrixAutoUpdate = false; });
    if (!du) dugum[n.name] = g;
  }
  // güneş
  const sun = new THREE.DirectionalLight(veri.sun.renk, veri.sun.guc); const yon = new THREE.Vector3(...veri.sun.yon).normalize();
  sun.target.position.set(...veri.sun.hedef); sun.position.copy(sun.target.position).addScaledVector(yon, veri.sun.uzak); sun.castShadow = true;
  const sc = sun.shadow.camera, sw = veri.sun.yari; sc.left = -sw; sc.right = sw; sc.top = sw; sc.bottom = -sw; sc.near = 1; sc.far = veri.sun.uzak * 2; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; sun.shadow.radius = 2.5;
  group.add(sun, sun.target);
  for (const l of veri.isiklar || []) { const p = new THREE.PointLight(l.renk, l.guc, l.uzak || 0, 2); p.position.set(...l.p); group.add(p); }
  const colliders = veri.colliders, grabs = veri.grabs, zones = veri.zones;
  const ci = Object.fromEntries(colliders.map(c => [c.id, c])), gi = Object.fromEntries(grabs.map(c => [c.id, c])), zi = Object.fromEntries(zones.map(c => [c.id, c]));
  // hareketliler: hareket(id, t) -> { p, q } ; bağlı verileri rijit taşır
  const _m = new THREE.Matrix4(), _b = new THREE.Matrix4(), _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), bir = new THREE.Vector3(1, 1, 1);
  const mv = {};
  for (const m of veri.movers) {
    const q0 = new THREE.Quaternion(...m.q); _b.compose(_v.set(...m.p), q0, bir).invert(); const iq = q0.clone().invert();
    const yerel = (p) => new THREE.Vector3(...p).applyMatrix4(_b), kay = [];
    for (const id of m.colliderIds) { const o = ci[id]; kay.push({ o, k: 'c', p: yerel(o.c), q: iq.clone().multiply(new THREE.Quaternion(...o.q)) }); }
    for (const id of m.zoneIds) { const o = zi[id]; kay.push({ o, k: 'c', p: yerel(o.c), q: iq.clone().multiply(new THREE.Quaternion(...(o.q || [0, 0, 0, 1]))) }); }
    for (const id of m.grabIds) { const o = gi[id]; for (const k of ['p', 'a', 'b']) if (o[k]) kay.push({ o, k, p: yerel(o[k]) }); }
    mv[m.id] = { p0: new THREE.Vector3(...m.p), q0, kay };
  }
  function koy(id, p, q) {
    const m = mv[id], d = dugum[id]; _m.compose(p, q, bir);
    if (d) { d.position.copy(p); d.quaternion.copy(q); }
    for (const e of m.kay) { _v.copy(e.p).applyMatrix4(_m); const a = e.o[e.k]; a[0] = _v.x; a[1] = _v.y; a[2] = _v.z; if (e.q) { _q2.copy(q).multiply(e.q); const b = e.o.q || (e.o.q = [0, 0, 0, 1]); b[0] = _q2.x; b[1] = _q2.y; b[2] = _q2.z; b[3] = _q2.w; } }
  }
  // kayıp düğmeler: oyun, toplananı adından bulup gizler
  const pickups = (veri.ek?.pickups || []).map(([ad, p], i) => ({ id: 'dugme_' + i, p: [...p], ad })), donen = [];
  if (pickups.length) {
    const sed = [[0, -.07], [.4, -.07], [.45, -.02], [.45, .05], [.4, .1], [.34, .09], [.29, .03], [0, .02]].map(([x, y]) => new THREE.Vector2(x, y)), gv = new THREE.LatheGeometry(sed, 40), dl = new THREE.CylinderGeometry(.06, .06, .15, 12), ip = new THREE.TorusGeometry(.1, .022, 6, 16, Math.PI), koyu = new THREE.MeshStandardMaterial({ color: '#2c1d18', roughness: .8 }), sac = new THREE.MeshStandardMaterial({ color: '#f3e6cf', roughness: .9 }); cop.push(gv, dl, ip, koyu, sac);
    pickups.forEach((k, i) => {
      const renk = ['#ff6a4d', '#f2b01e', '#1f9aa0', '#e85a8a', '#7ab648'][i % 5], m = new THREE.MeshPhysicalMaterial({ color: renk, roughness: .28, clearcoat: .7, clearcoatRoughness: .15, emissive: renk, emissiveIntensity: .22, side: THREE.DoubleSide }), o = new THREE.Group(), g = new THREE.Group(); cop.push(m);
      g.add(new THREE.Mesh(gv, m)); for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const d = new THREE.Mesh(dl, koyu); d.position.set(a * .1, -.018, b * .1); g.add(d); } for (const a of [-1, 1]) { const d = new THREE.Mesh(ip, sac); d.position.set(a * .1, .05, 0); d.rotation.y = Math.PI / 2; g.add(d); }
      g.rotation.x = 1.25; g.traverse(q => { if (q.isMesh) q.castShadow = true; }); o.name = k.id; o.position.set(...k.p); o.add(g); group.add(o); donen.push(o);
    });
  }
  const api = { THREE, group, dugum, mv, koy, zi, gi, ci, uZaman, uGuc, veri, mats, cop, sun, _v, _q };
  const ozel = await kur(api);
  function update(dt, t, durum = {}) { uZaman.value = t; ozel(dt, t, durum); donen.forEach((o, i) => { o.rotation.y = t * 1.1 + i; o.position.y = pickups[i].p[1] + Math.sin(t * 1.7 + i * 1.3) * .07; }); }
  update(0, 0);
  const env = { background: veri.env.background ? new THREE.Color(veri.env.background) : gok || cevre, fog: veri.env.fog ? new THREE.Fog(veri.env.fog[0], veri.env.fog[1], veri.env.fog[2]) : null, exposure: veri.env.exposure, environment: cevre, environmentIntensity: veri.env.yogunluk * veri.cevreGuc * (veri.env.dolayli || 1) };
  return { group, colliders, grabs, zones, pickups, movers: veri.movers.map(({ id, colliderIds, grabIds, zoneIds }) => ({ id, colliderIds, grabIds, zoneIds })),
    spawns: veri.spawns, checkpoints: veri.checkpoints, goal: veri.goal, killY: veri.killY, bounds: veri.bounds, env, sun, sesler: veri.sesler, kisimlar: veri.kisimlar, rota: veri.rota, intro: veri.intro, ...(veri.ek?.oyun || {}), update,
    dispose() { for (const c of cop) { c.dispose?.(); if (c.isTexture && c.image?.close) c.image.close(); } sun.shadow.map?.dispose(); group.removeFromParent(); } };
}
// Yatak Altı Ormanı'na özgü: devriye gezen süpürge, sallanan yay, ışık huzmeleri, uçuşan toz, sıcak hava
async function kur({ THREE, group, koy, uGuc, veri, cop }) {
  const p = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Euler(), m4 = new THREE.Matrix4();
  // huzmeler: etekten süzülen gün batımı
  const y = new THREE.Vector3(...veri.sun.yon).normalize();
  const hm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec2 u; varying vec3 w; void main(){ u = uv; w = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
    fragmentShader: 'varying vec2 u; varying vec3 w; uniform float t; void main(){ float a = smoothstep( 0.0, 0.25, u.y ) * ( 1.0 - u.y ) * smoothstep( 0.0, 0.3, u.x ) * smoothstep( 1.0, 0.7, u.x ); a *= 0.75 + 0.25 * sin( w.x * 2.1 + t * 0.4 ); gl_FragColor = vec4( vec3( 1.0, 0.56, 0.26 ) * a * 0.20, 1.0 ); }' }); cop.push(hm);
  const pos = [], uv = [], ix = [];
  for (let i = 0; i < 15; i++) { const x = -20 + i * 2.7 + Math.sin(i * 7.7), w = 1.1 + .8 * Math.abs(Math.sin(i * 3.1)), u = 6.4, k = pos.length / 3, L = u / y.y * .92; for (const [dx, s] of [[0, 0], [w, 0], [w, 1], [0, 1]]) { pos.push(x + dx - y.x * L * s, u - y.y * L * s, 14 - y.z * L * s); uv.push(dx ? 1 : 0, s); } ix.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); hg.setIndex(ix); cop.push(hg); const hu = new THREE.Mesh(hg, hm); hu.renderOrder = 5; group.add(hu);
  // toz zerreleri
  const N = 420, tg = new THREE.BufferGeometry(), a = new Float32Array(N * 3), s = new Float32Array(N); for (let i = 0; i < N; i++) { const r = (k) => { const v = Math.sin(i * k + k) * 43758.5; return v - Math.floor(v); }; const sic = i > 330; a[i * 3] = sic ? 7.5 + r(3.1) * 12 : -24 + r(3.1) * 46; a[i * 3 + 1] = r(5.7) * 11; a[i * 3 + 2] = sic ? -17.2 + r(7.3) * 3 : -13 + r(7.3) * 28; s[i] = (sic ? 1 : 0) + r(9.1) * .9; }
  tg.setAttribute('position', new THREE.BufferAttribute(a, 3)); tg.setAttribute('s', new THREE.BufferAttribute(s, 1)); cop.push(tg);
  const tm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } }, vertexShader: 'attribute float s; uniform float t; varying float a; void main(){ vec3 p = position; float k = step( 1.0, s ); float f = fract( s ); p.x += sin( t * 0.25 + f * 40.0 ) * 0.7; p.z += cos( t * 0.2 + f * 70.0 ) * 0.7; p.y = mix( mod( p.y + sin( t * 0.3 + f * 30.0 ) * 0.5, 11.0 ), mod( p.y + t * ( 2.5 + f * 3.0 ), 19.0 ), k ); a = 0.35 + 0.65 * sin( t * 0.8 + f * 50.0 ) * sin( t * 0.8 + f * 50.0 ); vec4 m = modelViewMatrix * vec4( p, 1.0 ); gl_PointSize = ( 26.0 + 30.0 * f ) / max( 1.0, -m.z ); gl_Position = projectionMatrix * m; }',
    fragmentShader: 'varying float a; void main(){ float d = length( gl_PointCoord - 0.5 ); gl_FragColor = vec4( vec3( 1.0, 0.72, 0.45 ) * smoothstep( 0.5, 0.1, d ) * a * 0.55, 1.0 ); }' }); cop.push(tm);
  const tz = new THREE.Points(tg, tm); tz.frustumCulled = false; tz.renderOrder = 6; group.add(tz);
  // fener, robot ve toz verisi ana/kaynak/fener.js ile toz.js'e m.yatak olarak gider; konumlar durum'dan okunur, iki ekranda aynıdır
  const Y = veri.ek?.oyun?.yatak;
  const R = Y?.robot || { ev: [14.6, -12.9], uc: [8.8, -12.9] }, F = Y?.fener, P = 18;     // robot: P sn'de istasyondan çıkıp döner
  const robotT = (t) => { const f = (t % P) / P, git = f < .5, u = (git ? f : f - .5) * 2, y = Math.min(1, u / .8), k = y * y * (3 - 2 * y), d = Math.max(0, (u - .8) / .2), g = git ? k : 1 - k; return [R.ev[0] + (R.uc[0] - R.ev[0]) * g, R.ev[1] + .3 * Math.sin(t * .9) * g, (git ? Math.PI : 0) - Math.PI * d * d * (3 - 2 * d)]; };
  return (dt, t, durum) => {
    const [rx, rz, ry] = durum?.robotX !== undefined ? [durum.robotX, durum.robotZ, durum.robotA] : robotT(t);
    e.set(0, ry, 0); koy('supurge', p.set(rx, .01 * Math.sin(t * 31), rz), q.setFromEuler(e));
    if (F) { e.set(0, durum?.fenerA || 0, durum?.fenerE ?? -.12, 'YXZ'); koy('fener', p.set(...F.p), q.setFromEuler(e)); }
    const w = .2 * Math.sin(t * 1.25); e.set(w * .5, 0, w); koy('yayli', p.set(-11.4 + 3 * Math.sin(w), 7.4 + .25 * Math.sin(t * 2.5), -12.2 + 1.2 * Math.sin(w * .5)), q.setFromEuler(e));
    hm.uniforms.t.value = tm.uniforms.t.value = t;
  };
}

