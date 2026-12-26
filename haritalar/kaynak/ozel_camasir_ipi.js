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
  return (dt, t) => {
    const x = 39.5 + 1.9 * Math.sin(t * .55); koy('arabali', p.set(x, yL2(x), -36), q.identity());
    const s = .5 - .5 * Math.cos(t * .5); e.set(.05 * Math.sin(t * 1.1), .25 * Math.sin(t * .4), .05 * Math.sin(t * .9)); koy('sepet', p.set(-5.6, 30.4 + 4.4 * s, -36), q.setFromEuler(e));
    e.set(0, 0, .12 * Math.sin(t * 1.3) + .1 * Math.sin(t * .37)); koy('kuyruk', p.fromArray(veri.movers.find(m => m.id === 'kuyruk').p), q.setFromEuler(e));
    const g1 = nobet(t, 0), g2 = nobet(t, 2.2); zi.bora.force[2] = 7.5 * g1; zi.bora2.force[2] = -7.5 * g2; zi.esinti.force[2] = 3 * nobet(t, 4);
    uGuc.value = 1 + 1.6 * Math.max(g1, g2);
    for (let i = 0; i < 6; i++) { const f = (t * .8 + i / 6) % 1; m4.makeScale(1, 1 + f, 1); m4.setPosition(D[0], D[1] - (D[1] - D[3]) * f * f, D[2]); damla.setMatrixAt(i, m4); } damla.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < say; i++) { const r = rs[i], h = i % 2, z = ((r[0] * 40 + t * (2 + r[1] * 3 + 5 * (h ? g1 : g2))) % 40) - 20; m4.makeScale(1, 1, 1 + 2.5 * (h ? g1 : g2)); m4.setPosition((h ? 11 : 0) + r[1] * 24, 28 + r[2] * 9 + Math.sin(t + i) * .5, -36 + z * (h ? 1 : -1)); tuy.setMatrixAt(i, m4); } tuy.instanceMatrix.needsUpdate = true;
  };
}
