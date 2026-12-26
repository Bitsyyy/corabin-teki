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
