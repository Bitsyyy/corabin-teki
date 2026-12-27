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
