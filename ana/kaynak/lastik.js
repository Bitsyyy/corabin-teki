// İki çorabı bağlayan örgü lastik: gevşekken sarkar, gerilince incelir ve kızarır, bırakınca titrer.
export function lastikYap(THREE) {
  const N = 40, K = 10, g = new THREE.BufferGeometry(), P = new Float32Array((N + 1) * (K + 1) * 3), M = new Float32Array(P.length), uv = new Float32Array((N + 1) * (K + 1) * 2), ix = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= K; j++) { uv.set([i / N, j / K], (i * (K + 1) + j) * 2); if (i < N && j < K) { const a = i * (K + 1) + j, b = a + K + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); } }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(M, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ix);
  const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#fff4e2'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#ff7a59'; x.fillRect(0, 0, 22, 64); x.fillStyle = '#3f6fb5'; x.fillRect(38, 0, 9, 64); x.strokeStyle = '#0002'; x.lineWidth = 2; for (let i = 0; i < 64; i += 6) for (let j = 0; j < 64; j += 16) { x.beginPath(); x.moveTo(i, j); x.lineTo(i + 4, j + 8); x.lineTo(i, j + 16); x.stroke(); }
  const map = new THREE.CanvasTexture(c); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(26, 1); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map, roughness: .85 }), o = new THREE.Mesh(g, mat); o.castShadow = true; o.frustumCulled = false;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), t = new THREE.Vector3(), n = new THREE.Vector3(), bi = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(), ak = new THREE.Color('#ffffff'), kz = new THREE.Color('#ff8a70'); let tit = 0, z = 0;
  return { o, cal(v = 1) { tit = Math.max(tit, v); }, update(dt, A, B, ger, zemin) {
    z += dt; tit *= Math.exp(-dt * 4.5); a.copy(A); b.copy(B); const d = a.distanceTo(b), sark = Math.max(0, 3.4 - d) * .42, r = .06 * (1 - .5 * ger); t.subVectors(b, a).normalize(); up.set(0, 1, 0); if (Math.abs(t.y) > .97) up.set(1, 0, 0); n.crossVectors(t, up).normalize(); bi.crossVectors(n, t); mat.color.lerpColors(ak, kz, ger); map.repeat.x = 26 - ger * 9;
    for (let i = 0; i <= N; i++) { const u = i / N, w = Math.sin(u * Math.PI), s = tit * w * Math.sin(z * 58 + u * 9) * .22; p.lerpVectors(a, b, u); p.y -= sark * 4 * u * (1 - u); p.addScaledVector(n, s); if (p.y < zemin(p) + r) p.y = zemin(p) + r;
      for (let j = 0; j <= K; j++) { const q = j / K * Math.PI * 2, c = Math.cos(q), y = Math.sin(q), k = (i * (K + 1) + j) * 3, X = n.x * c + bi.x * y, Y = n.y * c + bi.y * y, Zz = n.z * c + bi.z * y; P[k] = p.x + X * r; P[k + 1] = p.y + Y * r; P[k + 2] = p.z + Zz * r; M[k] = X; M[k + 1] = Y; M[k + 2] = Zz; } }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  }, dispose() { g.dispose(); mat.dispose(); map.dispose(); } };
}
