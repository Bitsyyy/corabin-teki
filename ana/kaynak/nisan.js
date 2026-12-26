// Fırlatma nişanı: gidilecek yolu gösteren örgü şerit ve inilecek yerdeki dikişli hedef.
// Yol tahmin değildir: çorabın bir kopyası fizik.js'teki adim() ile uçurulur. Islaklık, rüzgâr, duvar, lastik sınırı ve basılı E kendiliğinden doğru çıkar.
import { S, adim, bosTus, tutYer } from './fizik.js';
const N = 80, ARA = 4;                     // yol noktası sayısı, iki nokta arası fizik adımı (en çok 2,6 sn uçuş)
const AKICI = 40, YANIP = 16, SONUK = 5;   // yolun hedefe oturma, belirme ve bırakınca sönme hızı (1/sn)
const BEKLE = .06;                         // değme yeri uzağa atlayınca kabul etmeden önceki bekleme (sn)
const kis = (v, a, b) => v < a ? a : v > b ? b : v;

// Bakış açısı -> atış yönü (oyun.js girdi() çağırır). Fırlatma da çizim de bu yönü kullanır, o yüzden yumuşatma ikisini ayırmaz.
// Düz bakınca 1 radyan (57 derece): 45 dereceyle aynı uzaklığa, yarı yarıya daha yüksekten uçar. TITREME kadar küçük fare oynaması yönü değiştirmez.
const DIK = 1, EGIM = .95, TITREME = .0034, IZLE = 32;
export const pitten = pit => kis(DIK + (pit + .33) * EGIM, .12, 1.5), aciya = e => (e - DIK) / EGIM - .33; // ikincisi testler için: istenen atış açısının bakış açısı
export function nisanYonu(q, dt) {
  const e = pitten(q.pit), n = q.nis ||= { y: q.yaw, e, hy: q.yaw, he: e }, k = 1 - Math.exp(-dt * IZLE);
  let dy = q.yaw - n.hy, de = e - n.he; const u = Math.hypot(dy, de); if (u > 1) { n.y = n.hy = q.yaw; n.e = n.he = e; } else if (u > TITREME) { const f = 1 - TITREME / u; n.hy += dy * f; n.he += de * f; }
  n.y += (n.hy - n.y) * k; n.e += (n.he - n.e) * k; const c = Math.cos(n.e); return [Math.sin(n.y) * c, Math.sin(n.e), Math.cos(n.y) * c];
}

