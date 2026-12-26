// Fırlatma nişanı: gidilecek yolu gösteren örgü şerit ve inilecek yerdeki dikişli hedef.
// Yol tahmin değildir: çorabın bir kopyası fizik.js'teki adim() ile uçurulur. Islaklık, rüzgâr, duvar, lastik sınırı ve basılı E kendiliğinden doğru çıkar.
import { S, adim, bosTus, tutYer } from './fizik.js';
const N = 80, ARA = 4;                     // yol noktası sayısı, iki nokta arası fizik adımı (en çok 2,6 sn uçuş)
const AKICI = 24, YANIP = 16, SONUK = 5;   // yolun hedefe oturma, belirme ve bırakınca sönme hızı (1/sn)
const kis = (v, a, b) => v < a ? a : v > b ? b : v;

// Çorabın kopyasını uçurur. yol: N noktalık dizi (indikten sonra son nokta tekrarlanır). Dönen: { son, n: yüzeyin yönü ya da null, tut: yakaladığı tutamak }
export function ucusYolu(b, o, g, D, yol) {
  const k = { ...b, p: [...b.p], v: [...b.v], n: [...b.n], tut: b.tut && { ...b.tut }, olay: [], ip: null, iyi: null, toplaY: null, hk: null, sapan: Math.max(b.sapan, .13) }, t = { ...bosTus(), yon: g.yon, tut: g.tut };
  let i = 0, bitti = false; for (let a = 0; i < N; a++) { if (a % ARA === 0) { const y = yol[i++]; y[0] = k.p[0]; y[1] = k.p[1]; y[2] = k.p[2]; } adim(k, o, t, D, S.ADIM); if (a > 2 && (k.yer || k.tut || k.dus)) { bitti = true; break; } }
  for (; i < N; i++) for (let e = 0; e < 3; e++) yol[i][e] = k.p[e];
  return { son: k.p, n: bitti && !k.dus && !k.tut?.g ? k.n : null, tut: k.tut?.g ? tutYer(k.tut.g, 0, 0, 0, k.tut.s) : null };
}

const ORTAK = `
  uniform vec3 renk; uniform float opak, faz;
  const vec3 KENAR = vec3(.035, .022, .03);
  float dog(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
  vec4 iplik(float d, float w) { float dis = 1. - smoothstep(-w, w, d - .17), ic = 1. - smoothstep(-w, w, d); return vec4(mix(KENAR, renk * (1. - .28 * smoothstep(-.22, 0., d)), ic), dis); }`;
const SERIT_V = `attribute vec3 ek; varying vec3 e; void main() { e = ek; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`;
// ek = (şerit boyunca yol, enine -1..1, saydamlık). İlmekler örgüdeki gibi V biçimli, ucu gidiş yönüne bakar
const SERIT_F = ORTAK + `varying vec3 e;
  void main() {
    vec2 q = e.xy; float w = clamp(.6 * length(vec2(length(dFdx(q)), length(dFdy(q)))), .01, .5), sik = smoothstep(.35, .9, fwidth(q.x)), u = mod(q.x - faz, 1.5) - .75, d = 9.;
    for (int i = -1; i < 2; i++) d = min(d, dog(vec2(u - float(i) * 1.5, abs(q.y)), vec2(.42, .12), vec2(-.4, .56)) - .23);
    d = mix(d, abs(q.y) - .62, sik); vec4 c = iplik(d, w); gl_FragColor = vec4(c.rgb, c.a * e.z * opak); if (gl_FragColor.a < .004) discard;
    #include <colorspace_fragment>
  }`;
