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