// Çorabın kopyasını uçurur. birak: sapan yerine tutunduğu yeri bırakır. yol: N noktalık dizi (indikten sonra son nokta tekrarlanır).
// Dönen: ilk değdiği yer { p, n, i: yoldaki sırası, ayak: o anki konum }, hiçbir şeye değmezse null; son: durduğu yer; indi: bir yere basarak ya da tutunarak durdu mu
export function ucusYolu(b, o, g, D, yol, birak = false) {
  const k = { ...b, p: [...b.p], v: [...b.v], n: [...b.n], tut: b.tut && { ...b.tut }, olay: [], ip: null, iyi: null, toplaY: null, hk: null, sapan: birak ? 0 : Math.max(b.sapan, .13) }, t = { ...bosTus(), yon: g.yon, tut: birak ? false : g.tut };
  if (birak) { const G = k.tut.g, v = b.hk?.kv || 0; k.tut = null; if (G.kay && v > 0) { const X = G.a.map((a, e) => G.b[e] - a), l = Math.hypot(...X); k.v[0] += X[0] / l * v; k.v[1] += Math.max(X[1] / l * v, -3); k.v[2] += X[2] / l * v; k.ucus = .7; } } // kayma ipinden bırakma: hareket.js ile aynı
  let i = 0, indi = false, ilk = null; const e0 = [0, 0, 0]; for (let a = 0; i < N; a++) {
    if (a % ARA === 0) { const y = yol[i++]; y[0] = k.p[0]; y[1] = k.p[1]; y[2] = k.p[2]; } for (let e = 0; e < 3; e++) e0[e] = k.v[e];
    adim(k, o, t, D, S.ADIM); if (a > 2 && (k.yer || k.tut || k.dus)) { indi = !k.dus; if (indi && !ilk) { if (k.tut?.g) { const q = tutYer(k.tut.g, 0, 0, 0, k.tut.s); ilk = { p: [q[0], q[1], q[2]], n: null, i: a / ARA, ayak: [...k.p] }; } else ilk = { p: [...k.p], n: [...k.n], i: a / ARA, ayak: [...k.p] }; } break; }
    if (!ilk && a > 2) { const x = k.v[0] - e0[0], y = k.v[1] - e0[1] + S.G * S.ADIM, z = k.v[2] - e0[2], l = Math.hypot(x, y, z); if (l > 1.2) { const n = [x / l, y / l, z / l], h = n[1] > .5 ? .3 : n[1] < -.5 ? .7 : .5; ilk = { p: [k.p[0] - n[0] * .28, k.p[1] + h - n[1] * .28, k.p[2] - n[2] * .28], n, i: a / ARA, ayak: [...k.p] }; } } // duvara, kenara ya da tavana çarptı
  }
  for (; i < N; i++) for (let e = 0; e < 3; e++) yol[i][e] = k.p[e];
  return { ilk, son: k.p, indi };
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

export function nisanYap(THREE, sahne, katman) { // katman: yalnız bu çorabın kamerası görür (ortak ekranda öbür yarıya taşmasın)
  const P = new Float32Array(N * 6), E = new Float32Array(N * 6), ix = []; for (let i = 0; i < N - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('ek', new THREE.BufferAttribute(E, 3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(ix);
  const hg = new THREE.PlaneGeometry(2, 2), renk = { value: new THREE.Color() }, fazS = { value: 0 }, fazH = { value: 0 };
  // eşyanın arkasında kalan kısım silik çizilir (GreaterDepth), önündeki tam
  const yap = (geo, v, f, faz, sira, gizli = .2) => [[THREE.LessEqualDepth, 1], [THREE.GreaterDepth, gizli]].map(([depthFunc, kat]) => { const o = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: { renk, faz, opak: { value: 0 } }, transparent: true, depthWrite: false, depthFunc, side: THREE.DoubleSide })); o.userData.kat = kat; o.frustumCulled = false; o.renderOrder = sira; o.visible = false; o.layers.set(katman); sahne.add(o); return o; });
  const serit = yap(g, SERIT_V, SERIT_F, fazS, 6), hedef = yap(hg, HEDEF_V, HEDEF_F, fazH, 5, .5);
  const ok = yap(hg, HEDEF_V, OK_F, fazH, 7)[0]; ok.material.depthTest = false; const ham = Array.from({ length: N }, () => [0, 0, 0]), dur = ham.map(() => [0, 0, 0]), yol = ham.map(() => [0, 0, 0]); // ham: bu karenin uçuşu, dur: kabul edilen, yol: çizilen; son ikisi çoraba göre
  const hp = new THREE.Vector3(), hq = new THREE.Quaternion(), bq = new THREE.Quaternion(), n = new THREE.Vector3(), h = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  const kuru = ['#fff6e0', '#ffe680', '#ffc526'].map(c => new THREE.Color(c)), islak = ['#e2f5ff', '#8fd6ff', '#37aefc'].map(c => new THREE.Color(c)), r1 = new THREE.Color(), r2 = new THREE.Color();
  let gor = 0, boy = 0, yx = 1, yz = 0, kip = 0, bek = 0, var_ = false, ci = N, cx = 0, cy = 0, cz = 0; const kok = [0, 0, 0], eski = [0, 0, 0]; // görünürlük, hedefin büyüklüğü, yan yön, 1 sapan 2 bırakma, bekleyen değişiklik, ilk değme yeri
  const ton = (l, k, o) => k < .5 ? o.lerpColors(l[0], l[1], k * 2) : o.lerpColors(l[1], l[2], k * 2 - 1);
  return {
    // g: çorabın girdisi (yon, tut), nişan gösterilmeyecekse null; kam: nişan alanın kamerası
    ciz(b, o, g, D, dt, kam) {
      const yk = !g || b.uz || b.kazandi || b.topla ? 0 : b.sapan > 0 ? 1 : b.tut?.g ? 2 : 0; gor += ((yk ? 1 : 0) - gor) * (1 - Math.exp(-dt * (yk ? YANIP : SONUK))); if (!yk && gor < .02) { gor = boy = kip = 0; for (const m of [...serit, ...hedef, ok]) m.visible = false; return; } kam.layers.enable(katman);
      if (yk) {
        const u = ucusYolu(b, o, g, D, ham, yk === 2), yeni = !kip, k = yeni ? 1 : 1 - Math.exp(-dt * AKICI), I = u.ilk; kip = yk;
        // değme yeri birden uzağa atlarsa kısa süre bekler: eşya kenarında titreyen nişan iki yer arasında gidip gelmez
        const at = !!I !== var_ || I && Math.hypot(I.p[0] - eski[0], I.p[1] - eski[1], I.p[2] - eski[2]) > 1.2; bek = at ? bek + dt : 0;
        if (yeni || !at || bek > BEKLE) {
          bek = 0; var_ = !!I; for (let i = 0; i < N; i++) for (let e = 0; e < 3; e++) dur[i][e] = ham[i][e] - b.p[e];
          if (I) { for (let e = 0; e < 3; e++) eski[e] = I.p[e]; h.set(...I.p); if (I.n) { n.set(...I.n); h.addScaledVector(n, .04); } else { n.copy(kam.position).sub(h).normalize(); h.addScaledVector(n, .3); } bq.setFromUnitVectors(Z, n); }
          const yc = I ? I.i : N, kc = yeni || Math.abs(yc - ci) > 12 ? 1 : k; ci += (yc - ci) * kc; if (I) { cx += (I.p[0] - I.ayak[0] - cx) * kc; cy += (I.p[1] - I.ayak[1] - cy) * kc; cz += (I.p[2] - I.ayak[2] - cz) * kc; }
        }
        for (let e = 0; e < 3; e++) kok[e] = b.p[e]; for (let i = 0; i < N; i++) for (let e = 0; e < 3; e++) yol[i][e] += (dur[i][e] - yol[i][e]) * k;
        if (yk === 1) { const l = Math.hypot(g.yon[0], g.yon[2]) || 1; yx = g.yon[2] / l; yz = -g.yon[0] / l; } else { n.set(1, 0, 0).applyQuaternion(kam.quaternion); const l = Math.hypot(n.x, n.z) || 1; yx = -n.x / l; yz = -n.z / l; }
        const guc = yk === 1 ? b.sapan : .2; r1.copy(ton(kuru, guc, r2)).lerp(ton(islak, guc, r2), kis(b.w * 1.25, 0, 1)); renk.value.lerp(r1, yeni ? 1 : k);
        // hedef: yakına kayar, uzağa geçerken küçülüp orada yeniden açılır
        const gec = hp.distanceTo(h) > 1.5; if (var_ && (yeni || gec && boy < .08)) { hp.copy(h); hq.copy(bq); boy = 0; } else if (var_ && !gec) { hp.lerp(h, k); hq.slerp(bq, k); }
        boy += ((var_ && !(gec && !yeni && boy >= .08) ? 1 : 0) - boy) * (1 - Math.exp(-dt * (gec || !var_ ? 34 : 16)));
      }
      const guc = kip === 1 ? b.sapan : 0; fazS.value = (fazS.value + dt * (1.6 + 3 * guc)) % 1.5; fazH.value = (fazH.value + dt * .7) % 6.2831853;
      // L: bütün yol, C: ilk değdiği yere kadar; C'den sonrası (duvardan kayıp düşüş) silik
      let L = 0, C = 0, tepe = 0, ty = -1e9; for (let i = 1; i < N; i++) { const l = Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1], yol[i][2] - yol[i - 1][2]); L += l; C += l * kis(ci - i + 1, 0, 1); if (yol[i][1] > ty) { ty = yol[i][1]; tepe = L; } }
      const solgun = kip === 2 ? .95 * kis((C - .9) / .9, 0, 1) : 1; // bırakınca hemen dibindeki eşyaya konacaksa göstermeye değmez
      const c = kam.position; for (let i = 0, s = 0, f = 0, en0 = 0; i < N; i++) {
        const y = yol[i], a = yol[Math.max(0, i - 1)], d = i ? Math.hypot(y[0] - a[0], y[1] - a[1], y[2] - a[2]) : 0; s += d; const m = 1 - kis(Math.abs(s - C) / .9, 0, 1), g2 = var_ ? m * m * (3 - 2 * m) : 0, X = kok[0] + y[0] + cx * g2, Y = kok[1] + y[1] + .05 + .42 * (1 - g2) + cy * g2, Z2 = kok[2] + y[2] + cz * g2;
        const en = .115 * Math.max(1, Math.hypot(X - c.x, Y - c.y, Z2 - c.z) / 9); f += d / (i ? (en + en0) / 2 : en); en0 = en; const al = kis((s - .45) / .8, 0, 1) * kis((L - s) / .35, 0, 1) * (1 - (kip === 2 ? 0 : .5) * kis((s - tepe) / 1.5, 0, 1)) * (1 - .6 * kis((s - C) / .3, 0, 1));
        for (let t = 0; t < 2; t++) { const j = (i * 2 + t) * 3, w = t ? en : -en; P[j] = X + yx * w; P[j + 1] = Y; P[j + 2] = Z2 + yz * w; E[j] = f; E[j + 1] = t ? 1 : -1; E[j + 2] = al; }
      }
      g_yenile(); const olc = boy * .55 * Math.max(1, hp.distanceTo(c) / 9) * (1 + .05 * Math.sin(fazH.value * 8) * guc);
      for (const m of serit) { m.visible = true; m.material.uniforms.opak.value = gor * solgun * m.userData.kat; } for (const m of hedef) { m.visible = boy > .02; m.position.copy(hp); m.quaternion.copy(hq); m.scale.setScalar(Math.max(.001, olc)); m.material.uniforms.opak.value = gor * solgun * m.userData.kat; }
      ok.visible = boy > .02; ok.position.copy(hp); ok.position.y += olc * (1.15 + .18 * Math.sin(fazH.value * 7)); ok.quaternion.copy(kam.quaternion); ok.scale.setScalar(Math.max(.001, olc * .55)); ok.material.uniforms.opak.value = gor * solgun;
    },
    get hedef() { return hp; }, get boy() { return boy; }, yol,
    dispose() { for (const m of [...serit, ...hedef, ok]) { m.removeFromParent(); m.material.dispose(); } g.dispose(); hg.dispose(); },
  };
  function g_yenile() { g.attributes.position.needsUpdate = g.attributes.ek.needsUpdate = true; }
}
