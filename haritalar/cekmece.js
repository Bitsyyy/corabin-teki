// Çorabın Teki haritası: cekmece  (üretilmiş dosya; kaynak: haritalar/kaynak/)
// Sözleşme sürüm 1. Durağan dünyanın dolaylı ışığı lightmap'te, güneş gerçek zamanlı.
const AD = 'cekmece';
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
  const isimler = new Set(); for (const m of Object.values(veri.mats)) { if (m.d) isimler.add('s' + m.d); if (m.n) isimler.add('n' + m.n); }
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
      if (isikli && !(m.alpha < 1)) { o.lightMap = lm; o.lightMapIntensity = Math.PI * veri.lm * (veri.env.dolayli || 1); }
      o.onBeforeCompile = (s) => {
        if (o.lightMap) s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', begin0 + (m.kumas ? kumasEk : '')).replace('#include <lights_fragment_maps>', maps0);
        else if (m.kumas) s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', SC.lights_fragment_begin + kumasEk);
        if (!m.kumas && m.kir !== 0 && !(m.alpha < 1)) {   // yaşanmışlık: dünya ölçekli leke, çizik ve parlaklık değişimi
          s.uniforms.uKir = { value: kir };
          s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDun, vDn;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvDun = ( modelMatrix * vec4( position, 1.0 ) ).xyz; vDn = mat3( modelMatrix ) * normal;');
          s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vDun, vDn; uniform sampler2D uKir; vec3 kirG;')
            .replace('#include <color_fragment>', `#include <color_fragment>
            { vec3 an = abs( vDn ); vec2 ku = an.y > max( an.x, an.z ) ? vDun.xz : an.x > an.z ? vDun.zy : vDun.xy; vec3 k1 = texture2D( uKir, ku * 0.045 ).rgb, k2 = texture2D( uKir, ku * 0.21 + 0.37 ).rgb; kirG = vec3( k1.r * 0.6 + k2.r * 0.4, k2.g, k1.b ) - 0.5;
              diffuseColor.rgb *= 1.0 + ( kirG.x * 0.55 + kirG.z * 0.35 ) * ${(m.kir ?? .6).toFixed(2)}; }`)
            .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor = clamp( roughnessFactor + ( kirG.y * 0.7 + kirG.x * 0.3 ) * ${(m.kir ?? .6).toFixed(2)}, 0.04, 1.0 );`);
        }
        if (m.ruzgar) {
          s.uniforms.uZaman = uZaman; s.uniforms.uGuc = uGuc;
          s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uZaman, uGuc;')
            .replace('#include <begin_vertex>', `#include <begin_vertex>
            { vec3 dp = ( modelMatrix * vec4( position, 1.0 ) ).xyz; float ust = ${veri.ruzgarUst || '1e3'}; float w = clamp( ( ust - dp.y ) / 4.0, 0.0, 1.4 ); w *= w * ${(+m.ruzgar).toFixed(2)};
              float f = sin( uZaman * 1.7 + dp.x * 0.55 + dp.z * 0.3 ) + 0.5 * sin( uZaman * 3.3 + dp.x * 1.3 - dp.y * 0.8 ); transformed.z += w * uGuc * ( 0.16 * f + 0.12 ) / length( modelMatrix[ 2 ].xyz ); }`);
        }
      };
      o.customProgramCacheKey = () => [!!o.lightMap, m.kumas, m.ruzgar, m.kir, m.alpha < 1, AD].join();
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
  const api = { THREE, group, dugum, mv, koy, zi, gi, ci, uZaman, uGuc, veri, mats, cop, sun, _v, _q };
  const ozel = await kur(api);
  function update(dt, t) { uZaman.value = t; ozel(dt, t); }
  update(0, 0);
  const env = { background: veri.env.background ? new THREE.Color(veri.env.background) : gok || cevre, fog: veri.env.fog ? new THREE.Fog(veri.env.fog[0], veri.env.fog[1], veri.env.fog[2]) : null, exposure: veri.env.exposure, environment: cevre, environmentIntensity: veri.env.yogunluk * veri.cevreGuc * (veri.env.dolayli || 1) };
  return { group, colliders, grabs, zones, movers: veri.movers.map(({ id, colliderIds, grabIds, zoneIds }) => ({ id, colliderIds, grabIds, zoneIds })),
    spawns: veri.spawns, checkpoints: veri.checkpoints, goal: veri.goal, killY: veri.killY, bounds: veri.bounds, env, sun, sesler: veri.sesler, kisimlar: veri.kisimlar, rota: veri.rota, intro: veri.intro, update,
    dispose() { for (const c of cop) { c.dispose?.(); if (c.isTexture && c.image?.close) c.image.close(); } sun.shadow.map?.dispose(); group.removeFromParent(); } };
}
// Çekmece Sarayı'na özgü: kendi kendine kayan çekmece, müzik kutusu, ışıltılar
async function kur({ THREE, group, koy, veri, cop }) {
  const p = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Euler(), m0 = veri.movers.find(m => m.id === 'cek3'), m1 = veri.movers.find(m => m.id === 'muzik'), q0 = new THREE.Quaternion(...m0.q), q1 = new THREE.Quaternion(...m1.q);
  const N = 160, g = new THREE.BufferGeometry(), a = new Float32Array(N * 3), s = new Float32Array(N), G = veri.goal.c; for (let i = 0; i < N; i++) { const r = (k) => { const v = Math.sin(i * k + k) * 43758.5; return v - Math.floor(v); }; a[i * 3] = G[0] + (r(3.3) - .5) * 14; a[i * 3 + 1] = G[1] - 1 + r(5.1) * 9; a[i * 3 + 2] = G[2] + (r(7.9) - .5) * 17; s[i] = r(9.7); }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1)); cop.push(g);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } }, vertexShader: 'attribute float s; uniform float t; varying float a; void main(){ vec3 p = position; p.y += sin( t * 0.5 + s * 40.0 ) * 0.8; p.x += sin( t * 0.3 + s * 90.0 ) * 0.6; a = pow( 0.5 + 0.5 * sin( t * 2.0 + s * 60.0 ), 3.0 ); vec4 m = modelViewMatrix * vec4( p, 1.0 ); gl_PointSize = ( 40.0 + 60.0 * s ) / max( 1.0, -m.z ); gl_Position = projectionMatrix * m; }',
    fragmentShader: 'varying float a; void main(){ float d = length( gl_PointCoord - 0.5 ); gl_FragColor = vec4( vec3( 1.0, 0.82, 0.45 ) * smoothstep( 0.5, 0.0, d ) * a, 1.0 ); }' }); cop.push(m); const pt = new THREE.Points(g, m); pt.frustumCulled = false; group.add(pt);
  const yum = (x) => x * x * (3 - 2 * x), T = 11;
  return (dt, t) => {   // 11 sn: 5 sn açık, kapanır, 1 sn kapalı, açılır
    const u = t % T, k = u < 5 ? 0 : u < 7.2 ? yum((u - 5) / 2.2) : u < 8.2 ? 1 : u < 10 ? 1 - yum((u - 8.2) / 1.8) : 0;
    koy('cek3', p.set(m0.p[0] + 4.4 * k, m0.p[1], m0.p[2]), q0); e.set(0, t * .55, 0); koy('muzik', p.fromArray(m1.p), q.setFromEuler(e).multiply(q1)); m.uniforms.t.value = t;
  };
}

