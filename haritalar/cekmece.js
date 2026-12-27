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
// Çekmece Sarayı'na özgü: durum ile açılıp kapanan çekmeceler, düşen kravat, dönen müzik kutusu, damlayan su, ışıltılar
async function kur({ THREE, group, koy, veri, cop, gi, mv }) {
  const p = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Euler(), M = Object.fromEntries(veri.movers.map(m => [m.id, { p: m.p, q: new THREE.Quaternion(...m.q) }]));
  const G = veri.goal.c, rast = (i, k) => { const v = Math.sin(i * k + k) * 43758.5; return v - Math.floor(v); };
  const N = 160, g = new THREE.BufferGeometry(), a = new Float32Array(N * 3), s = new Float32Array(N); for (let i = 0; i < N; i++) { a[i * 3] = G[0] + (rast(i, 3.3) - .5) * 14; a[i * 3 + 1] = G[1] - 1 + rast(i, 5.1) * 9; a[i * 3 + 2] = G[2] + (rast(i, 7.9) - .5) * 17; s[i] = rast(i, 9.7); }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1)); cop.push(g);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, k: { value: 1 } }, vertexShader: 'attribute float s; uniform float t; varying float a; void main(){ vec3 p = position; p.y += sin( t * 0.5 + s * 40.0 ) * 0.8; p.x += sin( t * 0.3 + s * 90.0 ) * 0.6; a = pow( 0.5 + 0.5 * sin( t * 2.0 + s * 60.0 ), 3.0 ); vec4 m = modelViewMatrix * vec4( p, 1.0 ); gl_PointSize = ( 40.0 + 60.0 * s ) / max( 1.0, -m.z ); gl_Position = projectionMatrix * m; }',
    fragmentShader: 'uniform float k; varying float a; void main(){ float d = length( gl_PointCoord - 0.5 ); gl_FragColor = vec4( vec3( 1.0, 0.82, 0.45 ) * smoothstep( 0.5, 0.0, d ) * a * k, 1.0 ); }' }); cop.push(m); const pt = new THREE.Points(g, m); pt.frustumCulled = false; group.add(pt);
  // vazonun suyu: tepenin ön kenarından askı koluna, oradan eldiven çekmecesinin köşesine damlar
  const DN = 26, dg = new THREE.SphereGeometry(1, 8, 6), dm = new THREE.MeshStandardMaterial({ color: '#a8ddff', roughness: .08, transparent: true, opacity: .8 }), su = new THREE.InstancedMesh(dg, dm, DN), X = new THREE.Matrix4(); su.frustumCulled = false; group.add(su); cop.push(dg, dm, su);
  const damlalar = (t) => { for (let i = 0; i < DN; i++) { let x, y, z, b; if (i < 14) { const u = (t * .62 + i / 14 + .04 * rast(i, 3.1)) % 1; y = 40.4 - 12.1 * u * u; x = 0; z = 8.2 + u * .5; b = .085 + .04 * rast(i, 2.2); } else { const u = (t * 1.7 + rast(i, 4.7)) % 1, A = rast(i, 6.1) * 3 + 1.6, r = u * (1 + rast(i, 8.3)); x = Math.cos(A) * r * 1.1; z = 8.7 + Math.sin(A) * r * .7; y = 28.3 + 1.6 * u - 4 * u * u; b = .06; } X.makeScale(b, b * (i < 14 ? 2.4 : 1.2), b).setPosition(50.2 - z, y, 8 + x); su.setMatrixAt(i, X); } su.instanceMatrix.needsUpdate = true; };
  const yum = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x), geri = (x) => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; // geri: hafif taşarak yerine oturur
  const cek = (id, dis, y = 0) => koy(id, p.set(M[id].p[0] - dis, M[id].p[1] + y, M[id].p[2]), M[id].q);
  const ip = gi.kravat_ipi, ipR = ip.r, ipK = ip.kay, KA = new THREE.Vector3(41.2, 29.5, 15.9), kol = new THREE.Vector3(...M.kravat.p).sub(KA), don = new THREE.Quaternion().setFromUnitVectors(kol.clone().normalize(), new THREE.Vector3(0, -1, 0)), dq = new THREE.Quaternion();
  return (dt, t, d) => {
    const k1 = d?.cek1 || 0, k2 = d?.cek2 || 0, k3 = d?.cek3 || 0, sr = d ? d.saray ?? 1 : 0, zor = d?.sikis || 0;
    cek('L1', 1.6 * (1 - k1)); cek('R1', 8 * k1); cek('R1i', 8 * k1, -1.8 * (1 - geri(k1 * 2.2 - 1.2))); cek('R1k', 8 * k1 - .75 * (1 - k1), -.35 * (1 - k1));
    cek('R2', 1.6 * (1 - k2)); cek('L2', 9 * k2); cek('L2i', 9 * k2, -4.4 * (1 - geri(k2 * 2.2 - 1.2)));
    cek('L3', 1.2 * (1 - k3) + zor * .09 * Math.sin(t * 46)); cek('R3', 7.5 * k3); cek('R3i', 7.5 * k3, -3 * (1 - geri(k3 * 2.2 - 1.2))); cek('R3a', 7.5 * k3);
    cek('L4', 1.4 + 9.6 * sr); cek('L4i', 1.4 + 9.6 * sr, -7.3 * (1 - geri(sr * 2 - 1)));
    // sağdaki çekmece açılınca kravatın düğümü askı kolundan kurtulur, kravat çekmecenin kulpundan aşağı sarkar
    const dus = yum(k3 * 1.6); dq.identity().slerp(don, dus); p.copy(kol).applyQuaternion(dq).add(KA); p.x -= 7.5 * k3; const uc = p.clone(); koy('kravat', p, dq.multiply(M.kravat.q)); koy('kravatuc', uc, M.kravatuc.q); ip.kay = dus > .02 ? null : ipK; if (dus > .02 && dus < .98) ip.r = -99; else ip.r = ipR;
    e.set(0, t * .55, 0); koy('muzik', p.fromArray(M.muzik.p), q.setFromEuler(e).multiply(M.muzik.q)); m.uniforms.t.value = t; m.uniforms.k.value = .15 + .85 * sr; damlalar(t);
  };
}

