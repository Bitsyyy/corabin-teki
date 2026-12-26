// İki çorabı bağlayan örgü lastik: gevşekken sarkar, gerilince incelir ve kızarır, bırakınca titrer.
export function lastikYap(THREE) {
  const N = 72, K = 10, g = new THREE.BufferGeometry(), P = new Float32Array((N + 1) * (K + 1) * 3), M = new Float32Array(P.length), uv = new Float32Array((N + 1) * (K + 1) * 2), ix = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= K; j++) { uv.set([i / N, j / K], (i * (K + 1) + j) * 2); if (i < N && j < K) { const a = i * (K + 1) + j, b = a + K + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); } }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(M, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ix);
  const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#fff4e2'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#ff7a59'; x.fillRect(0, 0, 22, 64); x.fillStyle = '#3f6fb5'; x.fillRect(38, 0, 9, 64); x.strokeStyle = '#0002'; x.lineWidth = 2; for (let i = 0; i < 64; i += 6) for (let j = 0; j < 64; j += 16) { x.beginPath(); x.moveTo(i, j); x.lineTo(i + 4, j + 8); x.lineTo(i, j + 16); x.stroke(); }
  const map = new THREE.CanvasTexture(c); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(26, 1); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map, roughness: .85 }), o = new THREE.Mesh(g, mat); o.castShadow = true; o.frustumCulled = false;
  const p = new THREE.Vector3(), t = new THREE.Vector3(), t0 = new THREE.Vector3(), n = new THREE.Vector3(), bi = new THREE.Vector3(), da = new THREE.Vector3(), db = new THREE.Vector3(), ak = new THREE.Color('#ffffff'), kz = new THREE.Color('#ff8a70'), Y = Array.from({ length: N + 1 }, () => new THREE.Vector3()); let tit = 0, z = 0;
  const cr = (a, b, c, d, u) => .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
  // A, B: çorapların bağ yerleri; yol: ip.js'in düğümleri (eşyaların kenarından dolanan yol)
  return { o, cal(v = 1) { tit = Math.max(tit, v); }, update(dt, A, B, ger, yol) {
    z += dt; tit *= Math.exp(-dt * 4.5); const M1 = yol.length - 1, r = .06 * (1 - .5 * ger); da.set(A.x - yol[0][0], A.y - yol[0][1], A.z - yol[0][2]); db.set(B.x - yol[M1][0], B.y - yol[M1][1], B.z - yol[M1][2]); mat.color.lerpColors(ak, kz, ger); map.repeat.x = 26 - ger * 9;
    for (let i = 0; i <= N; i++) { const u = i / N, x = u * M1, j = Math.min(M1 - 1, Math.floor(x)), f = x - j, q0 = yol[Math.max(0, j - 1)], q1 = yol[j], q2 = yol[j + 1], q3 = yol[Math.min(M1, j + 2)], ka = (1 - Math.min(1, u * 5)) ** 2, kb = (1 - Math.min(1, (1 - u) * 5)) ** 2; Y[i].set(cr(q0[0], q1[0], q2[0], q3[0], f), cr(q0[1], q1[1], q2[1], q3[1], f), cr(q0[2], q1[2], q2[2], q3[2], f)).addScaledVector(da, ka).addScaledVector(db, kb); }
    t0.subVectors(Y[1], Y[0]).normalize(); n.set(0, 1, 0); if (Math.abs(t0.y) > .95) n.set(1, 0, 0); n.cross(t0).normalize();
    for (let i = 0; i <= N; i++) { t.subVectors(Y[Math.min(N, i + 1)], Y[Math.max(0, i - 1)]); if (t.lengthSq() < 1e-10) t.copy(t0); t.normalize(); t0.copy(t); n.addScaledVector(t, -n.dot(t)); if (n.lengthSq() < 1e-6) n.set(t.z, 0, -t.x); n.normalize(); bi.crossVectors(n, t); const u = i / N, s = tit * Math.sin(u * Math.PI) * Math.sin(z * 58 + u * 9) * .22; p.copy(Y[i]).addScaledVector(n, s);
      for (let j = 0; j <= K; j++) { const q = j / K * Math.PI * 2, c = Math.cos(q), y = Math.sin(q), k = (i * (K + 1) + j) * 3, X = n.x * c + bi.x * y, Yy = n.y * c + bi.y * y, Zz = n.z * c + bi.z * y; P[k] = p.x + X * r; P[k + 1] = p.y + Yy * r; P[k + 2] = p.z + Zz * r; M[k] = X; M[k + 1] = Yy; M[k + 2] = Zz; } }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  }, dispose() { g.dispose(); mat.dispose(); map.dispose(); } };
}
