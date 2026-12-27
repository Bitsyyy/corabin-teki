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
