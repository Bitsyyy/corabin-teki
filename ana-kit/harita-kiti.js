// Çorabın Teki - harita yapım takımı: gövdeler, dokular, toplu çizim, gölgeleme (AO), çarpışma verisi.
export function makeKit(THREE) {
  const V3 = THREE.Vector3, M4 = THREE.Matrix4, Q = THREE.Quaternion;
  // ---------- rastgelelik ve gürültü (her bilgisayarda aynı) ----------
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const rr = (a, b) => a + (b - a) * rnd();
  const hash = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 ^ 0x5bd1e995); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const noise = (x, y, z = 0) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const s = t => t * t * (3 - 2 * t), u = s(x - xi), v = s(y - yi), w = s(z - zi), L = (a, b, t) => a + (b - a) * t;
    const h = (i, j, k) => hash(xi + i, yi + j, zi + k);
    return L(L(L(h(0, 0, 0), h(1, 0, 0), u), L(h(0, 1, 0), h(1, 1, 0), u), v), L(L(h(0, 0, 1), h(1, 0, 1), u), L(h(0, 1, 1), h(1, 1, 1), u), v), w);
  };
  // ---------- tuval dokuları ----------
  const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };
  const tex = (w, h, draw, { srgb = true, repeat = true } = {}) => {
    const t = new THREE.CanvasTexture(canvas(w, h, draw));
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8; return t;
  };
  // ---------- gövdeler ----------
  function grid(nu, nv, f) { // f(i,j) -> [x,y,z,nx,ny,nz,u,v]
    const p = [], n = [], uv = [], ix = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = f(i, j); p.push(a[0], a[1], a[2]); n.push(a[3], a[4], a[5]); uv.push(a[6], a[7]); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; ix.push(a, b, d, a, d, c); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g;
  }
  function join(list) {
    let nv = 0, ni = 0; for (const g of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), C = list[0].attributes.color ? new Float32Array(nv * 3) : null, I = new Uint32Array(ni); let v = 0, k = 0;
    for (const g of list) {
      const c = g.attributes.position.count; P.set(g.attributes.position.array, v * 3); N.set(g.attributes.normal.array, v * 3); if (g.attributes.uv) U.set(g.attributes.uv.array, v * 2); if (C) C.set(g.attributes.color.array, v * 3);
      if (g.index) for (let i = 0; i < g.index.count; i++) I[k++] = g.index.array[i] + v; else for (let i = 0; i < c; i++) I[k++] = i + v; v += c;
    }
    const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.BufferAttribute(N, 3)); o.setAttribute('uv', new THREE.BufferAttribute(U, 2)); if (C) o.setAttribute('color', new THREE.BufferAttribute(C, 3)); o.setIndex(new THREE.BufferAttribute(I, 1)); return o;
  }
  // köşeleri yuvarlak kutu; büyük yüzleri de bölünür ki gölgeleme güzel otursun
  function rbox(w, h, d, r = 0.1, seg = 0, cell = 2) {
    if (Math.min(w, h, d) <= .13 && !seg) return boxUV(new THREE.BoxGeometry(w, h, d), 1);
    if (!seg) seg = Math.min(w, h, d) > .28 && Math.max(w, h, d) > 1.4 && r > .1 ? 2 : 1; seg = Math.min(seg, 3); cell = Math.max(cell, 1.2);
    const H = [w / 2, h / 2, d / 2]; r = Math.min(r, H[0] * .98, H[1] * .98, H[2] * .98);
    const line = a => { const L = H[a] - r, o = []; for (let i = 0; i < seg; i++) o.push([-L, Math.tan((i / seg - 1) * Math.PI / 4)]); const n = Math.max(1, Math.ceil(2 * L / cell)); for (let i = 0; i <= n; i++) o.push([-L + 2 * L * i / n, 0]); for (let i = 1; i <= seg; i++) o.push([L, Math.tan(i / seg * Math.PI / 4)]); return o; };
    const faces = [];
    for (let a = 0; a < 3; a++) for (const s of [1, -1]) {
      const b = (a + 1) % 3, c = (a + 2) % 3, U = line(b), W = line(c); if (s < 0) U.reverse();
      faces.push(grid(U.length - 1, W.length - 1, (i, j) => { const u = U[i], v = W[j], l = Math.hypot(u[1], v[1], 1), n = [0, 0, 0], p = [0, 0, 0]; n[a] = s / l; n[b] = u[1] / l; n[c] = v[1] / l; p[a] = s * (H[a] - r) + n[a] * r; p[b] = u[0] + n[b] * r; p[c] = v[0] + n[c] * r; return [...p, ...n, 0, 0]; }));
    }
    return boxUV(join(faces), 1);
  }
  function boxUV(g, s = 1) { // baskın yöne göre doku yerleşimi
    const p = g.attributes.position, n = g.attributes.normal, u = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i)); let a, b; if (y >= x && y >= z) { a = p.getX(i); b = p.getZ(i); } else if (x >= z) { a = p.getZ(i); b = p.getY(i); } else { a = p.getX(i); b = p.getY(i); } u[i * 2] = a * s; u[i * 2 + 1] = b * s; }
    g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); return g;
  }
  const lathe = (pts, seg = 32) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg);
  // kenarı pahlı silindir, tabanı y=0
  const rcyl = (r, h, b = .06, seg = 0, r2 = r) => r < .21 ? new THREE.CylinderGeometry(r2, r, h, 9, 1).translate(0, h / 2, 0) : lathe([[0, 0], [r - b, 0], [r - b * .3, b * .3], [r, b], [r2, h - b], [r2 - b * .3, h - b * .3], [r2 - b, h], [0, h]], seg || Math.round(8 + Math.min(20, r * 14)));
  const cyl = (r, h, seg = 14) => new THREE.CylinderGeometry(r, r, h, seg, 1);
  const tube = (pts, r, { seg = 0, rs = 8, closed = false } = {}) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new V3(...p)), closed, 'centripetal'), seg || pts.length * 6, r, rs, closed);
  const torus = (R, r, a = 8, b = 32, arc = Math.PI * 2) => new THREE.TorusGeometry(R, r, a, b, arc);
  const sphere = (r, a = 24, b = 16) => new THREE.SphereGeometry(r, a, b);
  const extrude = (shape, depth, bevel = .05, cs = 24) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: cs });
  const rrect = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
  // buruşuk kumaş yığını (kumaş benzetiminden), tabanı -.25*ry
  const heap = (rx, ry, rz, sd = 1) => { const g = agAl('yigin' + (sd % 3 + 1) + (Math.max(rx, rz) > 1.4 ? '' : 'k'), 1, 1, 1, 3); g.rotateY(sd * 1.9); g.scale(rx, ry * 1.2, rz); g.translate(0, -ry * .25, 0); g.computeVertexNormals(); return g; };
  // y=0'dan aşağı sarkan dalgalı kumaş (x-y düzlemi)
  function drape(w, h, { amp = .25, waves = 3, ph = 0, z0 = 0, bow = 0, nx = 18, ny = 14, pinch = 0 } = {}) {
    const g = new THREE.PlaneGeometry(w, h, nx, ny), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + .5, v = .5 - p.getY(i) / h; const k = .15 + .85 * Math.pow(Math.max(0, v), .7); const z = amp * k * Math.sin((u * waves + ph) * Math.PI * 2 + Math.sin(v * 3 + ph * 7) * .6) + bow * Math.sin(v * Math.PI) + z0 + (noise(u * 5 + ph * 20, v * 4) - .5) * .18 * k; const x = (u - .5) * w * (1 - pinch * Math.sin(v * Math.PI)); p.setXYZ(i, x, -v * h - .12 * Math.sin(u * Math.PI) * (1 - v), z); }
    g.computeVertexNormals(); return g;
  }
  // ---------- hazır ağlar (kumas.bin: Blender kumaş benzetimi) ----------
  const ag = {};
  function agYukle(buf) { const n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), b0 = 4 + n; for (const m of h) { let o = b0 + m.o; const P = new Uint16Array(buf.slice(o, o += m.n * 6)), U = new Uint16Array(buf.slice(o, o += m.n * 4)), I = new Uint16Array(buf.slice(o, o + m.t * 6)), p = new Float32Array(m.n * 3), u = new Float32Array(m.n * 2); for (let i = 0; i < m.n; i++) { for (let k = 0; k < 3; k++) p[i * 3 + k] = m.lo[k] + (m.hi[k] - m.lo[k]) * P[i * 3 + k] / 65535; for (let k = 0; k < 2; k++) u[i * 2 + k] = m.ulo[k] + (m.uhi[k] - m.ulo[k]) * U[i * 2 + k] / 65535; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setIndex([...I]); ag[m.ad] = g; } }
  const agAl = (ad, sx = 1, sy = sx, sz = sx, uv = 0) => { const g = ag[ad].clone().scale(sx, sy, sz); g.computeVertexNormals(); if (uv) { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * uv, u.getY(i) * uv); } return g; };
  // ---------- işlenmiş ışık (Cycles, köşe başına) ----------
  let isik = null, isikY = 0; const isikYukle = b => { isik = new Uint8Array(b); };
  // ---------- sade üçgen listeleri (hafif.bin, sade.mjs üretir): köşe sırası aynı, yalnız dizin değişir ----------
  let sade = null, sadeY = 0; const sadeYukle = (buf, sev) => {
    const n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), b = new Uint8Array(buf, 4 + n); let o = 0;
    const oku = (k, al) => { const a = al ? new Uint32Array(k) : null; let p = 0; for (let i = 0; i < k; i++) { let z = 0, c = 1, x; do { x = b[o++]; z += (x & 127) * c; c *= 128; } while (x > 127); if (al) { p += z & 1 ? -(z + 1) / 2 : z / 2; a[i] = p; } } return a; };
    sade = h.map(([t, a, c]) => { const A = oku(a, sev === 0), B = oku(c, sev === 1); return { t, i: A || B }; });
  };
  // ---------- sahne kurucu ----------
  const data = { colliders: [], grabs: [], zones: [], movers: [], pickups: [] };
  const root = new THREE.Group(), tris = { n: 0 };
  let stack = [new M4()], batch = new Map(), mv = null; const mainBatch = batch, movers = [];
  const cur = () => stack[stack.length - 1];
  const trs = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new M4().compose(new V3(x, y, z), new Q().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), Array.isArray(s) ? new V3(...s) : new V3(s, s, s));
  const at = (pos, rot, fn) => { stack.push(cur().clone().multiply(trs(...pos, ...(rot || [0, 0, 0])))); fn(); stack.pop(); };
  const col = new THREE.Color();
  function add(g, mat, color = 0xffffff, pos = [0, 0, 0], rot = [0, 0, 0], s = 1, o = {}) {
    if (o.uv) boxUV(g, o.uv);
    const m = cur().clone().multiply(trs(...pos, ...rot, s)); g = g.clone(); g.applyMatrix4(m);
    if (m.determinant() < 0 && g.index) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } }
    const n = g.attributes.position.count, c = new Float32Array(n * 3); col.set(color);
    for (let i = 0; i < n; i++) { let k = 1; if (o.shade) k = o.shade(i, g); c[i * 3] = col.r * k; c[i * 3 + 1] = col.g * k; c[i * 3 + 2] = col.b * k; }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.userData.noAO = !!o.noAO; globalThis.__ekle?.push({ g, mv, mat, y: new Error().stack });
    if (!batch.has(mat)) batch.set(mat, []); batch.get(mat).push(g); return g;
  }
  let nid = 0;
  const pushC = c => { data.colliders.push(c); if (mv) { mv.colliderIds.push(c.id); mv.C.push({ c, m: c._m }); } delete c._m; return c; };
  function decomp(m, c) { const p = new V3(), q = new Q(), s = new V3(); m.decompose(p, q, s); c.c = [p.x, p.y, p.z]; c.q = [q.x, q.y, q.z, q.w]; }
  function box(pos, size, o = {}) { // size: tam boyutlar
    const m = cur().clone().multiply(trs(...pos, ...(o.rot || [0, 0, 0]))), c = { id: (o.id || 'k') + '_' + (nid++), type: 'box', c: 0, h: size.map(v => v / 2), q: 0, mat: o.mat || 'wood', bounce: o.bounce || 0, slip: o.slip || 0 };
    if (o.oneWay) c.oneWay = true; if (o.noCam) c.noCam = true; decomp(m, c); c._m = m; return pushC(c);
  }
  function ccyl(pos, r, h, o = {}) { // pos: orta nokta, eksen yerel Y
    const m = cur().clone().multiply(trs(...pos, ...(o.rot || [0, 0, 0]))), c = { id: (o.id || 's') + '_' + (nid++), type: 'cyl', c: 0, r, hh: h / 2, q: 0, mat: o.mat || 'metal', bounce: o.bounce || 0, slip: o.slip || 0 };
    if (o.oneWay) c.oneWay = true; decomp(m, c); c._m = m; return pushC(c);
  }
  // kapsül: a'dan b'ye yarıçaplı çubuk; kure: tek nokta; boru: nokta dizisi; halka: yatay çember
  function kapsul(a, b, r, o = {}) {
    const A = new V3(...a), B = new V3(...b), d = B.clone().sub(A), l = d.length(), m = cur().clone().multiply(new M4().compose(A.add(B).multiplyScalar(.5), new Q().setFromUnitVectors(new V3(0, 1, 0), l > 1e-6 ? d.normalize() : new V3(0, 1, 0)), new V3(1, 1, 1))), c = { id: (o.id || 'c') + '_' + (nid++), type: 'capsule', c: 0, r, hh: Math.max(.01, l / 2), q: 0, mat: o.mat || 'metal', bounce: o.bounce || 0, slip: o.slip || 0 };
    if (o.noCam !== false) c.noCam = true; decomp(m, c); c._m = m; return pushC(c);
  }
  const kure = (p, r, o) => kapsul(p, p, r, o), boru = (pts, r, o) => { for (let i = 1; i < pts.length; i++) kapsul(pts[i - 1], pts[i], r, o); };
  const halka = (p, R, r, n = 10, o) => boru(Array.from({ length: n + 1 }, (_, i) => [p[0] + Math.cos(i / n * Math.PI * 2) * R, p[1], p[2] + Math.sin(i / n * Math.PI * 2) * R]), r, o);
  // eklenmiş kumaş yığınının üst yüzeyini izleyen yumuşak çarpışma (g: add'in döndürdüğü, dünya konumunda)
  function yumusak(g, taban, o = {}) {
    taban = new V3(0, taban, 0).applyMatrix4(cur()).y;
    g.computeBoundingBox(); const { min, max } = g.boundingBox, P = g.attributes.position, st = o.adim || .95, r = o.r || .55, nx = Math.max(1, Math.round((max.x - min.x) / st)), nz = Math.max(1, Math.round((max.z - min.z) / st)), T = new Map();
    for (let i = 0; i < P.count; i++) { const a = Math.min(nx - 1, Math.floor((P.getX(i) - min.x) / (max.x - min.x) * nx)), b = Math.min(nz - 1, Math.floor((P.getZ(i) - min.z) / (max.z - min.z) * nz)), k = a * 99 + b; if (!T.has(k)) T.set(k, []); T.get(k).push(P.getY(i)); }
    stack.push(new M4()); for (const [k, l] of T) { if (l.length < 3) continue; l.sort((a, b) => a - b); const y = l[Math.floor(l.length * .8)]; if (y - taban < .22) continue; const q = Math.min(r, y - taban), t = y - q, ic = (a, b, v) => b - a < q * 2 ? (a + b) / 2 : Math.min(b - q, Math.max(a + q, v)), x = ic(min.x, max.x, min.x + (Math.floor(k / 99) + .5) / nx * (max.x - min.x)), z = ic(min.z, max.z, min.z + (k % 99 + .5) / nz * (max.z - min.z)); kapsul([x, Math.min(t, taban + q * .5), z], [x, t, z], q, { mat: 'cloth', bounce: .15, id: 'yigin', ...o }); } stack.pop();
  }
  function grab(p, n, kind, r = .2, o = {}) {
    const m = cur(), P = new V3(...p).applyMatrix4(m), N = new V3(...n).transformDirection(m), g = { id: (o.id || kind) + '_' + (nid++), p: P.toArray(), r, n: N.toArray(), kind };
    let A, B; if (o.a) { A = new V3(...o.a).applyMatrix4(m); B = new V3(...o.b).applyMatrix4(m); g.a = A.toArray(); g.b = B.toArray(); }
    data.grabs.push(g); if (mv) { g.mover = mv.id; mv.grabIds.push(g.id); mv.G.push({ g, P, N, A, B }); } return g;
  }
  function zone(type, pos, size, o = {}) {
    const p = new V3(...pos).applyMatrix4(cur()), z = { id: (o.id || type) + '_' + (nid++), type, c: p.toArray(), h: size.map(v => v / 2) };
    if (o.rate) z.rate = o.rate; if (o.force) z.force = o.force; if (o.note) z.note = o.note; if (o.gevsek) z.gevsek = o.gevsek; data.zones.push(z);
    if (mv) { mv.zoneIds.push(z.id); mv.Z.push({ z, p }); z.mover = mv.id; } return z;
  }
  // hareketli parça: pivot dünya matrisi, motion(t, grup) yalnız t'ye bağlı
  function mover(id, pos, rot, build, motion, solid = true) {
    const outer = [stack, batch, mv], g = new THREE.Group(), base = cur().clone().multiply(trs(...pos, ...(rot || [0, 0, 0])));
    stack = [new M4()]; batch = new Map(); mv = { id, colliderIds: [], grabIds: [], zoneIds: [], C: [], G: [], Z: [], g, base, motion }; build(g);
    g.name = id; flush(batch, g, base, id === 'robot'); g.matrixAutoUpdate = false; root.add(g); movers.push(mv); if (solid) data.movers.push({ id, colliderIds: mv.colliderIds, grabIds: mv.grabIds, zoneIds: mv.zoneIds });
    [stack, batch, mv] = outer;
  }
  const _l = new THREE.Object3D(), _m = new M4(), _p = new V3(), _q = new Q(), _s = new V3();
  function step(t) {
    for (const v of movers) {
      _l.position.set(0, 0, 0); _l.rotation.set(0, 0, 0); _l.scale.set(1, 1, 1); v.motion(t, _l); _l.updateMatrix(); v.g.matrix.multiplyMatrices(v.base, _l.matrix); v.g.matrixWorldNeedsUpdate = true; const M = v.g.matrix;
      for (const { c, m } of v.C) { _m.multiplyMatrices(M, m).decompose(_p, _q, _s); c.c[0] = _p.x; c.c[1] = _p.y; c.c[2] = _p.z; c.q[0] = _q.x; c.q[1] = _q.y; c.q[2] = _q.z; c.q[3] = _q.w; }
      for (const e of v.G) { _p.copy(e.P).applyMatrix4(M).toArray(e.g.p); _p.copy(e.N).transformDirection(M).toArray(e.g.n); if (e.A) { _p.copy(e.A).applyMatrix4(M).toArray(e.g.a); _p.copy(e.B).applyMatrix4(M).toArray(e.g.b); } }
      for (const e of v.Z) _p.copy(e.p).applyMatrix4(M).toArray(e.z.c);
    }
  }
  // gölge yalnız güneşin gerçekten değdiği parçalarda çizilir (gunesTest haritadan gelir)
  let gunesTest = null; const _c = new V3();
  function flush(b, parent, base, hep) {
    for (const [mat, list] of b) {
      const kume = [[], []], keser = !mat.transparent && !mat.userData.noCast;
      for (const g of list) { g.computeBoundingSphere(); const s = g.boundingSphere; _c.copy(s.center); if (base) _c.applyMatrix4(base); kume[keser && (hep || !gunesTest || gunesTest(_c, s.radius + (base ? 1.2 : 0))) ? 1 : 0].push(g); }
      kume.forEach((l, i) => { if (!l.length) return; const g = join(l); g.computeBoundingSphere(); globalThis.__disa?.push({ g, mat, base }); const nv = g.attributes.position.count; if (isik) { const L = new Uint8Array(nv * 4); for (let k = 0; k < nv; k++) { const o = (isikY + k) * 3; L[k * 4] = isik[o]; L[k * 4 + 1] = isik[o + 1]; L[k * 4 + 2] = isik[o + 2]; } isikY += nv; g.setAttribute('isik', new THREE.BufferAttribute(L, 4, true)); } const sd = sade?.[sadeY++]; if (sd) { if (sd.t * 3 === g.index.count) g.setIndex(new THREE.BufferAttribute(sd.i, 1)); else (sade._u ||= console.warn('sade ağ uyuşmuyor', sadeY - 1) || 1); } const m = new THREE.Mesh(g, mat); m.castShadow = i === 1; m.receiveShadow = !mat.isMeshBasicMaterial; if (mat.transparent) m.renderOrder = 2; tris.n += g.index.count / 3; tris.golge = (tris.golge || 0) + (i ? g.index.count / 3 : 0); parent.add(m); });
    }
  }
  // ---------- ortam gölgelemesi: her köşeden kısa ışınlar ----------
  function bakeAO(strength = .75, R = 5, K = 22) {
    const cs = data.colliders.filter(c => !c.mover && !data.movers.some(m => m.colliderIds.includes(c.id))).map(c => { const q = new Q(...c.q).invert(), h = c.type === 'box' ? c.h : [c.r * .9, c.hh, c.r * .9]; return { p: new V3(...c.c), m: new THREE.Matrix3().setFromMatrix4(new M4().makeRotationFromQuaternion(q)).elements.slice(), h, rad: Math.hypot(...h) }; });
    const cell = 3, map = new Map(), key = (x, y, z) => x + ',' + y + ',' + z;
    const near = (x, y, z) => { const a = Math.floor(x / cell), b = Math.floor(y / cell), c = Math.floor(z / cell), k = key(a, b, c); let l = map.get(k); if (!l) { const C = [(a + .5) * cell, (b + .5) * cell, (c + .5) * cell]; l = cs.filter(o => { const dx = C[0] - o.p.x, dy = C[1] - o.p.y, dz = C[2] - o.p.z, m = o.m; let s = 0; for (let i = 0; i < 3; i++) { const v = Math.max(0, Math.abs(m[i] * dx + m[i + 3] * dy + m[i + 6] * dz) - o.h[i]); s += v * v; } return Math.sqrt(s) < R + cell * .87; }); map.set(k, l); } return l; };
    const dirs = []; for (let i = 0; i < K; i++) { const u = (i + .5) / K, f = i * 2.399963, s = Math.sqrt(u); dirs.push([s * Math.cos(f), s * Math.sin(f), Math.sqrt(1 - u)]); }
    for (const list of mainBatch.values()) for (const g of list) {
      if (g.userData.noAO) continue; const P = g.attributes.position.array, N = g.attributes.normal.array, C = g.attributes.color.array;
      for (let i = 0; i < P.length; i += 3) {
        const nx = N[i], ny = N[i + 1], nz = N[i + 2], ox = P[i] + nx * .06, oy = P[i + 1] + ny * .06, oz = P[i + 2] + nz * .06, l = near(ox, oy, oz); if (!l.length) continue;
        let tx, ty, tz; if (Math.abs(ny) < .9) { const k = 1 / Math.hypot(nx, nz); tx = nz * k; ty = 0; tz = -nx * k; } else { const k = 1 / Math.hypot(ny, nz); tx = 0; ty = -nz * k; tz = ny * k; }
        const bx = ny * tz - nz * ty, by = nz * tx - nx * tz, bz = nx * ty - ny * tx;
        const L = []; for (const o of l) { const dx = ox - o.p.x, dy = oy - o.p.y, dz = oz - o.p.z, m = o.m, a = m[0] * dx + m[3] * dy + m[6] * dz, b = m[1] * dx + m[4] * dy + m[7] * dz, c = m[2] * dx + m[5] * dy + m[8] * dz; if (Math.abs(a) < o.h[0] && Math.abs(b) < o.h[1] && Math.abs(c) < o.h[2]) continue; L.push([a, b, c, o]); }
        let occ = 0;
        for (const d of dirs) {
          const X = tx * d[0] + bx * d[1] + nx * d[2], Y = ty * d[0] + by * d[1] + ny * d[2], Z = tz * d[0] + bz * d[1] + nz * d[2]; let best = R;
          for (const [a, b, c, o] of L) { const m = o.m, h = o.h; let t0 = 0, t1 = best, v = m[0] * X + m[3] * Y + m[6] * Z, p, q; p = (-h[0] - a) / v; q = (h[0] - a) / v; if (p > q) [p, q] = [q, p]; if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1) continue; v = m[1] * X + m[4] * Y + m[7] * Z; p = (-h[1] - b) / v; q = (h[1] - b) / v; if (p > q) [p, q] = [q, p]; if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1) continue; v = m[2] * X + m[5] * Y + m[8] * Z; p = (-h[2] - c) / v; q = (h[2] - c) / v; if (p > q) [p, q] = [q, p]; if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 <= t1 && t0 < best) best = t0; }
          occ += 1 - best / R;
        }
        const k = 1 - strength * Math.pow(occ / K, .85); C[i] *= k; C[i + 1] *= k * (.985 + .015 * k); C[i + 2] *= k * (.95 + .05 * k);
      }
    }
  }
  const finish = () => { if (!isik) bakeAO(); flush(mainBatch, root); step(0); if (isik && isikY * 3 !== isik.length) console.warn('ışık verisi haritayla uyuşmuyor', isikY, isik.length / 3); };
  return { agYukle, agAl, isikYukle, sadeYukle, isikVar: () => !!isik, V3, rnd, rr, noise, canvas, tex, grid, join, rbox, boxUV, lathe, rcyl, cyl, tube, torus, sphere, extrude, rrect, heap, drape, at, add, box, ccyl, kapsul, kure, boru, halka, yumusak, grab, zone, mover, step, finish, data, root, tris, gunes: f => { gunesTest = f; }, seed: s => { seed = s; } };
}