const HEDEF_V = `varying vec2 q; void main() { q = position.xy * 5.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const HEDEF_F = ORTAK + `varying vec2 q;
  void main() {
    float r = length(q), w = clamp(.6 * length(vec2(length(dFdx(q)), length(dFdy(q)))), .01, .5), dil = 6.2831853 / 12., a = mod(atan(q.y, q.x) + faz, dil) - dil * .5;
    float d = dog(vec2(a * 3.9, r - 3.9), vec2(-.55, 0.), vec2(.55, 0.)) - .3; vec2 m = abs(q); d = min(d, dog(m, vec2(0.), vec2(.95)) - .3);
    vec4 c = iplik(d, w); float zemin = .2 * (1. - smoothstep(3.6, 3.9, r)); c = vec4(mix(renk, c.rgb, c.a), max(c.a, zemin)); gl_FragColor = vec4(c.rgb, c.a * opak); if (gl_FragColor.a < .004) discard;
    #include <colorspace_fragment>
  }`;

// Hedefin üstünde süzülen ok: yere yatık halka uzaktan incelse de inilecek yer belli olur
const OK_F = ORTAK + `varying vec2 q;
  void main() { float w = clamp(.6 * length(vec2(length(dFdx(q)), length(dFdy(q)))), .01, .5), d = min(dog(vec2(abs(q.x), q.y), vec2(0., -2.6), vec2(2.3, -.2)), dog(vec2(abs(q.x), q.y), vec2(0., .2), vec2(2.3, 2.6))) - .62; vec4 c = iplik(d * .45, w * .45); gl_FragColor = vec4(c.rgb, c.a * opak); if (gl_FragColor.a < .004) discard;
    #include <colorspace_fragment>
  }`;

export function nisanYap(THREE, sahne) {
  const P = new Float32Array(N * 6), E = new Float32Array(N * 6), ix = []; for (let i = 0; i < N - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('ek', new THREE.BufferAttribute(E, 3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(ix);
  const hg = new THREE.PlaneGeometry(2, 2), renk = { value: new THREE.Color() }, fazS = { value: 0 }, fazH = { value: 0 };
  // eşyanın arkasında kalan kısım silik çizilir (GreaterDepth), önündeki tam
  const yap = (geo, v, f, faz, sira, gizli = .2) => [[THREE.LessEqualDepth, 1], [THREE.GreaterDepth, gizli]].map(([depthFunc, kat]) => { const o = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: { renk, faz, opak: { value: 0 } }, transparent: true, depthWrite: false, depthFunc, side: THREE.DoubleSide })); o.userData.kat = kat; o.frustumCulled = false; o.renderOrder = sira; o.visible = false; sahne.add(o); return o; });
  const serit = yap(g, SERIT_V, SERIT_F, fazS, 6), hedef = yap(hg, HEDEF_V, HEDEF_F, fazH, 5, .5);
  const ok = yap(hg, HEDEF_V, OK_F, fazH, 7)[0]; ok.material.depthTest = false; const ham = Array.from({ length: N }, () => [0, 0, 0]), yol = ham.map(() => [0, 0, 0]); // yol: çoraba göre, yumuşatılmış
  const hp = new THREE.Vector3(), hq = new THREE.Quaternion(), bq = new THREE.Quaternion(), n = new THREE.Vector3(), h = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  const kuru = ['#fff6e0', '#ffe680', '#ffc526'].map(c => new THREE.Color(c)), islak = ['#e2f5ff', '#8fd6ff', '#37aefc'].map(c => new THREE.Color(c)), r2 = new THREE.Color();
  let gor = 0, boy = 0, yx = 1, yz = 0; const kok = [0, 0, 0]; // görünürlük, hedefin büyüklüğü, şeridin yan yönü
  const ton = (l, k, o) => k < .5 ? o.lerpColors(l[0], l[1], k * 2) : o.lerpColors(l[1], l[2], k * 2 - 1);
  return {
    // g: çorabın girdisi (yon, tut); kam: nişan alanın kamerası
    ciz(b, o, g, D, dt, kam) {
      const nis = b.sapan > 0 && !b.uz && !!g; gor += ((nis ? 1 : 0) - gor) * (1 - Math.exp(-dt * (nis ? YANIP : SONUK))); if (!nis && gor < .02) { gor = boy = 0; for (const m of serit) m.visible = false; for (const m of hedef) m.visible = false; ok.visible = false; return; }
      if (nis) {
        const u = ucusYolu(b, o, g, D, ham), yeni = !serit[0].visible, k = yeni ? 1 : 1 - Math.exp(-dt * AKICI);
        for (let e = 0; e < 3; e++) kok[e] = b.p[e]; for (let i = 0; i < N; i++) for (let e = 0; e < 3; e++) yol[i][e] += (ham[i][e] - kok[e] - yol[i][e]) * k;
        const l = Math.hypot(g.yon[0], g.yon[2]); if (l > .02) { yx = g.yon[2] / l; yz = -g.yon[0] / l; }
        ton(kuru, b.sapan, renk.value).lerp(ton(islak, b.sapan, r2), kis(b.w * 1.25, 0, 1));
        // hedef: aynı yüzeyde kayar, başka yüzeye geçerken küçülüp orada yeniden açılır
        const var_ = u.n || u.tut; if (var_) { if (u.tut) { h.set(...u.tut); n.copy(kam.position).sub(h).normalize(); h.addScaledVector(n, .3); } else { n.set(...u.n); h.set(...u.son).addScaledVector(n, .04); } bq.setFromUnitVectors(Z, n); }
        const gec = yeni || var_ && Math.abs(h.y - hp.y) > .6; if (var_ && (yeni || gec && boy < .08)) { hp.copy(h); hq.copy(bq); boy = 0; } else if (var_ && !gec) { hp.lerp(h, k); hq.slerp(bq, k); }
        boy += ((var_ && !(gec && !yeni && boy >= .08) ? 1 : 0) - boy) * (1 - Math.exp(-dt * (gec || !var_ ? 34 : 16)));
      }
      fazS.value = (fazS.value + dt * (1.6 + 3 * b.sapan)) % 1.5; fazH.value = (fazH.value + dt * .7) % 6.2831853;
      let L = 0, tepe = 0, ty = -1e9; for (let i = 1; i < N; i++) { L += Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1], yol[i][2] - yol[i - 1][2]); if (yol[i][1] > ty) { ty = yol[i][1]; tepe = L; } } // inişteki yarı silik: arkadan bakınca çıkışla karışmasın
      const c = kam.position; for (let i = 0, s = 0, f = 0, en0 = 0; i < N; i++) {
        const y = yol[i], a = yol[Math.max(0, i - 1)], d = i ? Math.hypot(y[0] - a[0], y[1] - a[1], y[2] - a[2]) : 0, X = kok[0] + y[0], Y = kok[1] + y[1] + .42 * (1 - kis((s + d) / (L || 1), 0, 1) ** 3) + .05, Z2 = kok[2] + y[2];
        const en = .115 * Math.max(1, Math.hypot(X - c.x, Y - c.y, Z2 - c.z) / 9); s += d; f += d / (i ? (en + en0) / 2 : en); en0 = en; const al = kis((s - .45) / .8, 0, 1) * kis((L - s) / .35, 0, 1) * (1 - .5 * kis((s - tepe) / 1.5, 0, 1));
        for (let t = 0; t < 2; t++) { const j = (i * 2 + t) * 3, w = t ? en : -en; P[j] = X + yx * w; P[j + 1] = Y; P[j + 2] = Z2 + yz * w; E[j] = f; E[j + 1] = t ? 1 : -1; E[j + 2] = al; }
      }
      g_yenile(); const olc = boy * .55 * Math.max(1, hp.distanceTo(c) / 9) * (1 + .05 * Math.sin(fazH.value * 8) * b.sapan);
      for (const m of serit) { m.visible = true; m.material.uniforms.opak.value = gor * m.userData.kat; } for (const m of hedef) { m.visible = boy > .02; m.position.copy(hp); m.quaternion.copy(hq); m.scale.setScalar(Math.max(.001, olc)); m.material.uniforms.opak.value = gor * m.userData.kat; }
      ok.visible = boy > .02; ok.position.copy(hp); ok.position.y += olc * (1.15 + .18 * Math.sin(fazH.value * 7)); ok.quaternion.copy(kam.quaternion); ok.scale.setScalar(Math.max(.001, olc * .55)); ok.material.uniforms.opak.value = gor;
    },
    get hedef() { return hp; }, get boy() { return boy; }, yol,
    dispose() { for (const m of [...serit, ...hedef, ok]) { m.removeFromParent(); m.material.dispose(); } g.dispose(); hg.dispose(); },
  };
  function g_yenile() { g.attributes.position.needsUpdate = g.attributes.ek.needsUpdate = true; }
}
