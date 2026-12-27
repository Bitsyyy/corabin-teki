// Çorabın Teki haritası: camasir-ipi  (üretilmiş dosya; kaynak: haritalar/kaynak/)
// Sözleşme sürüm 1. Durağan dünyanın dolaylı ışığı lightmap'te, güneş gerçek zamanlı.
const AD = 'camasir-ipi';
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
// Balkonlar Arası'na özgü: gezen örtü, sepet, rüzgâr nöbetleri, kedi kuyruğu, damla
async function kur({ THREE, group, dugum, mv, koy, zi, uGuc, veri, cop, _v, _q }) {
  const p = new THREE.Vector3(), e = new THREE.Euler(), q = new THREE.Quaternion();
  const yL2 = (x) => 29.4 - 5.2 * ((x + 16) / 70) * (1 - (x + 16) / 70) + 3.6 * ((54 - x) / 70);
  // damlalar
  const D = veri.ek.damla, dg = new THREE.SphereGeometry(.09, 8, 6), dm = new THREE.MeshStandardMaterial({ color: '#bfe6f2', roughness: .05, transparent: true, opacity: .8 }); cop.push(dg, dm);
  const damla = new THREE.InstancedMesh(dg, dm, 6); damla.frustumCulled = false; group.add(damla); const m4 = new THREE.Matrix4();
  // tohum tüyleri / rüzgâr çizgileri
  const say = 70, pg = new THREE.SphereGeometry(.07, 6, 5), pm = new THREE.MeshBasicMaterial({ color: '#fffdf4', transparent: true, opacity: .85 }); cop.push(pg, pm);
  const tuy = new THREE.InstancedMesh(pg, pm, say); tuy.frustumCulled = false; group.add(tuy);
  const rs = Array.from({ length: say }, (_, i) => [Math.sin(i * 91.7) * .5 + .5, Math.sin(i * 47.3) * .5 + .5, Math.sin(i * 13.9) * .5 + .5]);
  const nobet = (t, f) => { const s = Math.sin(t * .62 + f); return Math.max(0, (s - .15) / .85) ** .7; };      // ~10 sn'de bir esinti
  const E = veri.ek, yL1 = (x) => 9.75 - 4.4 * (x / 60) * (1 - x / 60) + .9 * (x / 60), yon = new THREE.Vector3(), damla2 = new THREE.InstancedMesh(dg, dm, 6); damla2.frustumCulled = false; group.add(damla2);
  const yum = (v) => v * v * (3 - 2 * v);
  return (dt, t, durum = {}) => {
    // makara: ortağı kola asılıyken sepet karşıya gider, bırakınca döner
    const mk = yum(durum.makara || 0), mx = E.makara[0] + (E.makara[1] - E.makara[0]) * mk; e.set(0, 0, .02 * Math.sin(t * 1.4)); koy('msepet', p.set(mx, yL1(mx) - .55, 0), q.setFromEuler(e)); const kx = 27.7 + 8.25 * mk; koy('makarakol', p.set(kx, yL1(kx), 0), q.identity());
    // kedi: durum.kedi 0 uyur, 1 bakar; durum.yumak onu yumağa çevirir; durum.pati vuruş
    const uy = 1 - (durum.kedi || 0), yu = durum.yumak || 0, pa = durum.pati || 0, by = -.75 * yu + .25 * Math.sin(t * .8) * (1 - yu) * (1 - uy), K0 = veri.movers.find(m => m.id === 'kedikafa').p; e.set(0, by * -1, .35 * uy); koy('kedikafa', p.set(K0[0] - .1 * uy, K0[1] - .55 * uy + .03 * Math.sin(t * 1.5), K0[2]), q.setFromEuler(e));
    if (uy > .6) p.x += 6; koy('kedigoz', p, q); if (uy > .6) p.x -= 6;
    const P0 = veri.movers.find(m => m.id === 'pati').p; e.set(0, .9 * Math.sin(pa * Math.PI), -.9 * Math.sin(pa * Math.PI)); koy('pati', p.set(P0[0] - 1.0 * Math.sin(pa * Math.PI), P0[1] + .8 * Math.sin(pa * Math.PI), P0[2]), q.setFromEuler(e));
    const Y0 = veri.movers.find(m => m.id === 'yumak').p; e.set((.12 + .5 * yu) * Math.sin(t * 3.1), 0, .1 * Math.sin(t * 1.3)); koy('yumak', p.fromArray(Y0), q.setFromEuler(e));
    // fırtına: durum.firtina = cephenin yeri (0 sakin, sonra 1 + kat edilen yol). Cephenin gerisinde kalan çamaşır uçar
    const fr = durum.firtina || 0; for (const [ad, x, y, son] of E.ucan) { const f = fr >= 1 ? Math.max(0, (54 - (fr - 1)) * -1 + son) / 6 : 0, tit = fr >= 1 ? Math.max(0, Math.min(1, (son - (54 - (fr - 1)) + 5) / 5)) : 0; if (f <= 0) { e.set(.05 * tit * Math.sin(t * 31 + x), 0, .03 * tit * Math.sin(t * 27)); koy(ad, p.set(x, y + .06 * tit * Math.sin(t * 23), -36), q.setFromEuler(e)); } else { const u = Math.min(f, 6); e.set(u * 1.1, u * .7, u * .4); koy(ad, p.set(x - u * 5, y + u * 6 - 1.2 * Math.sin(u * 2), -36 + u * u * 5), q.setFromEuler(e)); } }
    for (let i = 0; i < 6; i++) { const D2 = E.damla2, f = (t * .8 + i / 6 + .4) % 1; m4.makeScale(1, 1 + f, 1); m4.setPosition(D2[0], D2[1] - (D2[1] - D2[3]) * f * f, D2[2]); damla2.setMatrixAt(i, m4); } damla2.instanceMatrix.needsUpdate = true;
    const x = 39.5 + 1.9 * Math.sin(t * .55), ag = fr >= 1 ? Math.max(0, 42 - (54 - (fr - 1))) / 6 : 0, au = Math.min(6, ag); e.set(au * 1.1, au * .7, au * .4); koy('arabali', p.set(x - au * 5, yL2(x) + au * 6, -36 + au * au * 5), q.setFromEuler(e));
    e.set(.04 * Math.sin(t * 1.1), .2 * Math.sin(t * .4), .04 * Math.sin(t * .9)); koy('sepet', p.set(E.sepet[0], E.sepet[1] + .15 * Math.sin(t * .7), E.sepet[2]), q.setFromEuler(e));
    e.set(0, 0, .12 * Math.sin(t * 1.3) + .1 * Math.sin(t * .37)); koy('kuyruk', p.fromArray(veri.movers.find(m => m.id === 'kuyruk').p), q.setFromEuler(e));
    const g1 = nobet(t, 0), g2 = nobet(t, 2.2); const sakin = fr >= 1 ? .5 : 1; zi.bora.force[2] = 7.5 * g1 * sakin; zi.bora2.force[2] = -7.5 * g2 * sakin; /* fırtına kovalarken yan rüzgâr yarıya iner */ zi.esinti.force[2] = 3 * nobet(t, 4);
    uGuc.value = 1 + 1.6 * Math.max(g1, g2);
    for (let i = 0; i < 6; i++) { const f = (t * .8 + i / 6) % 1; m4.makeScale(1, 1 + f, 1); m4.setPosition(D[0], D[1] - (D[1] - D[3]) * f * f, D[2]); damla.setMatrixAt(i, m4); } damla.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < say; i++) { const r = rs[i], h = i % 2, z = ((r[0] * 40 + t * (2 + r[1] * 3 + 5 * (h ? g1 : g2))) % 40) - 20; m4.makeScale(1, 1, 1 + 2.5 * (h ? g1 : g2)); m4.setPosition((h ? 11 : 0) + r[1] * 24, 28 + r[2] * 9 + Math.sin(t + i) * .5, -36 + z * (h ? 1 : -1)); tuy.setMatrixAt(i, m4); } tuy.instanceMatrix.needsUpdate = true;
  };
}

