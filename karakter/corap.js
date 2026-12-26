// Çorabın Teki - çorap karakteri ve animasyonları.
// Dış bağımlılığı yok: three.js dışarıdan verilir. Kullanım: BENIOKU.md
//
//   const s = createSock(THREE, { karakter: 'kedi', renk: 0, tek: 'sol' });  scene.add(s.group);
//   s.group.position.copy(body); s.group.rotation.y = yaw;
//   s.update(dt, { anim:'move', velocity, grounded:true, wet:0 });

export const ANIMS = ['idle', 'move', 'jump', 'fall', 'land', 'reach', 'grab', 'hang', 'stretch', 'launch', 'win', 'lose'];
export const EXPRESSIONS = ['neutral', 'happy', 'effort', 'scared', 'dizzy', 'sad', 'sleepy', 'surprised', 'angry', 'scream'];
export const PATTERNS = ['stripes', 'dots', 'hearts', 'zigzag', 'plain', 'freckles', 'ribs', 'belly', 'crack', 'wrap'];

// renk: menüde seçilen dört ana renk. vurgu/yama: desen ve burun-topuk rengi. halka: [t, kalınlık, en, renk, renk2, tür]
export const KARAKTERLER = [
  { k: 'corap', ad: 'Kayıp Tek', soz: 'Eşini 2019\'dan beri arıyor.', renk: ['#f3e6cc', '#2f8f9d', '#7a4fc9', '#3f8f4f'], vurgu: ['#e0453a', '#f7d154', '#ffb0c8', '#fff0c8'], desen: 'stripes', takı: ['etiket'] },
  { k: 'muz', ad: 'Müdür Muz', soz: 'Bu fırlatma bir mail olabilirdi.', renk: ['#ffc81e', '#a6cf3a', '#f08a5a', '#8fb8ff'], vurgu: '#7a5428', yama: '#24304f', desen: 'freckles', takı: ['kravat', 'sap'] },
  { k: 'kapibara', ad: 'Kapi Bey', soz: 'Makine 1200 devirde, o hâlâ sakin.', renk: ['#b57a42', '#d8a868', '#6f5a52', '#d98a5a'], vurgu: '#8a5a2e', yama: '#6a4526', desen: 'plain', takı: ['kulak', 'burun', 'mandalina'], halka: [[3.62, 0.03, 0.045, '#7fd0d4', '#f4fbfa', 'atki']], yuz: 'sleepy' },
  { k: 'ordek', ad: 'Koç Vakvak', soz: 'Bacak günü mü? Adam komple bacak.', renk: ['#f2e8d2', '#ffcf2e', '#6a5040', '#ff9ac0'], vurgu: '#d8342a', yama: '#ff9a1f', desen: 'plain', takı: ['gaga', 'perçem'], halka: [[5.62, 0.012, 0.03, '#d8342a', '#ffffff', 'bant']] },
  { k: 'kaktus', ad: 'Kaktüs Kemal', soz: 'Kaşındırıyor diye giyen olmadı.', renk: ['#4fa65a', '#2f8f86', '#9aa83a', '#a05ab8'], vurgu: '#2c6e3c', yama: '#c8693a', desen: 'ribs', takı: ['çiçek', 'diken'] },
  { k: 'yumurta', ad: 'Panik Yumurta', soz: 'Sıkma programı mı dedin? SIKMA MI?', renk: ['#f4dcb8', '#c9855a', '#a8d4e0', '#dcb0ea'], vurgu: '#ffb81e', yama: '#3a78c8', desen: 'crack', takı: ['kabuk'], yuz: 'scared' },
  { k: 'kedi', ad: 'Baron Pati', soz: 'İpek o. Sizin gibi pamuk değil.', renk: ['#e6dfd4', '#4a4650', '#e8954a', '#9aa6b8'], vurgu: '#2c2933', yama: '#8c2f3a', desen: 'ribs', takı: ['silindir', 'bıyık', 'monokl', 'papyon'] },
  { k: 'nine', ad: 'Metal Nine', soz: 'Kendi kendini ördü, sonra pogo yaptı.', renk: ['#b8b2cc', '#ff5fa8', '#58c8d8', '#8a5af0'], vurgu: '#2a2632', yama: '#2a2632', desen: 'zigzag', takı: ['yıldızgözlük', 'bigudi'] },
  { k: 'zorp', ad: 'Turist Zorp', soz: 'Sandaletle giyilen o çorap benim.', renk: ['#7fd04a', '#4ac8d8', '#c07af0', '#ff8a6a'], vurgu: '#ff7a3a', yama: '#ff8a4a', desen: 'dots', takı: ['anten'] },
  { k: 'rulo', ad: 'Mumya Rulo', soz: 'Üç bin yıldır yıkanmadı.', renk: ['#ebe2d0', '#f4b4c4', '#c8e0f4', '#d8ecc4'], vurgu: '#cdbf9f', yama: '#ddd0b4', desen: 'wrap', takı: ['sargı'], halka: [[4.95, 0.006, 0.062, '#23202a', null, 'bant']] },
  { k: 'kopek', ad: 'Vejetaryen Köpekbalığı', soz: 'Parmak yemez, yalnız ayak giyer.', renk: ['#5a7f9e', '#3f5a8a', '#6a9a8a', '#a8708a'], vurgu: '#eef3f4', yama: '#48677f', desen: 'belly', takı: ['yüzgeç', 'maydanoz'] },
  { k: 'tv', ad: 'Tüplü 404', soz: 'Öteki tek bulunamadı.', renk: ['#e0642e', '#3f8f8a', '#d8c08a', '#7a5ac0'], vurgu: '#2a2e36', yama: '#3a3f48', desen: 'stripes', takı: ['televizyon', 'düğmeler'] },
  { k: 'seytan', ad: 'Muhasebeci İblis', soz: 'Kayıp tekleri gider yazdı.', renk: ['#d8342a', '#8a3ac0', '#e0702a', '#3a6ac8'], vurgu: '#f3ece2', yama: '#23202a', desen: 'belly', takı: ['boynuz', 'gözlük', 'karakravat'] },
  { k: 'kardan', ad: 'Eriyen Adam', soz: 'Kurutucudan bahsetmeyelim lütfen.', renk: ['#f4f9ff', '#c8e8ff', '#ffe0ec', '#e4ffe8'], vurgu: '#bfe0f4', yama: '#d8342a', desen: 'dots', takı: ['havuç', 'kova', 'kömür'], halka: [[3.62, 0.03, 0.045, '#d8342a', '#f7f4ee', 'atki']] },
  { k: 'ahtapot', ad: 'Kaptan Vantuz', soz: 'Sekiz çorap lazımdı, bir tane bulduk.', renk: ['#8a4ab8', '#d8505a', '#2f9aa8', '#e8943a'], vurgu: '#d9a0ea', yama: '#28345c', desen: 'dots', takı: ['korsan', 'gözbandı'] },
  { k: 'flamingo', ad: 'Diva Flamingo', soz: 'Tek ayak üstünde durmak onun işi.', renk: ['#ff6a9e', '#ff5a4a', '#c88aff', '#fdf0f0'], vurgu: '#ffd0e0', yama: '#2a2632', desen: 'hearts', takı: ['tüy', 'kirpik'], halka: [[3.62, 0.04, 0.05, '#8a3ae0', '#a860f0', 'boa']] },
  { k: 'kurbaga', ad: 'Kral Vrak', soz: 'Öptüler, çorap oldu.', renk: ['#5aa83a', '#2f8f7a', '#c8a02e', '#5a78d8'], vurgu: '#b9dc7a', yama: '#b3262e', desen: 'belly', takı: ['taç', 'yanak'], halka: [[3.62, 0.032, 0.045, '#f7f4ee', '#f7f4ee', 'kürk']] },
];

// ---- Gövde ölçüleri (1 birim = ayakta duran çorap) ----
const N = 7;                                   // omurga: burun, taban, topuk, bilek, gövde, yüz, lastik
const REST_R = [0.15, 0.168, 0.186, 0.172, 0.184, 0.2, 0.198];
const LEG = [0.17, 0.19, 0.19, 0.21];          // topuktan lastiğe
const FOOT = [0.17, 0.18];                     // topuktan burna
const HEEL = [0, 0.18, -0.16];                 // burun ve topuk çarpışma kapsülünün iki yanına eşit taşsın
const SEG = 48;                                // çevre
const OUT = 65, CAP = 8, RIM = 6, INNER = 4;   // halka sayıları
const RINGS = CAP + OUT + RIM + INNER;
const CUFF_T = 5.36;                           // lastik bandının başladığı yer
const FACE_T = 4.95, MOUTH_T = 4.2, BAND_T = 2.95;
const TAU = Math.PI * 2;

const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));

// ---------------------------------------------------------------- örgü dokusu
const COLS = 48, ROWS = 84, TW = 1024, TH = 1792;

function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }

const HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];

// c: 0..COLS (arka dikişten), r: 0 burun ucu .. ROWS lastik. Dönen: 0 zemin, 1 vurgu, 2 yama
function stitch(pattern, c, r) {
  if (r >= 74) return (r === 77 || r === 78) ? 1 : 0;
  switch (pattern) {
    case 'stripes': return (r + 2) % 10 < 4 ? 1 : 0;
    case 'dots': { const o = Math.floor(r / 7) % 2 * 4, x = (c + o) % 8 - 3.5, y = r % 7 - 3; return x * x + y * y < 5 ? 1 : 0; }
    case 'hearts': {
      const row = Math.floor(r / 9), y = r % 9, x = (c + (row % 2) * 6) % 12;
      return y < 6 && x < 7 && HEART[5 - y][x] === '#' ? 1 : 0;
    }
    case 'freckles': { const h = Math.sin(c * 91.7 + r * 47.3) * 9631.1, f = h - Math.floor(h); return f > 0.955 ? 1 : 0; }
    case 'ribs': return c % 6 === 0 ? 1 : 0;
    case 'belly': { const w = r < 60 ? 5 + 5 * smooth(20, 44, r) : 10 - (r - 60) * 1.6; return Math.abs(c - 23.5) < w ? 1 : 0; }
    case 'crack': { const e = 70 + (Math.abs(c % 6 - 3) - 1.5) * 1.3; return Math.abs(r - e) < 0.9 ? 1 : r < 40 && r % 6 < 3 ? 2 : 0; }
    case 'wrap': return Math.floor(r + c * 0.17) % 7 === 0 || Math.floor(r - c * 0.13 + 40) % 11 === 0 ? 1 : 0;
    case 'zigzag': return (r + Math.abs(c % 8 - 4)) % 9 < 3 ? 1 : 0;
    default: return 0;
  }
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; return c;
}

function colorCanvas(o) {
  const pal = [rgb(o.base), rgb(o.accent), rgb(o.patch || o.accent)];
  const cv = makeCanvas(TW, TH), ctx = cv.getContext('2d'), img = ctx.createImageData(TW, TH), d = img.data;
  const table = new Uint8Array(COLS * (ROWS + 2)), tint = new Float32Array(COLS * (ROWS + 2));
  for (let r = 0; r < ROWS + 2; r++) for (let c = 0; c < COLS; c++) {
    table[r * COLS + c] = stitch(o.pattern, c, Math.min(r, ROWS - 1));
    const h = Math.sin(c * 127.1 + r * 311.7) * 43758.5453; tint[r * COLS + c] = 0.94 + 0.1 * (h - Math.floor(h));
  }
  for (let y = 0; y < TH; y++) {
    const v = (1 - (y + 0.5) / TH) * ROWS;
    for (let x = 0; x < TW; x++) {
      const uu = (x + 0.5) / TW * COLS, c = Math.floor(uu), fu = uu - c, vee = Math.abs(fu - 0.5);
      const vv = v + 0.55 - vee * 1.1, r = clamp(Math.floor(vv), 0, ROWS + 1), fv = vv - Math.floor(vv);
      const k = r * COLS + c, p = pal[table[k]];
      const back = Math.min(uu, COLS - uu), hy = (v - 33) / 11.5, m = Math.max(1 - smooth(13, 13.5, v), 1 - smooth(0.98, 1.02, Math.hypot(hy, back / 13)));   // burun ve topuk yaması
      const edge = Math.min(fv, 1 - fv) * 2, mid = Math.min(vee, 0.5 - vee) * 4;
      let s = (0.7 + 0.3 * smooth(0, 0.55, edge)) * (0.8 + 0.2 * smooth(0, 0.6, mid)) * tint[k];
      if (v > 72.5) s *= c % 2 ? 0.8 : 1.05;                      // lastik fitilleri
      const i = (y * TW + x) * 4;
      const g = pal[2], z = pal[0], q = o.pattern !== 'stripes' ? 0 : Math.max(1 - smooth(14.6, 15.4, v), 1 - smooth(1.1, 1.18, Math.hypot(hy, back / 13)));
      for (let e = 0; e < 3; e++) { const w = p[e] + (z[e] - p[e]) * q; d[i + e] = (w + (g[e] - w) * m) * s; } d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

function normalCanvas() {
  const W = TW, H = TH, h = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    const v = (1 - (y + 0.5) / H) * ROWS;
    for (let x = 0; x < W; x++) {
      const uu = (x + 0.5) / W * COLS, c = Math.floor(uu), fu = uu - c, vee = Math.abs(fu - 0.5);
      const vv = v + 0.55 - vee * 1.1, fv = vv - Math.floor(vv);
      const a = Math.sin(fv * Math.PI), b = Math.sin(clamp(vee * 2, 0, 1) * Math.PI);
      let z = Math.sqrt(Math.max(0, a * b));
      if (v > 72.5) z = z * 0.45 + 1.5 * (c % 2 ? 0 : Math.sin(fu * Math.PI));
      h[y * W + x] = z;
    }
  }
  const cv = makeCanvas(W, H), ctx = cv.getContext('2d'), img = ctx.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const dx = h[y * W + (x + 1) % W] - h[y * W + (x + W - 1) % W];
    const dy = h[Math.max(0, y - 1) * W + x] - h[Math.min(H - 1, y + 1) * W + x];
    const nx = -dx * 3, ny = -dy * 3, l = 1 / Math.hypot(nx, ny, 1), i = (y * W + x) * 4;
    d[i] = (nx * l * 0.5 + 0.5) * 255; d[i + 1] = (ny * l * 0.5 + 0.5) * 255; d[i + 2] = (l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}
let sharedNormal = null;                        // canvas bir kez üretilir, bütün çoraplar kullanır

// ---------------------------------------------------------------- yüz ifadeleri
//            açıklık  alt    eğim   gözbebeği  gülüş  ağız  genişlik  kaş
const FACES = {
  neutral:   [0.84, 0.95,  0.00, 1.00,  0.45, 0.00, 0.070, 0.00],
  happy:     [0.90, 0.62,  0.00, 1.10,  1.00, 0.50, 0.085, 0.35],
  effort:    [0.48, 0.50,  0.30, 0.85, -0.40, 0.14, 0.085, -0.45],
  scared:    [1.00, 1.00, -0.30, 0.62, -0.70, 0.45, 0.070, 0.80],
  dizzy:     [0.72, 0.70, -0.12, 0.80, -0.20, 0.25, 0.060, 0.30],
  sad:       [0.55, 0.90, -0.38, 1.10, -1.00, 0.00, 0.060, 0.30],
  sleepy:    [0.22, 0.90,  0.00, 1.00,  0.10, 0.06, 0.040, 0.10],
  surprised: [1.00, 1.00,  0.00, 0.80,  0.00, 0.60, 0.045, 0.90],
  angry:     [0.58, 0.72,  0.42, 0.95, -0.80, 0.05, 0.070, -0.60],
  scream:    [1.00, 1.00, -0.15, 0.62,  0.10, 1.00, 0.085, 1.00],
};
const AUTO_FACE = {
  idle: 'neutral', move: 'neutral', jump: 'happy', fall: 'scared', land: 'effort', grab: 'effort',
  reach: 'effort', hang: 'neutral', stretch: 'effort', launch: 'scream', win: 'happy', lose: 'sad',
};

// { karakter, renk, tek } seçimini çizim ayarına çevirir. renk: 0..3 ya da '#rrggbb'
function resolve(op) {
  const K = KARAKTERLER.find((x) => x.k === op.karakter) || KARAKTERLER[0];
  const i = typeof op.renk === 'string' ? Math.max(0, K.renk.indexOf(op.renk)) : clamp(op.renk || 0, 0, 3) | 0;
  const v = Array.isArray(K.vurgu) ? K.vurgu[i] : K.vurgu;
  const base = typeof op.renk === 'string' ? op.renk : K.renk[i];
  return { fur: true, shadows: true, scale: 1, tek: 'sol', base, accent: v, patch: K.yama || v, pattern: K.desen, takı: K.takı || [], halka: K.halka || [], yuz: K.yuz, ...op };
}

// ================================================================= karakter
export function createSock(THREE, options = {}) {
  const o = resolve(options);
  const V3 = THREE.Vector3;
  const group = new THREE.Group(); group.name = 'corap';
  group.scale.setScalar(o.scale); const mir = o.tek === 'sag' ? -1 : 1;
  const trash = [];
  const own = (x) => (trash.push(x), x);

  // ---- halka tablosu: her halka için omurga konumu, eğri katsayıları
  const ring = { i0: new Uint8Array(RINGS), w: new Float32Array(RINGS * 4), d: new Float32Array(RINGS * 4), t: new Float32Array(RINGS), kind: new Uint8Array(RINGS), a: new Float32Array(RINGS) };
  for (let k = 0; k < RINGS; k++) {
    let t, kind = 0, a = 0;
    if (k < CAP) { t = 0; kind = 1; a = (k / CAP) * Math.PI / 2; }
    else if (k < CAP + OUT) t = (k - CAP) / (OUT - 1) * (N - 1);
    else if (k < CAP + OUT + RIM) { t = N - 1; kind = 2; a = (k - CAP - OUT + 1) / RIM * Math.PI; }
    else { a = (k - CAP - OUT - RIM + 1) / INNER; t = N - 1 - a * 1.1; kind = 3; }
    const i = Math.min(N - 2, Math.floor(t)), u = t - i, u2 = u * u, u3 = u2 * u;
    ring.t[k] = t; ring.kind[k] = kind; ring.a[k] = a; ring.i0[k] = i;
    ring.w.set([(1 - 3 * u + 3 * u2 - u3) / 6, (4 - 6 * u2 + 3 * u3) / 6, (1 + 3 * u + 3 * u2 - 3 * u3) / 6, u3 / 6], k * 4);   // kübik B-eğrisi: dönüşlerde köşe bırakmaz
    ring.d.set([-(1 - 2 * u + u2) / 2, (3 * u2 - 4 * u) / 2, (1 + 2 * u - 3 * u2) / 2, u2 / 2], k * 4);
  }
  const W1 = SEG + 1, VERTS = RINGS * W1;
  const pos = new Float32Array(VERTS * 3), nor = new Float32Array(VERTS * 3), uv = new Float32Array(VERTS * 2), col = new Float32Array(VERTS * 3);
  const cosT = new Float32Array(W1), sinT = new Float32Array(W1);
  for (let j = 0; j < W1; j++) { const th = (j / SEG - 0.5) * TAU; cosT[j] = Math.cos(th); sinT[j] = Math.sin(th); }
  for (let k = 0; k < RINGS; k++) for (let j = 0; j < W1; j++) {
    const i = k * W1 + j, t = ring.t[k], kind = ring.kind[k];
    uv[i * 2] = j / SEG;
    uv[i * 2 + 1] = kind === 1 ? 0.1 * ring.a[k] / (Math.PI / 2) : kind === 0 ? 0.1 + 0.88 * t / (N - 1) : kind === 2 ? 0.98 + 0.012 * ring.a[k] / Math.PI : 0.99 - 0.1 * ring.a[k];
    const c = kind === 3 ? lerp(0.5, 0.06, Math.sqrt(ring.a[k])) : 1;
    col.fill(c, i * 3, i * 3 + 3);
  }
  const idx = [];
  for (let k = 0; k < RINGS - 1; k++) for (let j = 0; j < SEG; j++) {
    const a = k * W1 + j, b = a + 1, c = a + W1, d = c + 1; idx.push(a, b, c, b, d, c);
  }
  const geo = own(new THREE.BufferGeometry());
  const aPos = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage), aNor = new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', aPos); geo.setAttribute('normal', aNor);
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.boundingSphere = new THREE.Sphere(new V3(0, 0.5, 0), 2.5);

  // ---- malzemeler
  const map = own(new THREE.CanvasTexture(colorCanvas(o)));
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; map.wrapS = THREE.RepeatWrapping;
  sharedNormal = sharedNormal || normalCanvas();
  const nmap = own(new THREE.CanvasTexture(sharedNormal)); nmap.anisotropy = 8; nmap.wrapS = THREE.RepeatWrapping;
  const knit = own(new THREE.MeshPhysicalMaterial({
    map, normalMap: nmap, normalScale: new THREE.Vector2(0.9, 0.9), vertexColors: true, roughness: 0.95,
    sheen: 0.28, sheenRoughness: 0.55, sheenColor: new THREE.Color(o.base).lerp(new THREE.Color('#ffffff'), 0.5),
  }));
  const body = new THREE.Mesh(geo, knit); body.castShadow = body.receiveShadow = !!o.shadows; group.add(body);

  // tüy: gövdenin üstünde birkaç ince kabuk. Kuruyken kabarır, ıslanınca yatar.
  const fur = { value: 0 }; let furMesh = null, furMat = null;
  if (o.fur) {
    const g = own(new THREE.InstancedBufferGeometry()), L = 4, id = [];
    for (let k = 0; k < CAP + OUT - 2; k += 2) for (let j = 0; j < SEG; j += 2) { const a = k * W1 + j, b = a + 2, c = a + 2 * W1, d = c + 2; id.push(a, b, c, b, d, c); }
    for (const n of ['position', 'normal', 'uv', 'color']) g.setAttribute(n, geo.attributes[n]);
    g.setAttribute('aLayer', new THREE.InstancedBufferAttribute(Float32Array.from({ length: L }, (_, i) => (i + 1) / L), 1));
    g.setIndex(id); g.instanceCount = L;
    furMat = own(new THREE.MeshStandardMaterial({ map, roughness: 1 }));
    furMat.onBeforeCompile = (sh) => {
      sh.uniforms.uLen = fur;
      sh.vertexShader = 'uniform float uLen;attribute float aLayer;varying vec2 vFur;varying float vLay;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nvFur=uv;vLay=aLayer;float fk=uLen*aLayer*smoothstep(.004,.06,position.y);transformed+=normal*fk;transformed.y-=fk*aLayer*.4;');
      sh.fragmentShader = 'varying vec2 vFur;varying float vLay;\nfloat fh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}\n' +
        sh.fragmentShader.replace('#include <map_fragment>',
          '#include <map_fragment>\nvec2 fg=vFur*vec2(150.,215.);vec2 fw=fwidth(fg);float ff=smoothstep(.3,.8,max(fw.x,fw.y));vec2 fc=floor(fg);float fr=fh(fc);vec2 fo=fract(fg)-.5-(vec2(fh(fc+3.1),fh(fc+7.7))-.5)*.5;\n' +
          'if(vFur.y>.975||fr<max(vLay*.8,ff)||length(fo)>.4*(1.2-vLay))discard;\ndiffuseColor.rgb*=.9+.2*vLay;');
    };
    furMat.customProgramCacheKey = () => 'corap-tuy';
    furMesh = new THREE.Mesh(g, furMat); furMesh.frustumCulled = false; furMesh.receiveShadow = !!o.shadows; group.add(furMesh);
  }

  // ---- iplik, halka ve takılar tek ağda toplanır (tek çizim çağrısı)
  const parts = []; let dynV = 0, dynP = null, dynG = null; const dynI = [];
  function part(count, index, color, rough = 0.9, metal = 0) {   // color: '#hex' ya da nokta başına Float32Array
    const pt = { off: dynV, count, color, rough, metal, p: null }; for (const i of index) dynI.push(i + dynV); dynV += count; parts.push(pt); return pt;
  }
  function sealParts() {
    dynP = new Float32Array(dynV * 3); const c = new Float32Array(dynV * 3), rm = new Float32Array(dynV * 2), k = new THREE.Color();
    for (const pt of parts) {
      pt.p = dynP.subarray(pt.off * 3, (pt.off + pt.count) * 3); pt.c = c.subarray(pt.off * 3, (pt.off + pt.count) * 3);
      if (typeof pt.color === 'string') { k.set(pt.color); for (let i = 0; i < pt.count; i++) { pt.c[i * 3] = k.r; pt.c[i * 3 + 1] = k.g; pt.c[i * 3 + 2] = k.b; } } else pt.c.set(pt.color);
      for (let i = 0; i < pt.count; i++) { rm[(pt.off + i) * 2] = pt.rough; rm[(pt.off + i) * 2 + 1] = pt.metal; }
    }
    dynG = own(new THREE.BufferGeometry()); dynG.setIndex(dynI);
    dynG.setAttribute('position', new THREE.BufferAttribute(dynP, 3).setUsage(THREE.DynamicDrawUsage)); dynG.setAttribute('color', new THREE.BufferAttribute(c, 3).setUsage(THREE.DynamicDrawUsage)); dynG.setAttribute('aRm', new THREE.BufferAttribute(rm, 2));
    const m = own(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide }));
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = 'attribute vec2 aRm;varying vec2 vRm;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRm=aRm;');
      sh.fragmentShader = 'varying vec2 vRm;\n' + sh.fragmentShader.replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vRm.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vRm.y;');
    };
    m.customProgramCacheKey = () => 'corap-parca';
    const x = new THREE.Mesh(dynG, m); x.frustumCulled = false; x.castShadow = x.receiveShadow = !!o.shadows; group.add(x);
  }

  // ---- yüz
  const matWhite = own(new THREE.MeshPhysicalMaterial({ color: '#fffdf6', roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08 }));
  const matPupil = own(new THREE.MeshPhysicalMaterial({ color: o.eye || '#2b1d16', roughness: 0.12, clearcoat: 1 }));
  const matGlint = own(new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  const lidColor = new THREE.Color(o.lid || o.base).multiplyScalar(0.78), matLid = own(new THREE.MeshStandardMaterial({ color: lidColor, roughness: 0.9, side: THREE.DoubleSide }));
  const ER = 0.082;
  const inst = (g, m, n, shadow) => { const x = new THREE.InstancedMesh(own(g), m, n); x.frustumCulled = false; x.castShadow = !!(shadow && o.shadows); group.add(x); trash.push(x); return x; };
  const iBall = inst(new THREE.SphereGeometry(ER, 24, 16), matWhite, 2, true);
  const iPupil = inst(new THREE.SphereGeometry(ER * 1.015, 20, 7, 0, TAU, 0, 0.56).rotateX(Math.PI / 2), matPupil, 2);
  const iGlint = inst(new THREE.SphereGeometry(ER * 1.03, 10, 4, 0, TAU, 0, 0.15).rotateX(Math.PI / 2), matGlint, 2);
  const iLid = inst(new THREE.SphereGeometry(ER * 1.075, 24, 9, 0, TAU, 0, Math.PI / 2), matLid, 4);
  const node = (parent) => { const x = new THREE.Object3D(); if (parent) parent.add(x); return x; };
  const eyes = [-1, 1].map((sgn) => {                      // yalnız dönüşüm hesabı için, sahneye eklenmez
    const g = node(), ball = node(g), pup = node(ball), iris = node(pup), glint = node(ball), lids = node(ball);
    ball.scale.z = 0.72; glint.rotation.set(-0.42, 0.34, 0);
    return { sgn, g, ball, pup, iris, glint, lids, up: node(lids), lo: node(lids) };
  });

  // Yüzeye oturan iplik (ağız çizgisi, kaş): noktalar yüz üstünde birim cinsinden
  function yarn(n, r, color, closed) {
    const A = 5, id = [];
    for (let i = 0; i < n - (closed ? 0 : 1); i++) for (let j = 0; j < A - 1; j++) {
      const a = i * A + j, b = ((i + 1) % n) * A + j; id.push(a, a + 1, b, a + 1, b + 1, b);
    }
    const pt = part(n * A, id, color), pts = new Float32Array(n * 2);
    return {
      pts, commit(t0) {
        const p = pt.p;
        for (let i = 0; i < n; i++) {
          const a = closed ? (i + n - 1) % n : Math.max(0, i - 1), b = closed ? (i + 1) % n : Math.min(n - 1, i + 1);
          let dx = pts[b * 2] - pts[a * 2], dy = pts[b * 2 + 1] - pts[a * 2 + 1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
          const end = closed ? 1 : Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(i / (n - 1) * 2 - 1), 6)));
          const rr = r * end * (1 + 0.16 * Math.sin(i * 1.9));
          for (let j = 0; j < A; j++) {
            const q = j / (A - 1) * Math.PI, w = Math.cos(q) * rr, h = Math.sin(q) * rr;
            surf(t0, pts[i * 2] - dy * w, pts[i * 2 + 1] + dx * w, h + 0.002 + fur.value * 0.8, tmpA);
            const k = (i * A + j) * 3; p[k] = tmpA.x; p[k + 1] = tmpA.y; p[k + 2] = tmpA.z;
          }
        }
      },
    };
  }
  const yarnColor = o.yarn || (new THREE.Color(o.base).getHSL({}).l < 0.2 ? '#f0e6d8' : '#3a2320');
  const ML = 36, lip = yarn(ML, 0.0085, yarnColor, true);
  const brows = [-1, 1].map((sgn) => ({ sgn, y: yarn(12, 0.013, yarnColor, false) }));
  const MX = 20, MY = 8, mouthId = [];
  for (let i = 0; i < MX; i++) for (let j = 0; j < MY; j++) { const a = i * (MY + 1) + j; mouthId.push(a, a + MY + 1, a + 1, a + 1, a + MY + 1, a + MY + 2); }
  const mouth = part((MX + 1) * (MY + 1), mouthId, '#000000', 0.5);

  // ---- gövdeyi saran halkalar: bilekteki lastik (eşe giden bağ buradan çıkar), atkı, saç bandı
  const link = new THREE.Object3D(), hand = new THREE.Object3D(); link.name = 'link'; hand.name = 'hand'; group.add(link, hand);
  const hoops = [[BAND_T, 0.015, 0.02, o.band || (mir > 0 ? '#ff8a2a' : '#ff4f8b'), null, 'lastik'], ...o.halka].map(([t, thick, high, c1, c2, kind]) => {
    const bs = SEG, ba = 8, id = [], c = new Float32Array(bs * ba * 3), a1 = new THREE.Color(c1), a2 = new THREE.Color(c2 || c1);
    for (let i = 0; i < bs; i++) for (let j = 0; j < ba; j++) {
      const a = i * ba + j, b = i * ba + (j + 1) % ba, d = ((i + 1) % bs) * ba + j, e = ((i + 1) % bs) * ba + (j + 1) % ba; id.push(a, d, b, b, d, e);
      (Math.floor(i / 4) % 2 && c2 ? a2 : a1).toArray(c, (i * ba + j) * 3);
    }
    return { t, thick, high, kind, bs, ba, pt: part(bs * ba, id, c, kind === 'lastik' ? 0.35 : 0.95) };
  });

  // ---- takılar: her biri yüzeye tutturulmuş sert bir parça
  const rigid = buildAccessories(THREE, o, mir).map((a) => {
    const pcs = a.pieces.map((x) => { const g = x.g, q = part(g.attributes.position.count, g.index ? g.index.array : [...Array(g.attributes.position.count).keys()], x.color, x.rough, x.metal); q.src = g.attributes.position.array.slice(); g.dispose(); return q; });
    return { ...a, pcs, f: new THREE.Object3D() };
  });
  sealParts();

  // ---- su damlaları
  const DN = 28, drops = [], gDrop = own(new THREE.SphereGeometry(0.013, 8, 6));
  const dropMesh = new THREE.InstancedMesh(gDrop, own(new THREE.MeshPhysicalMaterial({ color: '#cfeaff', roughness: 0.05, transparent: true, opacity: 0.8 })), DN);
  dropMesh.frustumCulled = false; group.add(dropMesh); trash.push(dropMesh);
  for (let i = 0; i < DN; i++) drops.push({ life: 0, p: new V3(), v: new V3() });
  let dropNext = 0, dropClock = 0;
  function drip(vx, vy, vz) {
    const t = 0.4 + Math.random() * 4.4, k = CAP + Math.round(t / (N - 1) * (OUT - 1)), i = (k * W1 + Math.floor(Math.random() * SEG)) * 3;
    const d = drops[dropNext++ % DN]; d.p.set(pos[i], pos[i + 1], pos[i + 2]).applyMatrix4(group.matrixWorld);
    d.v.set(vx + (Math.random() - 0.5) * 0.3, vy, vz + (Math.random() - 0.5) * 0.3); d.life = 0.7;
  }

  // ---- durum
  const tmpA = new V3(), tmpB = new V3(), tmpC = new V3(), tmpM = new THREE.Matrix4(), inv = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), nmat = new THREE.Matrix3();
  const P = new Float32Array(N * 3), from = new Float32Array(N * 3), cur = new Float32Array(N * 3);
  const X = new Float32Array(N * 3), VX = new Float32Array(N * 3), PT = new Float32Array(N * 3), WT = new Float32Array(N * 3);
  const radii = new Float32Array(N), segLen = new Float32Array(N - 1), REST_SEG = [FOOT[1], FOOT[0], ...LEG];
  const KV = new Float32Array(RINGS * 3), bend = new Float32Array(RINGS * W1), line = new Float32Array(RINGS), D = new Float32Array(RINGS * 3), SOFT = Float32Array.from(ring.t, (t, k) => (ring.kind[k] ? 0 : smooth(0, 0.9, t) * (1 - smooth(3.4, 4.6, t))));
  const hA = [0, 0, 0], hB = [0, 0, 0], tA = [0, 0, 0], tB = [0, 0, 0], limit = new Float32Array(N), omega = new Float32Array(N), hoopP = new Float32Array(SEG * 3), hoopN = new Float32Array(SEG * 3), ANKLE = Float32Array.from(ring.t, (t, k) => (ring.kind[k] ? 0 : smooth(0.5, 1.1, t) * (1 - smooth(2.9, 3.6, t))));
  const C = new Float32Array(RINGS * 3), T = new Float32Array(RINGS * 3), S = new Float32Array(RINGS * 3), crush = new Float32Array(N);
  const side = new V3(1, 0, 0), sideT = new V3(1, 0, 0);
  const shape = { cuff: 1, flat: 0, puff: 1 }, want = { cuff: 1, flat: 0, puff: 1 };
  const face = [...FACES.neutral]; let expr = 'neutral';
  const lv = new V3(), lpull = new V3(), lgrip = new V3(), look = new V3(), lookT = new V3(), knotDir = new V3(0, 0, -1), d0 = new V3(), d1 = new V3(), up = new V3(0, 1, 0);
  let anim = null, at = 0, time = Math.random() * 10, phase = 0, wet = 0, first = true, blink = 2, acc0 = 0, blendT = 0, tension = 0, launchSpin = 0, floorY = 0, hasGrip = false;

  // ---- poz yardımcıları (yerel eksen: +Z ileri, +Y yukarı)
  const put = (i, x, y, z) => { P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; };
  // Ayak: topuk noktası ve ayak yönü. pitch > 0 burun kalkar.
  function foot(hx, hy, hz, pitch = 0, yaw = 0, len = 1) {
    put(2, hx, hy, hz);
    let x = hx, y = hy, z = hz;
    for (let i = 0; i < 2; i++) {
      const a = pitch * (i ? 1.15 : 0.85) - (i ? 0.1 : 0.07), l = FOOT[i] * len;
      x += Math.sin(yaw) * Math.cos(a) * l; y += Math.sin(a) * l; z += Math.cos(yaw) * Math.cos(a) * l;
      put(1 - i, x, y, z);
    }
  }
  // Boğaz: topuktan a yönüyle çıkıp b yönüyle biter. Islak çorap burada kendiliğinden çöker.
  function leg(a, b, len = 1, sag = 1) {
    const w = wet * sag; len *= 1 - 0.1 * w;
    let x = P[6], y = P[7], z = P[8];
    for (let i = 0; i < 4; i++) {
      const u = i / 3;
      tmpA.copy(a).lerp(b, u); tmpA.z += 0.5 * w * u * u; tmpA.y -= 0.18 * w * u * u;
      if (tmpA.lengthSq() < 1e-5) tmpA.set(0, 1, 0); tmpA.normalize();
      const l = LEG[i] * len; x += tmpA.x * l; y += tmpA.y * l; z += tmpA.z * l; put(3 + i, x, y, z);
    }
  }
  // Tutunma: yere basan topuktan tutunma noktasına uzanan yay
  function reach(gx, gy, gz, slack) {
    const hx = P[6], hy = P[7], hz = P[8], dx = gx - hx, dy = gy - hy, dz = gz - hz, L = Math.hypot(dx, dy, dz);
    const bow = Math.sqrt(Math.max(0, 0.76 * 0.76 - L * L)) * 0.5 * slack; let acc = 0;
    for (let i = 0; i < 4; i++) { acc += LEG[i] / 0.76; const s = Math.sin(acc * Math.PI) * bow; put(3 + i, hx + dx * acc, hy + dy * acc + s * 0.35, hz + dz * acc - s); }
  }

  const POSES = {
    idle() {
      const b = Math.sin(time * 2.1), s = Math.sin(time * 1.05), tap = Math.max(0, Math.sin(time * 9)) * smooth(0.75, 0.95, Math.sin(time * 0.47));
      foot(HEEL[0], HEEL[1], HEEL[2], tap * 0.3);
      leg(d0.set(0.05 * s, 1, -0.06), d1.set(0.13 * s + look.x * 0.12, 1, 0.07 + 0.05 * b), 1 + 0.018 * b);
    },
    move() {
      const sp = Math.hypot(lv.x, lv.z), run = smooth(1, 5, sp), dx = sp > 0.01 ? lv.x / sp : 0, dz = sp > 0.01 ? lv.z / sp : 1;
      const stance = lerp(0.62, 0.42, run), stride = lerp(0.42, 1.25, run), reachA = stride * stance / 2, hop = lerp(0.07, 0.2, run) * (1 - 0.45 * wet);
      const f = phase; let z, y, pitch, squash;
      if (f < stance) {                                   // ayak yerde: dünya üstünde sabit kalır
        const u = f / stance; z = lerp(reachA, -reachA, u);
        y = 0.09 * smooth(0.6, 1, u); pitch = u < 0.2 ? 0.4 * (1 - u / 0.2) : -0.75 * smooth(0.55, 1, u); squash = 0.17 * Math.sin(u * Math.PI);
      } else {
        const u = (f - stance) / (1 - stance), e = smooth(0, 1, u); z = lerp(-reachA, reachA, e);
        y = Math.sin(u * Math.PI) * hop + 0.09 * (1 - smooth(0, 0.45, u)); pitch = lerp(-0.75, 0.4, smooth(0.1, 0.9, u)); squash = -0.07 * Math.sin(u * Math.PI);
      }
      foot(dx * z, HEEL[1] + y, HEEL[2] + dz * z, pitch * lerp(0.6, 1, run));
      const lean = lerp(0.1, 0.42, run), back = -z * 1.1;     // gövde ayağın üstünde öne akar
      leg(d0.set(dx * back, 1, dz * back - 0.05), d1.set(dx * (lean + back * 0.3) + 0.07 * Math.sin(phase * TAU), 1, dz * (lean + back * 0.3)), 1 - squash * lerp(0.6, 1, run));
    },
    jump() {
      const k = Math.exp(-at * 5), push = at < 0.06 ? 1 : 0;
      foot(0, HEEL[1] + 0.03 * (1 - k), HEEL[2] - 0.04, lerp(-0.55, -1.15, k) * (1 - push * 0.7));
      leg(d0.set(lv.x * 0.03, 1, lv.z * 0.03), d1.set(lv.x * 0.05, 1, 0.1 + lv.z * 0.05), 1.02 + 0.24 * k);
    },
    fall() {
      const f = Math.sin(time * 21) * 0.09, g = Math.cos(time * 17) * 0.07;
      foot(0, HEEL[1] + 0.03, HEEL[2], -0.35 + f * 2);
      leg(d0.set(-lv.x * 0.03, 1, -lv.z * 0.03), d1.set(-lv.x * 0.06 + f, 1, -lv.z * 0.07 + g), 1.08);
      want.cuff = 1.2 + f * 0.6; want.puff = 1.07;
    },
    land() {                                              // akordeon gibi çöker, yaylanarak kalkar
      const k = Math.exp(-at * 7.5) * Math.cos(at * 17);
      foot(0, HEEL[1] - 0.02 * Math.abs(k), HEEL[2], 0);
      leg(d0.set(0, 1, -0.16 * k), d1.set(0, 1, 0.34 * k + 0.05), 1 - 0.62 * k * (1 + 0.15 * wet));
    },
    grab() {
      if (brace) {                                        // yerde çapa: çömelir, parmaklarını yere geçirir, çekilen yana direnir
        const s = Math.sin(time * 43) * 0.01 * tension, tx = lpull.x, tz = lpull.z;
        foot(tx * 0.06 + s, HEEL[1] - 0.012, HEEL[2] + tz * 0.06, 0.12 * tension, 0, 0.97);
        leg(d0.set(-tx * 0.5, 1, -0.1 - tz * 0.5), d1.set(-tx * 1.05 + s * 2, 1, 0.12 - tz * 1.05), 0.86 + 0.04 * Math.sin(time * 3) * (1 - tension) + 0.2 * tension, 0.6);
        want.puff = 1.05; return;
      }
      if (!hasGrip) {                                     // boşa atılma: ağzı açık uzanır
        const k = smooth(0, 0.1, at);
        foot(0, HEEL[1], HEEL[2], 0); leg(d0.set(0, 1, 0.12 * k), d1.set(0, 1, 1.1 * k), 1 + 0.2 * k); want.cuff = 1.2; return;
      }
      if (lgrip.y > 0.95 || !groundedNow) return POSES.hang();
      lgrip.y = Math.max(lgrip.y, 0.6);
      foot(0, HEEL[1], HEEL[2], 0); reach(lgrip.x, lgrip.y, lgrip.z, 1); want.cuff = 0.5;
    },
    reach() {                                             // tutacağı yere uzanır: ağzı açılıp kapanır, parmak ucuna kalkar
      const k = smooth(0, 0.16, at), nib = Math.sin(time * 13) * 0.5 + 0.5; want.cuff = 1.28 - 0.3 * nib * k;
      d0.copy(lreach); d0.y -= groundedNow ? HEEL[1] : 0.45; if (d0.lengthSq() < 0.01) d0.set(0, 1, 0.2); const L = d0.length(); d0.normalize();
      if (groundedNow) {
        d0.y = Math.max(d0.y, 0.55); d0.normalize(); const up1 = smooth(0.75, 1.1, L) * k, w = Math.sin(time * 9) * 0.03 * k;
        foot(d0.x * 0.05, HEEL[1] + 0.1 * up1, HEEL[2] + d0.z * 0.05, -0.62 * up1);
        leg(tmpC.set(d0.x * 0.35 * k + w, 1, (d0.z * 0.4 - 0.08) * k), d1.set(d0.x * 1.2 * k + w, Math.max(0.5, d0.y), lerp(0.1, d0.z * 1.2, k)), 1 + clamp(L - 0.76, 0, 0.3) * k + 0.03 * nib, 0.6);
      } else {                                            // havada: ağız hedefe, ayak geride kalır
        const len = 1.04 + clamp(L - 0.5, 0, 0.35) * k; tmpC.set(-lv.x * 0.05, -1, -lv.z * 0.05).addScaledVector(d0, -0.9 * k).normalize();
        lgrip.set(0, 0.5, 0).addScaledVector(d0, 0.42 * len); hangFrom(tmpC, len); want.cuff = 1.28 - 0.3 * nib * k;
      }
    },
    hang() {
      if (!hasGrip) lgrip.set(0, 1, 0);
      const lift = lpull.y > 0 ? 0.35 : 1.6;               // yukarıdaki eş gövdeyi ters çevirmesin
      // gövde tutunma noktasından aşağı sarkar, hızın tersine savrulur, eşi asılıysa uzar
      const calm = 1 - Math.min(1, Math.hypot(lv.x, lv.y, lv.z) * 0.5), hard = smooth(0.35, 0.95, tension);
      d1.set(-lgrip.x, 0.3 - lgrip.y, -lgrip.z); if (!hasGrip || d1.lengthSq() < 0.09) d1.set(0, -1, 0); d1.normalize();   // sarkaç: gövde ipin doğrultusunda
      d0.set(Math.sin(time * 1.7) * 0.05 * calm, 0, Math.cos(time * 1.3) * 0.04 * calm).add(d1).addScaledVector(lpull, lift);
      d0.x += Math.sin(time * 41) * 0.028 * hard; d0.z += Math.sin(time * 37 + 1) * 0.028 * hard;                          // zorlanınca titrer
      if (d0.lengthSq() < 0.01) d0.set(0, -1, 0); d0.normalize();
      const snap = catchA * Math.exp(-at * lerp(8, 6, wet)) * Math.cos(at * lerp(21, 15, wet) - 1.2);                      // yakalayınca uzar, yaylanır
      hangFrom(d0, 1.03 + snap + (lpull.y > 0 ? 0.1 : 0.45) * tension + 0.1 * wet);
      want.cuff = hasGrip ? 0.42 + 0.05 * Math.sin(time * 5) * hard : 1.05;
    },
    stretch() {
      if (hasGrip && lgrip.y > 0.5) return POSES.hang();
      const s = Math.sin(time * 47) * 0.012 * tension; d0.copy(lpull); if (d0.lengthSq() < 1e-4) d0.set(0, 0, -0.01);
      if (groundedNow) {                                  // topuklarını yere gömüp ters yana asılır
        foot(d0.x * 0.16 + s, HEEL[1], HEEL[2] + d0.z * 0.16, 0.34 * tension);
        if (hasGrip) { reach(lgrip.x, Math.max(lgrip.y, 0.6), lgrip.z, 1); want.cuff = 0.5; return; }
        d1.set(-d0.x * 1.35 + s * 3, 1, -d0.z * 1.35);
        leg(tmpC.set(-d0.x * 0.7, 1, -d0.z * 0.7), d1, 1 + 0.32 * tension, 0.4);
      } else {
        d0.normalize(); lgrip.set(0, 0.5, 0).addScaledVector(d0, -0.45 - 0.2 * tension); hangFrom(d0, 1 + 0.4 * tension); want.cuff = 1;
      }
    },
    launch() {                                            // ok gibi uzar, ekseninde burgu atar
      d0.copy(lv); if (d0.lengthSq() < 0.05) d0.set(0, 1, 0); d0.normalize();
      const len = 1.08 + 0.42 * Math.exp(-at * 2.4) * (1 - 0.35 * wet);
      tmpQ.setFromUnitVectors(up, d0);
      const flap = Math.sin(time * 26) * 0.05;
      const line = [[-0.62, 0.04], [-0.47, 0.01], [-0.31, -0.03], [-0.15, -0.02], [0.03, 0], [0.21, 0.01], [0.42, 0]];
      sideT.set(1, 0, 0).applyAxisAngle(up, launchSpin);
      for (let i = 0; i < N; i++) {
        const w = i < 3 ? (3 - i) * 0.33 : 0;
        tmpA.set(flap * w, line[i][0] * len, line[i][1] + (i === 0 ? 0.05 : 0)).applyAxisAngle(up, launchSpin).applyQuaternion(tmpQ); put(i, tmpA.x, tmpA.y + 0.5, tmpA.z);
      }
      sideT.applyQuaternion(tmpQ); want.cuff = 1.12;
    },
    win() {
      const b = at * 2.6 % 1, h = Math.sin(b * Math.PI), sq = 0.24 * Math.exp(-b * 9), a = Math.floor(at * 2.6) % 2 ? 1 : -1;
      foot(0, HEEL[1] + h * 0.26, HEEL[2], -0.8 * h, a * 0.35 * h);
      leg(d0.set(0.2 * a * h, 1, -0.05), d1.set(-0.55 * a * h, 1, 0.05), 1.03 - sq + 0.08 * h, 0.5);
      want.cuff = 1.08;
    },
    lose() {                                              // toz bezi: yere yığılır, havası iner
      const k = smooth(0, 0.75, at), e = k * k;
      foot(0, lerp(HEEL[1], 0.12, k), HEEL[2], 0);
      d0.set(0.1 * k, 1 - 0.98 * e, 0.0 - 0.75 * e); d1.set(0.75 * k, 1 - 1.05 * k, 0.3 * k - 0.35 * e);
      leg(d0, d1, 1 - 0.12 * k, 1 - k); want.flat = k; want.cuff = 1.05;
    },
  };
  let groundedNow = true;
  function hangFrom(dir, len) {                           // dir: tutunma noktasından ayağa doğru
    let x = lgrip.x, y = lgrip.y, z = lgrip.z; put(6, x, y, z);
    for (let i = 3; i >= 0; i--) { const l = LEG[i] * len; x += dir.x * l; y += dir.y * l; z += dir.z * l; put(2 + i, x, y, z); }
    const kick = Math.sin(time * 7) * 0.16 * (1 - tension) * (1 - 0.6 * wet);
    for (let i = 0; i < 2; i++) {
      tmpA.copy(dir).multiplyScalar(0.8); tmpA.z += 0.55 - 0.3 * tension - 0.3 * wet + kick * (i + 1);
      if (anim === 'hang' || anim === 'reach') { const g = 0.11 * (1 + i * 0.5) * (1 - 0.35 * wet); tmpA.x -= clamp(lv.x * g, -0.8, 0.8); tmpA.y -= clamp(lv.y * g, -0.5, 0.5); tmpA.z -= clamp(lv.z * g, -0.7, 0.7); tmpA.addScaledVector(holdN, 0.35); }   // ayak salınımın gerisinde kalır, duvardan uzak durur
      tmpA.normalize();
      const l = FOOT[i] * (1 + (len - 1) * 0.5); x += tmpA.x * l; y += tmpA.y * l; z += tmpA.z * l; put(1 - i, x, y, z);
    }
    want.cuff = 0.45;
  }

  // Örgü yüzeyinde nokta: t omurga, (x, y) yüz üstünde kaydırma, h yüzeyden yükseklik
  function surf(t, x, y, h, out, normal) {
    t += y / 0.19; const R = 0.197;
    const kf = clamp(CAP + t / (N - 1) * (OUT - 1), CAP, CAP + OUT - 1.001), jf = clamp((x / R / TAU + 0.5) * SEG, 0, SEG - 0.001);
    const k = Math.floor(kf), j = Math.floor(jf), a = kf - k, b = jf - j, i = (k * W1 + j) * 3, q = W1 * 3;
    const w0 = (1 - a) * (1 - b), w1 = (1 - a) * b, w2 = a * (1 - b), w3 = a * b;
    const f = (A, e) => A[i + e] * w0 + A[i + 3 + e] * w1 + A[i + q + e] * w2 + A[i + q + 3 + e] * w3;
    const nx = f(nor, 0), ny = f(nor, 1), nz = f(nor, 2);
    if (normal) normal.set(nx, ny, nz).normalize();
    return out.set(f(pos, 0) + nx * h, f(pos, 1) + ny * h, f(pos, 2) + nz * h);
  }
  const bx = new V3(), by = new V3(), bz = new V3();
  function frameAt(obj, t, x, y, h, blend = 0) {          // obj: +Z dışarı, +Y lastiğe doğru
    surf(t, x, y, h, obj.position, bz);
    if (blend) { surf(t, 0, y, 0, tmpB, tmpC); bz.lerp(tmpC, blend).normalize(); }
    surf(t, x, y + 0.05, h, by); surf(t, x, y - 0.05, h, tmpB); by.sub(tmpB).addScaledVector(bz, -by.dot(bz)).normalize();
    bx.crossVectors(by, bz); obj.quaternion.setFromRotationMatrix(tmpM.makeBasis(bx, by, bz));
  }

  // ---- gövdeyi örmek
  // Ayak bir yandan öbürüne geçerken topuğun içinden geçip ezilmesin: boyu kısalırsa bacağın uzantısına doğru dolanır.
  function openFoot() {
    let lx = cur[6] - cur[9], ly = cur[7] - cur[10], lz = cur[8] - cur[11]; const ll = Math.hypot(lx, ly, lz) || 1; lx /= ll; ly /= ll; lz /= ll;
    for (let i = 1; i >= 0; i--) {
      const a = i * 3, b = a + 3, dx = cur[a] - cur[b], dy = cur[a + 1] - cur[b + 1], dz = cur[a + 2] - cur[b + 2], q = Math.max(0, dx * lx + dy * ly + dz * lz);
      const R = 0.86 * FOOT[1 - i], l2 = dx * dx + dy * dy + dz * dz; if (l2 >= R * R) continue;
      const k = Math.sqrt(q * q + R * R - l2) - q; for (let j = i; j >= 0; j--) { cur[j * 3] += lx * k; cur[j * 3 + 1] += ly * k; cur[j * 3 + 2] += lz * k; }
    }
  }
  // Boğaz ayağın üstüne kapanmasın: bilek açısı daralınca bileği yumuşakça geri iter, tutunan uç yerinde kalır.
  function openAnkle() {
    let fx = cur[3] - cur[6], fy = cur[4] - cur[7], fz = cur[5] - cur[8], dx = cur[9] - cur[6], dy = cur[10] - cur[7], dz = cur[11] - cur[8];
    const fl = Math.hypot(fx, fy, fz) || 1, dl = Math.hypot(dx, dy, dz) || 1; fx /= fl; fy /= fl; fz /= fl;
    const c = (dx * fx + dy * fy + dz * fz) / dl, over = Math.log(1 + Math.exp((c + 0.02) * 9)) / 9, k = over * dl;
    if (over < 0.002) return;
    dx -= fx * k; dy -= fy * k; dz -= fz * k; const g = dl / (Math.hypot(dx, dy, dz) || 1);
    const mx = cur[6] + dx * g - cur[9], my = cur[7] + dy * g - cur[10], mz = cur[8] + dz * g - cur[11];
    for (let i = 3; i < 6; i++) { const w = [1, 0.65, 0.25][i - 3]; cur[i * 3] += mx * w; cur[i * 3 + 1] += my * w; cur[i * 3 + 2] += mz * w; }
  }
  // İç bükeyde ilmekleri boylamasına yayar: kıvrım keskin çizgi yerine yumuşak bir kavis olur, desen de eşit dağılır.
  function relax() {
    const K0 = CAP + 1, K1 = CAP + OUT - 2;
    for (let j = 0; j < SEG; j++) {
      let any = 0; for (let k = K0; k <= K1; k++) { const w = smooth(0.25, 0.8, bend[k * W1 + j]); line[k] = w; if (w > any) any = w; }
      if (any < 0.02) continue;
      for (let it = 0; it < 5; it++) for (let k = K0 + 1; k < K1; k++) line[k] = Math.max(line[k], (line[k - 1] + line[k + 1]) * 0.49);   // etki kenarda yavaşça söner
      for (let it = 0; it < 28; it++) for (let e = 0; e < 3; e++) {
        let p = pos[((K0 - 1) * W1 + j) * 3 + e];
        for (let k = K0; k <= K1; k++) { const i = (k * W1 + j) * 3 + e, v = pos[i]; pos[i] = v + ((p + pos[i + W1 * 3]) / 2 - v) * 0.6 * line[k]; p = v; }
      }
    }
    // Bileğin iç kıvrımı: örgü sütununu iki ucuna teğet tek bir yayla değiştir.
    const H = 10, col = (kf, j, e) => { const k = clamp(Math.floor(kf), 0, RINGS - 2), i = (k * W1 + j) * 3 + e; return lerp(pos[i], pos[i + W1 * 3], kf - k); };
    for (let j = 0; j < SEG; j++) {
      let sw = 0, sk = 0, m = 0;
      for (let k = K0; k <= K1; k++) { const w = smooth(0.25, 0.8, bend[k * W1 + j]) * ANKLE[k]; sw += w; sk += w * k; if (w > m) m = w; }
      if (m < 0.01) continue;
      const kc = clamp(sk / sw, K0 + H + 1, K1 - H - 1), ka = kc - H, kb = kc + H, w = smooth(0, 0.6, m); let ch = 0, la = 0, lb = 0;
      for (let e = 0; e < 3; e++) { hA[e] = col(ka, j, e); hB[e] = col(kb, j, e); tA[e] = hA[e] - col(ka - 1, j, e); tB[e] = col(kb + 1, j, e) - hB[e]; ch += (hB[e] - hA[e]) ** 2; la += tA[e] ** 2; lb += tB[e] ** 2; }
      ch = Math.sqrt(ch); la = Math.min(2 * H, ch * 1.15 / (Math.sqrt(la) || 1)); lb = Math.min(2 * H, ch * 1.15 / (Math.sqrt(lb) || 1));
      for (let k = Math.ceil(ka); k <= kb; k++) {
        const u = (k - ka) / (2 * H), u2 = u * u, u3 = u2 * u, h0 = 2 * u3 - 3 * u2 + 1, h1 = u3 - 2 * u2 + u, h3 = u3 - u2;
        for (let e = 0; e < 3; e++) { const i = (k * W1 + j) * 3 + e; pos[i] = lerp(pos[i], h0 * hA[e] + h1 * la * tA[e] + (1 - h0) * hB[e] + h3 * lb * tB[e], w); }
      }
    }
    for (let k = K0; k <= K1; k++) { const a = k * W1 * 3, b = a + SEG * 3; pos[b] = pos[a]; pos[b + 1] = pos[a + 1]; pos[b + 2] = pos[a + 2]; }
  }
  const at4 = (A, k, i0, tab, st = 1, e = 0) => {         // uçlarda eğri son noktadan geçer
    const o4 = k * 4, p1 = A[i0 * st + e], p2 = A[(i0 + 1) * st + e];
    const p0 = i0 ? A[(i0 - 1) * st + e] : 2 * p1 - p2, p3 = i0 < N - 2 ? A[(i0 + 2) * st + e] : 2 * p2 - p1;
    return p0 * tab[o4] + p1 * tab[o4 + 1] + p2 * tab[o4 + 2] + p3 * tab[o4 + 3];
  };
  function skin() {
    for (let i = 0; i < N - 1; i++) segLen[i] = Math.hypot(cur[i * 3 + 3] - cur[i * 3], cur[i * 3 + 4] - cur[i * 3 + 1], cur[i * 3 + 5] - cur[i * 3 + 2]);
    for (let i = 0; i < N; i++) {
      const a = Math.max(0, i - 1), b = Math.min(N - 2, i), s = (segLen[a] / REST_SEG[a] + segLen[b] / REST_SEG[b]) / 2;
      crush[i] = clamp(1 - s, 0, 0.6);
      const water = wet * (i < 3 ? 0.1 : i < 4 ? 0.03 : -0.07);    // su ayakta birikir, boğaz yapışır
      radii[i] = REST_R[i] * clamp(Math.pow(Math.max(s, 0.05), -0.55), 0.62, 1.4) * shape.puff * (1 + water);
    }
    for (let k = 0; k < RINGS; k++) for (let e = 0; e < 3; e++) { C[k * 3 + e] = at4(cur, k, ring.i0[k], ring.w, 3, e); T[k * 3 + e] = at4(cur, k, ring.i0[k], ring.d, 3, e); D[k * 3 + e] = C[k * 3 + e]; }
    // Dönüşü tek noktadan alıp bileğe ve tabana yay. D: dış yüzün eski yerinde kalması için geri eklenecek kayma.
    for (let it = 0; it < 46; it++) for (let e = 0; e < 3; e++) {
      let p = C[CAP * 3 + e];
      for (let k = CAP + 1; k < CAP + OUT - 1; k++) { const q = k * 3 + e, v = C[q]; C[q] = v + ((p + C[q + 3]) / 2 - v) * 0.6 * SOFT[k]; p = v; }
    }
    for (let q = 0; q < RINGS * 3; q++) D[q] -= C[q];
    for (let k = CAP + 1; k < CAP + OUT - 1; k++) for (let e = 0; e < 3; e++) T[k * 3 + e] = lerp(T[k * 3 + e], (C[k * 3 + 3 + e] - C[k * 3 - 3 + e]) * 5.33, SOFT[k]);   // 5.33: halka aralığından omurga adımına
    for (let q = 0; q < RINGS * 3; q += 3) { const l = 1 / (Math.hypot(T[q], T[q + 1], T[q + 2]) || 1); T[q] *= l; T[q + 1] *= l; T[q + 2] *= l; }
    // eğrilik: iç bükeydeki örgünün üst üste binmesini önlemek için (birim: 1 / dönüş yarıçapı)
    for (let k = 0; k < RINGS; k++) for (let e = 0; e < 3; e++) KV[k * 3 + e] = 0;
    for (let k = CAP + 1; k < CAP + OUT - 1; k++) {
      const a = (k - 1) * 3, b = (k + 1) * 3, ds = Math.max(0.012, Math.hypot(C[b] - C[a], C[b + 1] - C[a + 1], C[b + 2] - C[a + 2]));
      for (let e = 0; e < 3; e++) KV[k * 3 + e] = (T[b + e] - T[a + e]) / ds;
    }
    for (let it = 0; it < 3; it++) for (let e = 0; e < 3; e++) { let p = KV[CAP * 3 + e]; for (let k = CAP + 1; k < CAP + OUT - 1; k++) { const q = k * 3 + e, v = KV[q]; KV[q] = (p + 2 * v + KV[q + 3]) / 4; p = v; } }

    // yan ekseni yüzden iki uca taşı ki yüz hiç burulmasın
    const mid = CAP + Math.round(FACE_T / (N - 1) * (OUT - 1));
    const carry = (k, x, y, z) => {
      const q = k * 3, d = x * T[q] + y * T[q + 1] + z * T[q + 2]; x -= d * T[q]; y -= d * T[q + 1]; z -= d * T[q + 2];
      const l = 1 / (Math.hypot(x, y, z) || 1); S[q] = x * l; S[q + 1] = y * l; S[q + 2] = z * l;
    };
    carry(mid, side.x, side.y, side.z);
    for (let k = mid + 1; k < RINGS; k++) carry(k, S[k * 3 - 3], S[k * 3 - 2], S[k * 3 - 1]);
    for (let k = mid - 1; k >= 0; k--) carry(k, S[k * 3 + 3], S[k * 3 + 4], S[k * 3 + 5]);

    if (Math.abs(twist) > 0.004) for (let k = 0; k < RINGS; k++) {          // omzunun üstünden bakış: boğaz bileğin üstünde burulur
      const q = k * 3, w = twist * smooth(2.3, 4.75, ring.t[k]); if (Math.abs(w) < 1e-4) continue; const c = Math.cos(w), s = Math.sin(w), x = S[q], y = S[q + 1], z = S[q + 2];
      S[q] = x * c + (T[q + 1] * z - T[q + 2] * y) * s; S[q + 1] = y * c + (T[q + 2] * x - T[q] * z) * s; S[q + 2] = z * c + (T[q] * y - T[q + 1] * x) * s;
    }

    for (let k = 0; k < RINGS; k++) {
      const q = k * 3, t = ring.t[k], kind = ring.kind[k], a = ring.a[k], i0 = ring.i0[k];
      const sx = S[q], sy = S[q + 1], sz = S[q + 2], tx = T[q], ty = T[q + 1], tz = T[q + 2];
      const nx = sy * tz - sz * ty, ny = sz * tx - sx * tz, nz = sx * ty - sy * tx;
      let r = at4(radii, k, i0, ring.w), along = 0;
      const cuffK = smooth(5.2, 5.9, t); r *= lerp(1, shape.cuff, cuffK);
      if (t > CUFF_T) r += 0.012 * smooth(CUFF_T - 0.05, CUFF_T + 0.22, t);
      if (kind === 1) { along = -Math.cos(a) * r; r *= Math.sin(a); }
      else if (kind === 2) { const m = 0.02; along = Math.sin(a) * m; r += (Math.cos(a) - 1) * m; }
      else if (kind === 3) r = (r - 0.04) * (a < 0.99 ? 1 - 0.25 * a : 0);
      const cr = Math.max(0, at4(crush, k, i0, ring.w)), bare = kind === 0 ? 1 : 0;
      const faceK = 1 - 0.8 * smooth(3.7, 4.1, t) * (1 - smooth(5.2, 5.4, t));      // yüz bölgesi az kırışır
      const fold = bare * faceK * (cr * 0.045 + wet * 0.0075 * smooth(2.6, 3.4, t)), band = bare * Math.exp(-Math.pow((t - BAND_T) / 0.3, 2)) * 0.012;
      const heel = bare * Math.exp(-Math.pow((t - 1.95) / 0.55, 2)) * 0.03;
      const cx = C[q] + tx * along, cy = C[q + 1] + ty * along, cz = C[q + 2] + tz * along;
      for (let j = 0; j < W1; j++) {
        const c = cosT[j], s = sinT[j];
        let rr = r - band;
        if (fold > 1e-4) rr += fold * Math.sin(t * 8 + s * 1.3 + 0.8 * Math.sin(c * 2 + t * 2));
        if (c < 0) rr += heel * c * c;
        const i = (k * W1 + j) * 3, a1 = rr * c, a2 = rr * s * 1.04;
        let ox = nx * a1 + sx * a2, oy = ny * a1 + sy * a2, oz = nz * a1 + sz * a2;
        const dl = Math.hypot(D[q], D[q + 1], D[q + 2]);
        if (dl > 1e-4) { const h = smooth(0, 1, (ox * D[q] + oy * D[q + 1] + oz * D[q + 2]) / (dl * rr)); ox += D[q] * h; oy += D[q + 1] * h; oz += D[q + 2] * h; }
        const b = ox * KV[q] + oy * KV[q + 1] + oz * KV[q + 2];  // 1'i geçerse yüzey kendi içine katlanır
        bend[k * W1 + j] = b;
        if (b > 0.5) { const f = (0.5 + 0.4 * (1 - Math.exp((0.5 - b) / 0.4)) - b) / (KV[q] ** 2 + KV[q + 1] ** 2 + KV[q + 2] ** 2); ox += KV[q] * f; oy += KV[q + 1] * f; oz += KV[q + 2] * f; }
        let x = cx + ox, y = cy + oy, z = cz + oz;
        if (shape.flat > 0.001) { y = lerp(y, y * 0.42, shape.flat); x += sx * a2 * 0.18 * shape.flat; }
        const fy = groundedNow ? floorY + slope(x, z) : 0; if (groundedNow && y < fy) { const sink = fy - y; y = fy; x += (x - cx) * sink * 1.2; z += (z - cz) * sink * 0.6; }
        pos[i] = x; pos[i + 1] = y; pos[i + 2] = z;
      }
    }
    relax();
    for (let k = 0; k < RINGS; k++) {
      const a = Math.max(0, k - 1) * W1, b = Math.min(RINGS - 1, k + 1) * W1;
      for (let j = 0; j < W1; j++) {
        const l = j === 0 ? SEG - 1 : j - 1, rj = j === SEG ? 1 : j + 1, i = (k * W1 + j) * 3;
        const p = (a + j) * 3, q = (b + j) * 3, m = (k * W1 + l) * 3, n = (k * W1 + rj) * 3;
        const ax = pos[q] - pos[p], ay = pos[q + 1] - pos[p + 1], az = pos[q + 2] - pos[p + 2], bbx = pos[n] - pos[m], bby = pos[n + 1] - pos[m + 1], bbz = pos[n + 2] - pos[m + 2];
        let x = bby * az - bbz * ay, y = bbz * ax - bbx * az, z = bbx * ay - bby * ax; const len = Math.hypot(x, y, z);
        if (len < 1e-9) { const s = k === 0 ? -1 : 1; x = T[k * 3] * s; y = T[k * 3 + 1] * s; z = T[k * 3 + 2] * s; } else { x /= len; y /= len; z /= len; }
        nor[i] = x; nor[i + 1] = y; nor[i + 2] = z;
      }
    }
    aPos.needsUpdate = aNor.needsUpdate = true;
  }

  function drawFace(dt) {
    const target = FACES[expr] || FACES.neutral;
    for (let i = 0; i < target.length; i++) face[i] = damp(face[i], target[i], 16, dt);
    let [open, low, tilt, pupil, smile, mo, mw, brow] = face;
    blink -= dt; if (blink < -0.14) blink = 1.6 + Math.random() * 3.2;
    const bl = blink < 0 ? Math.abs(blink + 0.07) / 0.07 : 1;
    const speed = Math.max(0, open * bl), swirl = expr === 'dizzy';
    for (const e of eyes) {
      frameAt(e.g, FACE_T, e.sgn * 0.083, 0, 0.012, 0.6);
      const wide = 1 + 0.12 * smooth(0.9, 1, open); e.g.scale.set(wide, wide * (0.94 + 0.06 * bl), 1);
      e.pup.rotation.set(swirl ? Math.sin(time * 9 + e.sgn) * 0.5 : -look.y * 0.55, swirl ? Math.cos(time * 9 + e.sgn) * 0.5 : look.x * 0.6 - e.sgn * 0.12, 0);
      e.iris.scale.set(pupil, pupil, 1);
      e.lids.rotation.z = tilt * e.sgn;
      e.up.rotation.x = -speed * 1.25; e.lo.rotation.x = Math.PI + low * bl * 1.25;
      e.g.updateMatrixWorld(true); const i = e.sgn > 0 ? 1 : 0;
      iBall.setMatrixAt(i, e.ball.matrixWorld); iPupil.setMatrixAt(i, e.iris.matrixWorld); iGlint.setMatrixAt(i, e.glint.matrixWorld); iLid.setMatrixAt(i * 2, e.up.matrixWorld); iLid.setMatrixAt(i * 2 + 1, e.lo.matrixWorld);
    }
    iBall.instanceMatrix.needsUpdate = iPupil.instanceMatrix.needsUpdate = iGlint.instanceMatrix.needsUpdate = iLid.instanceMatrix.needsUpdate = true;
    const mouthP = mouth.p, mouthC = mouth.c;
    for (const b of brows) {
      const p = b.y.pts;
      for (let i = 0; i < 12; i++) {
        const u = i / 11 * 2 - 1;
        p[i * 2] = b.sgn * 0.09 + u * 0.05; p[i * 2 + 1] = 0.098 + brow * 0.022 - 0.012 * u * u + u * b.sgn * tilt * 0.045;
      }
      b.y.commit(FACE_T);
    }
    // ağız: üst ve alt eğri arasını doldur, çevresine iplik geçir
    const chatter = expr === 'scream' || expr === 'scared' ? 1 + 0.12 * Math.sin(time * 38) : 1, op = Math.max(0, mo) * chatter;
    const top = (x) => smile * 0.034 * (x * x - 0.45) + op * 0.03 * Math.sqrt(Math.max(0, 1 - x * x));
    const bot = (x) => smile * 0.034 * (x * x - 0.45) - op * 0.095 * Math.sqrt(Math.max(0, 1 - x * x)) * (0.75 + 0.25 * smile);
    for (let i = 0; i <= MX; i++) {
      const x = Math.cos((1 - i / MX) * Math.PI), a = top(x), b = bot(x);
      for (let j = 0; j <= MY; j++) {
        const v = j / MY, y = lerp(b, a, v), k = (i * (MY + 1) + j) * 3;
        surf(MOUTH_T, x * mw, y, 0.0035 + fur.value, tmpA); mouthP[k] = tmpA.x; mouthP[k + 1] = tmpA.y; mouthP[k + 2] = tmpA.z;
        const tongue = 1 - smooth(0.32, 0.46, v + 0.35 * x * x);
        mouthC[k] = lerp(0.1, 0.85, tongue); mouthC[k + 1] = lerp(0.012, 0.13, tongue); mouthC[k + 2] = lerp(0.015, 0.14, tongue);
      }
    }
    for (let i = 0; i < ML; i++) {
      const a = i / ML * TAU, x = Math.cos(a), s = Math.sin(a); lip.pts[i * 2] = x * mw; lip.pts[i * 2 + 1] = (s >= 0 ? top(x) : bot(x)) + s * 0.004;
    }
    lip.commit(MOUTH_T);
  }

  function drawBand(dt) {
    for (const h of hoops) {
      const k = CAP + Math.round(h.t / (N - 1) * (OUT - 1)), q = k * 3, tx = T[q], ty = T[q + 1], tz = T[q + 2], bandP = h.pt.p, soft = h.kind === 'boa' || h.kind === 'kürk';
      for (let i = 0; i < h.bs; i++) for (let e = 0; e < 3; e++) { hoopP[i * 3 + e] = pos[(k * W1 + i) * 3 + e]; hoopN[i * 3 + e] = nor[(k * W1 + i) * 3 + e]; }
      for (const A of [hoopP, hoopN]) for (let it = 0; it < 6; it++) for (let e = 0; e < 3; e++) { const f0 = A[e]; let p = A[(SEG - 1) * 3 + e]; for (let i = 0; i < SEG; i++) { const v = A[i * 3 + e]; A[i * 3 + e] = (p + 2 * v + (i < SEG - 1 ? A[i * 3 + 3 + e] : f0)) / 4; p = v; } }
      for (let i = 0; i < h.bs; i++) {
        const p = i * 3, nl = 1 / (Math.hypot(hoopN[p], hoopN[p + 1], hoopN[p + 2]) || 1), nx = hoopN[p] * nl, ny = hoopN[p + 1] * nl, nz = hoopN[p + 2] * nl;
        const f = soft ? 1 + 0.28 * Math.sin(i * 1.57) + 0.12 * Math.sin(i * 2.7) : h.kind === 'atki' ? 1 + 0.07 * Math.sin(i * 2.4) : 1;
        for (let a = 0; a < h.ba; a++) {
          const g = a / h.ba * TAU, u = Math.cos(g) * h.thick * f + h.thick * 0.35 + 0.004, w = Math.sin(g) * h.high * f, m = (i * h.ba + a) * 3;
          bandP[m] = hoopP[p] + nx * u + tx * w; bandP[m + 1] = hoopP[p + 1] + ny * u + ty * w; bandP[m + 2] = hoopP[p + 2] + nz * u + tz * w;
        }
      }
    }
    const k = CAP + Math.round(BAND_T / (N - 1) * (OUT - 1));
    // düğüm halka üstünde eşin olduğu yana kayar
    tmpA.set(0, 0, -0.3); if (lpull.lengthSq() > 1e-5) { tmpB.copy(lpull).normalize(); tmpC.set(T[k * 3], T[k * 3 + 1], T[k * 3 + 2]); tmpA.add(tmpB).addScaledVector(tmpC, -tmpB.dot(tmpC)); } tmpA.normalize();   // eş tam yukarıdaysa arkadan çıkar
    knotDir.lerp(tmpA, 1 - Math.exp(-10 * dt));
    let best = 0, bd = -9; for (let j = 0; j < SEG; j++) { const p = (k * W1 + j) * 3, d = nor[p] * knotDir.x + nor[p + 1] * knotDir.y + nor[p + 2] * knotDir.z; if (d > bd) { bd = d; best = j; } }
    const p = (k * W1 + best) * 3; tmpB.set(pos[p] + nor[p] * 0.03, pos[p + 1] + nor[p + 1] * 0.03, pos[p + 2] + nor[p + 2] * 0.03);
    if (first) link.position.copy(tmpB); else link.position.lerp(tmpB, 1 - Math.exp(-30 * dt));
    link.quaternion.setFromUnitVectors(tmpC.set(0, 0, 1), tmpA.set(nor[p], nor[p + 1], nor[p + 2]).normalize());
    for (const a of rigid) {
      if (a.link) { a.f.position.copy(link.position); a.f.quaternion.copy(link.quaternion); } else frameAt(a.f, a.t > 5.7 ? a.t - clamp(1 - shape.cuff, 0, 0.55) : a.t, a.x, a.y, a.h, a.flat || 0);
      a.f.updateMatrix(); const M = a.f.matrix.elements;
      for (const x of a.pcs) for (let i = 0; i < x.count * 3; i += 3) {
        const X0 = x.src[i], Y0 = x.src[i + 1], Z0 = x.src[i + 2];
        x.p[i] = M[0] * X0 + M[4] * Y0 + M[8] * Z0 + M[12]; x.p[i + 1] = M[1] * X0 + M[5] * Y0 + M[9] * Z0 + M[13]; x.p[i + 2] = M[2] * X0 + M[6] * Y0 + M[10] * Z0 + M[14];
      }
    }
    dynG.attributes.position.needsUpdate = dynG.attributes.color.needsUpdate = true; dynG.computeVertexNormals();
  }

  let twist = 0, twistV = 0;
  let brace = false, hasReach = false, vPrev = 0, catchA = 0, relT = 9, held = false; const lreach = new V3(), holdN = new V3(), relDir = new V3();
  // Eğimli zemin: gövdenin altındaki düzlemin (x, z) noktasındaki yüksekliği. 0.3: oyunun çarpışma küresi.
  const gn = new V3(0, 1, 0), gnT = new V3();
  function slope(x, z) { return clamp(0.3 - (0.3 + gn.x * x + gn.z * z) / gn.y, -0.5, 0.5); }

  // Lastiğin izleyeceği yol: düğümden başlar, gövdenin dışından dolanır. hedef ve dönen noktalar dünya ekseninde, sayıları hep 5.
  const rA = new V3(), rB = new V3(), rD = new V3();
  function route(target, out = []) {
    inv.copy(group.matrixWorld).invert(); rB.copy(target).applyMatrix4(inv); const K = link.position, kb = CAP + Math.round(BAND_T / (N - 1) * (OUT - 1)), q0 = kb * 3;
    const upw = (rB.x - K.x) * T[q0] + (rB.y - K.y) * T[q0 + 1] + (rB.z - K.z) * T[q0 + 2] > 0, L = upw ? [3.5, 4.3, 5.1, 5.95] : [2.3, 1.6, 0.9, 0.1]; let s0 = 0;
    (out[0] ||= new V3()).copy(K).applyMatrix4(group.matrixWorld);
    for (let n = 0; n < 4; n++) {
      const k = CAP + Math.round(L[n] / (N - 1) * (OUT - 1)), q = k * 3, tx = T[q], ty = T[q + 1], tz = T[q + 2];
      const den = (rB.x - K.x) * tx + (rB.y - K.y) * ty + (rB.z - K.z) * tz, num = (C[q] - K.x) * tx + (C[q + 1] - K.y) * ty + (C[q + 2] - K.z) * tz;
      const raw = num * den > 0 ? num / den : 0; s0 = Math.max(s0, Math.min(raw, 0.9)); rA.lerpVectors(K, rB, s0);
      if (raw > 0 && raw <= 1) {
        rD.set(rA.x - C[q], rA.y - C[q + 1], rA.z - C[q + 2]); rD.addScaledVector(tmpC.set(tx, ty, tz), -rD.dot(tmpC));
        const R = at4(radii, k, ring.i0[k], ring.w) * lerp(1, shape.cuff, smooth(5.2, 5.9, L[n])) + 0.085, l = rD.length();
        if (l < R) { // eksene yakınsa düğümün durduğu yandan çık
          tmpB.set(K.x - C[q0], K.y - C[q0 + 1], K.z - C[q0 + 2]); tmpB.addScaledVector(tmpC, -tmpB.dot(tmpC)).normalize();
          rD.addScaledVector(tmpB, 0.06).normalize(); rA.set(C[q], C[q + 1], C[q + 2]).addScaledVector(rD, R).addScaledVector(tmpC, 0);
        }
      }
      (out[n + 1] ||= new V3()).copy(rA).applyMatrix4(group.matrixWorld);
    }
    out.length = 5; return out;
  }
  function update(dt, state = {}) {
    dt = clamp(dt, 0, 0.1); time += dt;
    const next = POSES[state.anim] ? state.anim : 'idle';
    if (next !== anim) { if (anim) { from.set(PT); acc0 = 1; blendT = 0; } anim = next; at = 0; if (anim === 'launch') launchSpin = 0; if (anim === 'land' && wet > 0.35) for (let i = 0; i < 12; i++) drip((Math.random() - 0.5) * 3, 1 + Math.random() * 1.5, (Math.random() - 0.5) * 3); } else at += dt;
    wet = damp(wet, clamp(state.wet || 0, 0, 1), 6, dt); if (first) wet = clamp(state.wet || 0, 0, 1);
    groundedNow = state.grounded !== undefined ? !!state.grounded : ['idle', 'move', 'land', 'win', 'lose'].includes(anim);
    if (anim === 'win') groundedNow = true;
    floorY = !groundedNow ? -0.6 : first ? 0.004 : Math.min(0.004, floorY + dt * 6);   // yere değince taban bir anda ezilmez

    group.updateWorldMatrix(true, false); inv.copy(group.matrixWorld).invert(); const sc = Math.cbrt(Math.abs(group.matrixWorld.determinant())) || 1;
    nmat.setFromMatrix4(inv);
    if (state.velocity) lv.copy(state.velocity).applyMatrix3(nmat); else lv.set(0, 0, 0);
    if (state.pull) { lpull.copy(state.pull); tension = clamp(lpull.length(), 0, 1); lpull.applyMatrix3(nmat); if (tension > 0) lpull.setLength(tension); } else { lpull.set(0, 0, 0); tension = 0; }
    hasGrip = !!state.grip; brace = false; if (hasGrip) { lgrip.copy(state.grip).applyMatrix4(inv); if (groundedNow && lgrip.y < 0.35) { hasGrip = false; brace = true; } }
    gnT.set(0, 1, 0); if (state.normal && groundedNow) { const g = state.normal; if (Array.isArray(g)) gnT.fromArray(g); else gnT.copy(g); gnT.applyMatrix3(nmat).normalize(); if (!(gnT.y > 0.6)) gnT.set(0, 1, 0); }
    if (first) gn.copy(gnT); else gn.lerp(gnT, 1 - Math.exp(-14 * dt)).normalize();
    const sp = Math.hypot(lv.x, lv.z);
    if (anim === 'move') phase = (phase + dt * sp / lerp(0.42, 1.25, smooth(1, 5, sp))) % 1; else phase = 0;
    launchSpin += dt * lerp(9, 4, wet) * Math.exp(-at * 0.8);

    hasReach = !!state.reach; if (hasReach) { if (Array.isArray(state.reach)) lreach.fromArray(state.reach); else lreach.copy(state.reach); lreach.applyMatrix4(inv); } else lreach.set(0, 1.1, 0.35);
    { const hn = state.hold && state.hold.n; if (hn && (anim === 'hang') && state.hold.kind !== 'rope') { if (Array.isArray(hn)) holdN.fromArray(hn); else holdN.copy(hn); holdN.applyMatrix3(nmat); holdN.y = 0; if (holdN.lengthSq() > 1e-4) holdN.normalize(); } else holdN.set(0, 0, 0); }
    { const now = hasGrip && (anim === 'hang' || anim === 'grab' || anim === 'stretch'), v = lv.length();                   // yakalama ve bırakma anını kendisi anlar
      if (now && !held) catchA = first ? 0 : clamp(0.1 + vPrev * 0.022, 0.1, 0.32) * (1 + 0.25 * wet);
      if (!now && held && !first) { relT = 0; relDir.copy(lv); if (relDir.lengthSq() < 0.04) relDir.set(0, 0.6, 0.4); relDir.normalize(); } else relT += dt;
      held = now; vPrev = now ? v : Math.max(v, vPrev * Math.exp(-dt * 12)); }

    want.cuff = 1; want.flat = 0; want.puff = 1 + 0.035 * (1 - wet); sideT.set(1, 0, 0);
    POSES[anim]();
    if (relT < 0.4 && !held && !brace) { const k = Math.sin(Math.min(1, relT / 0.12) * Math.PI / 2) * Math.exp(-relT * 8); want.cuff = Math.max(want.cuff, 1 + 0.4 * k); for (let i = 4; i < N; i++) { const w = (i - 3) / 3 * 0.12 * k; P[i * 3] -= relDir.x * w; P[i * 3 + 1] -= relDir.y * w * 0.5; P[i * 3 + 2] -= relDir.z * w; } }   // bırakınca ağız pat diye açılır
    if (anim !== 'launch') { tmpA.set(P[18] - P[9], P[19] - P[10], P[20] - P[11]); if (tmpA.lengthSq() > 1e-6) sideT.set(1, 0, 0).applyQuaternion(tmpQ.setFromUnitVectors(up, tmpA.normalize())); }
    if (groundedNow) { const hh = slope(P[6], P[8]); for (let i = 0; i < N; i++) P[i * 3 + 1] += i < 2 ? slope(P[i * 3], P[i * 3 + 2]) : hh; }
    if (acc0 === 1 && !blendT) { let far = 0; for (let i = 0; i < N; i++) far = Math.max(far, Math.hypot(P[i * 3] - from[i * 3], P[i * 3 + 1] - from[i * 3 + 1], P[i * 3 + 2] - from[i * 3 + 2])); blendT = clamp(far * 0.28, 0.1, 0.24); }
    acc0 = Math.max(0, acc0 - dt / (blendT || 0.1)); if (acc0 > 0) { const k = acc0 * acc0 * (3 - 2 * acc0); const kg = anim === 'hang' && hasGrip ? Math.min(k, smooth(0.08, 0, at)) : k; for (let i = 0; i < N * 3; i++) P[i] = lerp(P[i], from[i], lerp(k, kg, clamp((i / 3 | 0) - 3, 0, 3) / 3)); }   // yakalayan ağız hemen yerine oturur
    PT.set(P);
    for (const k in want) shape[k] = first ? want[k] : damp(shape[k], want[k], k === 'flat' ? 10 : 16, dt);
    if (first) side.copy(sideT); else side.lerp(sideT, 1 - Math.exp(-(anim === 'launch' ? 60 : 14) * dt)); if (side.lengthSq() < 0.01) side.copy(sideT); side.normalize();

    // yay takibi dünya ekseninde: gövde savrulur, ayak ve tutunan uç yerinde kalır
    const m = group.matrixWorld.elements; let jumpD = 0;
    for (let i = 0; i < N; i++) {
      const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
      for (let e = 0; e < 3; e++) { const w = m[e] * x + m[4 + e] * y + m[8 + e] * z + m[12 + e]; jumpD = Math.max(jumpD, Math.abs(w - WT[i * 3 + e])); TW_[i * 3 + e] = w; }
    }
    const reset = first || jumpD > 2.5 * sc || dt === 0;
    const gripHold = shape.cuff < 0.8 || anim === 'hang' && hasGrip;
    const steps = Math.max(1, Math.ceil(dt / 0.006)), h = dt / steps, z = lerp(0.42, 0.62, wet);
    for (let i = 0; i < N; i++) {
      let w = i < 3 ? 60 : [30, 24, 20, 17][i - 3]; w *= 1 - 0.28 * wet * (i > 2 ? 1 : 0); let zeta = i < 3 ? 0.95 : z;
      if (gripHold) { w = i === 6 ? 80 : i > 2 ? 22 + i * 3 : 15; zeta = i === 6 ? 1 : i > 2 ? 0.6 : 0.4; }
      if (anim === 'launch') { w = 45; zeta = 0.8; }
      omega[i] = w = reset || (gripHold && i === 6) ? w : damp(omega[i], w, 16, dt);
      { const l = i < 3 && !gripHold ? 0.12 : 0.34; limit[i] = l > limit[i] ? l : damp(limit[i], l, 9, dt); }
      for (let e = 0; e < 3; e++) {
        const q = i * 3 + e, tgt = TW_[q];
        if (reset) { X[q] = tgt; VX[q] = 0; WT[q] = tgt; continue; }
        const tv = (tgt - WT[q]) / dt; let x = X[q], v = VX[q];
        for (let s = 0; s < steps; s++) { const g = WT[q] + tv * h * (s + 1); v += (w * w * (g - x) - 2 * zeta * w * (v - tv)) * h / (1 + 2 * zeta * w * h); x += v * h; }
        const lim = limit[i] * sc; if (x - tgt > lim) { x = tgt + lim; v = tv; } else if (tgt - x > lim) { x = tgt - lim; v = tv; }
        X[q] = x; VX[q] = v; WT[q] = tgt;
      }
    }
    // eşyaya ve öteki çoraba girme: oyunun verdiği uzaklık sorgusuyla düğümleri dışarı it
    if (state.collide && !reset) for (let i = gripHold ? 4 : N - 1; i >= 0; i--) for (let it = 0; it < 2; it++) {
      const q = i * 3, d = state.collide(X[q], X[q + 1], X[q + 2], REST_R[i] * (i < 3 ? 0.88 : 0.95) * sc); if (!d) break;
      const l = Math.hypot(d[0], d[1], d[2]); if (!(l > 1e-6)) break; const g = Math.min(1, 0.25 * sc / l), vn = (VX[q] * d[0] + VX[q + 1] * d[1] + VX[q + 2] * d[2]) / (l * l);
      for (let e = 0; e < 3; e++) { X[q + e] += d[e] * g; if (vn < 0) VX[q + e] -= d[e] * vn; }
    }
    const n = inv.elements;
    for (let i = 0; i < N; i++) { const x = X[i * 3], y = X[i * 3 + 1], zz = X[i * 3 + 2]; for (let e = 0; e < 3; e++) cur[i * 3 + e] = n[e] * x + n[4 + e] * y + n[8 + e] * zz + n[12 + e]; }

    { // yüzü state.faceTo noktasına çevir (en çok 166 derece)
      let h = 0; if (state.faceTo && anim !== 'launch' && anim !== 'win' && anim !== 'lose') {
        if (Array.isArray(state.faceTo)) tmpA.fromArray(state.faceTo); else tmpA.copy(state.faceTo); tmpA.applyMatrix4(inv);
        const x = tmpA.x - cur[15], z = tmpA.z - cur[17], l = Math.hypot(x, z); h = Math.atan2(x, z);
        if (Math.abs(h) > 2.7 && h * twist < 0) h += h < 0 ? TAU : -TAU;                                              // tam arkadayken yön değiştirip durmasın
        h = clamp(h, -2.9, 2.9) * smooth(0.15, 0.6, l) * clamp((cur[19] - cur[10]) * 4, 0, 1);
      }
      if (first) twist = h; else { twistV += ((h - twist) * 90 - twistV * 17) * dt / (1 + 17 * dt); twist += twistV * dt; }
    }
    openFoot(); openAnkle(); skin();

    // bakış
    if (state.look) {
      lookT.copy(state.look).applyMatrix4(inv); const k = (CAP + Math.round(FACE_T / 6 * (OUT - 1))) * 3;
      tmpA.set(lookT.x - C[k], lookT.y - C[k + 1], lookT.z - C[k + 2]).normalize();
      lookT.set(clamp(tmpA.x * 1.2, -1, 1), clamp(tmpA.y * 1.2, -1, 1), 0); if (tmpA.z < 0 && Math.abs(tmpA.x) < 0.5) lookT.x = tmpA.x < 0 ? -1 : 1;
    } else if (anim === 'idle') lookT.set(Math.sin(time * 0.6) > 0.4 ? 0.7 : Math.sin(time * 0.43) > 0.6 ? -0.7 : 0, Math.sin(time * 0.31) * 0.2, 0);
    else if (anim === 'reach') lookT.set(clamp(lreach.x, -1, 1), clamp(lreach.y - 0.5, -0.6, 1), 0); else if (anim === 'fall') lookT.set(0, -0.8, 0); else if (anim === 'jump' || anim === 'hang') lookT.set(0, 0.7, 0); else lookT.set(0, 0, 0);
    look.lerp(lookT, 1 - Math.exp(-11 * dt));

    expr = state.expression && state.expression !== 'normal' ? state.expression : (anim === 'idle' && wet < 0.6 && o.yuz ? o.yuz : anim === 'idle' && wet > 0.6 ? 'sad' : (anim === 'hang' || anim === 'grab') && tension > 0.45 ? 'effort' : anim === 'hang' && at < 0.45 && catchA > 0.2 ? 'scared' : anim === 'launch' && at > 0.9 ? 'dizzy' : anim === 'lose' && at > 1 ? 'dizzy' : AUTO_FACE[anim]);
    drawFace(first ? 1 : dt); drawBand(dt);
    surf(5.98, 0, 0, 0, hand.position); { const k = (CAP + OUT - 1) * 3; hand.position.set(C[k], C[k + 1], C[k + 2]); }

    // ıslak / kuru görünüm
    knit.color.setScalar(lerp(1, 0.5, wet)); knit.roughness = lerp(0.95, 0.38, wet); knit.sheen = 0.28 * (1 - wet); knit.normalScale.setScalar(lerp(0.9, 0.55, wet)); matLid.color.copy(lidColor).multiplyScalar(lerp(1, 0.55, wet));
    if (furMesh) { fur.value = 0.0135 * (1 - smooth(0, 0.6, wet)); furMesh.visible = fur.value > 0.0015; furMat.color.setScalar(lerp(1, 0.6, wet)); }

    // damla
    if (wet > 0.25) { dropClock += dt * wet * (sp > 1 || anim === 'launch' ? 16 : 5); while (dropClock > 1) { dropClock -= 1; drip(0, 0, 0); } }
    for (let i = 0; i < DN; i++) {
      const d = drops[i]; if (d.life > 0) { d.life -= dt; d.v.y -= 7 * sc * dt; d.p.addScaledVector(d.v, dt); }
      tmpA.copy(d.p).applyMatrix4(inv); if (groundedNow && tmpA.y < 0) d.life = 0;
      const s = d.life > 0 ? 1 : 0; tmpM.makeScale(s, s * 1.5, s).setPosition(tmpA); dropMesh.setMatrixAt(i, tmpM);
    }
    dropMesh.instanceMatrix.needsUpdate = true;
    first = false;
  }
  const TW_ = new Float32Array(N * 3);

  update(0, {}); first = true;
  return { group, update, anchors: { link, hand, route }, options: o, get anim() { return anim; }, dispose() { group.removeFromParent(); for (const t of trash) t.dispose(); } };
}

// ================================================================= takılar
// Her takı yüzeydeki bir noktaya oturur: t omurga (4.95 göz, 4.2 ağız, 6 lastik ağzı), x yana, y yukarı, h dışarı.
// Parça ekseni: +Z yüzeyden dışarı, +Y lastiğe doğru, +X çorabın solu.
function buildAccessories(THREE, o, mir) {
  const out = [], e = new THREE.Euler(), q = new THREE.Quaternion(), m = new THREE.Matrix4(), PI = Math.PI;
  function at(t, x, y, h, fn, extra) {
    const pieces = []; out.push({ t, x: x * mir, y, h, pieces, ...extra });
    fn((g, color, p = [0, 0, 0], r = [0, 0, 0], s = 1, rough = 0.6, metal = 0) => {
      const sc = Array.isArray(s) ? s : [s, s, s];
      g.applyMatrix4(m.compose(new THREE.Vector3(...p), q.setFromEuler(e.set(...r)), new THREE.Vector3(...sc)));
      if (mir < 0) g.scale(-1, 1, 1);
      pieces.push({ g, color, rough, metal });
    });
  }
  const ball = (r, a = 16, b = 10) => new THREE.SphereGeometry(r, a, b), cyl = (a, b, h, n = 24) => new THREE.CylinderGeometry(a, b, h, n), cone = (r, h, n = 16) => new THREE.ConeGeometry(r, h, n), tor = (r, w, n = 28, arc = TAU) => new THREE.TorusGeometry(r, w, 8, n, arc);
  const tube = (pts, r, n = 16, taper = 0) => {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), g = new THREE.TubeGeometry(c, n, r, 8), p = g.attributes.position, v = new THREE.Vector3(), w = new THREE.Vector3();
    if (taper) for (let i = 0; i < p.count; i++) { const u = Math.floor(i / 9) / n; c.getPointAt(u, w); v.fromBufferAttribute(p, i).sub(w).multiplyScalar(1 - taper * u).add(w); p.setXYZ(i, v.x, v.y, v.z); }
    return g;
  };
  const extr = (pts, d) => { const sh = new THREE.Shape(); pts.forEach((p, i) => (i ? sh.lineTo(...p) : sh.moveTo(...p))); return new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: d * 0.35, bevelThickness: d * 0.35, bevelSegments: 2 }); };
  const star = (R, r) => Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU + PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; });

  at(0, 0, 0, 0, (a) => { const c = o.band || (mir > 0 ? '#ff8a2a' : '#ff4f8b'); a(new THREE.TorusKnotGeometry(0.02, 0.0115, 32, 6, 2, 3), c, [0, 0, 0], [0, 0, 0], 1, 0.35); }, { link: true });

  // Baş takıları lastiğin yan kenarına oturur, ağız tutunmak için açık kalır.
  const rim = (x, fn) => at(5.86, x, 0, 0, fn), S = 1;
  const KINDS = {
    etiket() { at(5.6, 0.22, -0.02, 0.004, (a) => { a(new THREE.BoxGeometry(0.075, 0.095, 0.006), '#fffaf0', [0, 0, 0.004], [0, 0, 0.06]); a(new THREE.BoxGeometry(0.05, 0.008, 0.003), '#c8323c', [0, 0.018, 0.009], [0, 0, 0.06]); a(new THREE.BoxGeometry(0.036, 0.007, 0.003), '#8a8078', [0, -0.004, 0.009], [0, 0, 0.06]); a(new THREE.BoxGeometry(0.044, 0.007, 0.003), '#8a8078', [0, -0.022, 0.009], [0, 0, 0.06]); }, { flat: 0 }); },
    silindir() { rim(0.2, (a) => { const p = [0, 0.05, -0.05], r = [-0.38, 0, 0]; const up = (y) => [0, 0.05 + y * Math.cos(0.38), -0.05 - y * Math.sin(0.38)]; a(cyl(0.125, 0.125, 0.014, 32), '#23202a', p, r, 1, 0.45); a(cyl(0.088, 0.076, 0.15, 32), '#23202a', up(0.08), r, 1, 0.45); a(cyl(0.0815, 0.0795, 0.034, 32), '#c8323c', up(0.026), r); }); },
    korsan() { at(5.75, 0, 0, 0.012, (a) => {
      const sh = new THREE.Shape(); sh.moveTo(-0.23, -0.05); sh.quadraticCurveTo(-0.16, 0.1, 0, 0.115); sh.quadraticCurveTo(0.16, 0.1, 0.23, -0.05); sh.quadraticCurveTo(0, 0.0, -0.23, -0.05);
      const g = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 3, curveSegments: 20 }), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, p.getZ(i) - x * x * 2.1); } a(g, '#28242e', [0, 0.02, 0], [-0.1, 0, 0], 1, 0.8);
      const edge = tube([[-0.225, -0.045, -0.085], [-0.15, 0.065, -0.022], [0, 0.118, 0.026], [0.15, 0.065, -0.022], [0.225, -0.045, -0.085]], 0.009, 28); a(edge, '#e8b83a', [0, 0.02, 0.0], [-0.1, 0, 0], 1, 0.35, 0.7);
      a(ball(0.03), '#f7f2e6', [0, 0.066, 0.026], [0, 0, 0], [1, 0.95, 0.5]); a(new THREE.BoxGeometry(0.026, 0.02, 0.018), '#f7f2e6', [0, 0.04, 0.028]);
      for (const s of [-1, 1]) { a(ball(0.008, 10, 8), '#28242e', [s * 0.011, 0.066, 0.041]); a(cyl(0.005, 0.005, 0.1, 8), '#f7f2e6', [0, 0.038, 0.022], [0, 0, s * 1.15]); }
    }); },
    kova() { rim(0.2, (a) => { const c = Math.cos(0.4), s = Math.sin(0.4), up = (y) => [0, 0.05 + y * c, -0.05 - y * s], r = [-0.4, 0, 0]; a(cyl(0.075, 0.1, 0.15, 28), '#3f8fb8', up(0.07), r, 1, 0.45); a(tor(0.101, 0.009, 32), '#67b4d8', up(0), [PI / 2 - 0.4, 0, 0], 1, 0.4); a(tor(0.09, 0.005, 24, PI), '#c8ccd0', up(0.07), [-0.4, 0, 0.3], 1, 0.3, 0.8); }); },
    taç() { rim(0.12, (a) => {
      const c = Math.cos(0.25), s = Math.sin(0.25), up = (x, y, z) => [x, 0.045 + y * c + z * s, -0.03 - y * s + z * c]; const gold = '#f2b92e';
      a(tor(0.085, 0.013, 32), gold, up(0, 0, 0), [PI / 2 - 0.25, 0, 0], 1, 0.28, 0.85); a(new THREE.CylinderGeometry(0.09, 0.083, 0.045, 32, 1, true), gold, up(0, 0.024, 0), [-0.25, 0, 0], 1, 0.28, 0.85);
      for (let i = 0; i < 7; i++) { const g = i / 7 * TAU, x = Math.sin(g) * 0.09, z = Math.cos(g) * 0.09; a(cone(0.022, 0.06, 10), gold, up(x, 0.07, z), [-0.25, 0, 0], 1, 0.28, 0.85); a(ball(0.011, 10, 8), i % 2 ? '#e0344a' : '#3aa0e8', up(x, 0.105, z), [0, 0, 0], 1, 0.15); }
    }); },
    kulak() { for (const s of [-1, 1]) at(5.75, s * 0.19, 0, 0.0, (a) => { a(ball(0.05), o.base, [0, 0.03, 0], [0, 0, 0], [1, 1, 0.6], 0.95); a(ball(0.034), '#5a3a22', [0, 0.03, 0.014], [0, 0, 0], [1, 1, 0.55], 0.95); }); },
    burun() { at(4.5, 0, 0, 0, (a) => { a(ball(0.07, 20, 14), new THREE.Color(o.base).multiplyScalar(0.75).getStyle(), [0, 0, 0], [0, 0, 0], [1.1, 0.62, 0.5], 0.95); a(ball(0.038), '#2c1e18', [0, 0.02, 0.024], [0, 0, 0], [1.1, 0.6, 0.5], 0.3); }); },
    mandalina() { rim(0.05, (a) => { a(ball(0.062, 22, 16), '#ff8a1e', [0, 0.062, -0.01], [0, 0, 0], [1, 0.9, 1], 0.45); a(cyl(0.005, 0.007, 0.025, 8), '#6a4a22', [0, 0.125, -0.01]); a(ball(0.026, 12, 8), '#3f9a3a', [0.026, 0.124, -0.01], [0, 0, -0.3], [1, 0.18, 0.5]); }); },
    gaga() { at(4.5, 0, 0, 0, (a) => { a(ball(0.075, 24, 14), '#ff9a1f', [0, 0.006, 0.03], [0.25, 0, 0], [1.05, 0.32, 1.15], 0.5); a(ball(0.062, 20, 12), '#e87a10', [0, -0.018, 0.02], [0.45, 0, 0], [1, 0.26, 1], 0.5); for (const s of [-1, 1]) a(ball(0.006, 8, 6), '#8a4408', [s * 0.02, 0.028, 0.055]); }); },
    perçem() { rim(0, (a) => { for (const s of [-1, 0, 1]) a(tube([[s * 0.012, 0, -0.02], [s * 0.03, 0.06, -0.02], [s * 0.075, 0.1 + (s ? 0 : 0.02), 0.01]], 0.012, 12, 0.85), o.base, [0, 0, 0], [0, 0, 0], 1, 0.9); }); },
    çiçek() { rim(0.13, (a) => { for (let i = 0; i < 7; i++) { const g = i / 7 * TAU; a(ball(0.032, 12, 8), '#ff6aa8', [Math.cos(g) * 0.038, 0.035 + Math.sin(g) * 0.038, 0.012], [0, 0, g], [1.1, 0.6, 0.4], 0.8); } a(ball(0.022, 12, 8), '#ffd23a', [0, 0.035, 0.024], [0, 0, 0], [1, 1, 0.7], 0.8); }); },
    diken() { const pts = [[5.3, 0.26, 0], [4.8, 0.3, 0], [4.8, -0.3, 0], [3.7, 0.12, 0], [3.7, -0.12, 0], [4.2, 0.24, 0], [4.2, -0.24, 0], [3.4, 0.28, 0], [3.4, -0.28, 0], [5.3, -0.26, 0], [4.4, 0.42, 0], [4.4, -0.42, 0], [3.8, 0.5, 0], [5, 0.55, 0], [1, 0.1, 0], [1, -0.1, 0]]; for (const [t, x, y] of pts) at(t, x, y, 0.002, (a) => { for (let i = 0; i < 3; i++) { const g = i / 3 * TAU + x * 9; a(cone(0.0045, 0.05, 5), '#fff6d8', [Math.cos(g) * 0.01, Math.sin(g) * 0.01, 0.018], [PI / 2 - Math.sin(g) * 0.5, 0, -Math.cos(g) * 0.5], 1, 0.6); } }); },
    kabuk() { rim(0.1, (a) => { const g = new THREE.SphereGeometry(0.1, 24, 10, 0, TAU, 0, 1.45), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (i >= p.count - 25) { const k = (i % 25) % 4 < 2 ? 0.016 : -0.012; p.setY(i, p.getY(i) + k); } a(g, '#fff4e2', [0, 0.0, -0.05], [-0.3, 0, 0], [1, 1.15, 1], 0.5); }); at(5.45, -0.1, 0, 0.002, (a) => { a(ball(0.03), '#ffb81e', [0, 0, 0], [0, 0, 0], [1.2, 0.6, 0.35], 0.2); a(ball(0.016), '#ffb81e', [0.008, -0.03, 0], [0, 0, 0], [0.8, 1.6, 0.5], 0.2); }); },
    bıyık() { at(4.2, 0, 0.056, 0.004, (a) => { for (const s of [-1, 1]) a(tube([[0.004 * s, 0, 0.012], [0.04 * s, 0.006, 0.014], [0.082 * s, -0.01, 0], [0.112 * s, 0.022, -0.016], [0.1 * s, 0.044, -0.012]], 0.02, 20, 0.88), '#2c2028', [0, 0, 0], [0, 0, 0], 1, 0.8); }); },
    monokl() { at(4.95, 0.086, 0, 0, (a) => { a(tor(0.092, 0.0095, 36), '#e8b83a', [0, 0, 0.052], [0, 0, 0], 1, 0.25, 0.85); a(tube([[0.09 * S, -0.02, 0.05], [0.13 * S, -0.12, 0.0], [0.1 * S, -0.2, -0.01]], 0.004, 14), '#e8b83a', [0, 0, 0], [0, 0, 0], 1, 0.3, 0.8); }, { flat: 0.6 }); },
    papyon() { at(3.5, 0, 0, 0.018, (a) => { for (const s of [-1, 1]) a(cone(0.052, 0.085, 18), '#c8323c', [s * 0.044, 0, 0], [0, 0, s * PI / 2], [1, 1, 0.5], 0.55); a(ball(0.022), '#a0222c', [0, 0, 0.006], [0, 0, 0], 1, 0.55); }); },
    kravat() { tie('#c8323c'); }, karakravat() { tie('#23202a'); },
    sap() { rim(0.1, (a) => { a(tube([[0, -0.02, -0.03], [0.01, 0.06, -0.03], [0.05 * S, 0.13, -0.02]], 0.026, 14, 0.35), '#8a9a2a', [0, 0, 0], [0, 0, 0], 1, 0.7); a(cyl(0.019, 0.017, 0.02, 12), '#4a3418', [0.053 * S, 0.138, -0.019], [0, 0, -0.5 * S], 1, 0.8); }); },
    yıldızgözlük() { at(4.95, 0, 0, 0, (a) => { for (const s of [-1, 1]) { const big = new THREE.Shape(star(0.13, 0.086).map((p) => new THREE.Vector2(...p))), hole = new THREE.Path(star(0.098, 0.068).map((p) => new THREE.Vector2(...p))); big.holes.push(hole); a(new THREE.ExtrudeGeometry(big, { depth: 0.014, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2 }), '#ff3f8f', [s * 0.093, 0, 0.055], [0, 0, 0], [0.98, 0.98, 1], 0.2); } a(cyl(0.008, 0.008, 0.03, 8), '#ff3f8f', [0, 0.02, 0.062], [0, 0, PI / 2], 1, 0.2); }); },
    gözlük() { at(4.95, 0, 0, 0, (a) => { for (const s of [-1, 1]) a(tor(0.09, 0.0105, 36), '#23202a', [s * 0.09, 0, 0.055], [0, 0, 0], 1, 0.25); a(cyl(0.008, 0.008, 0.03, 8), '#23202a', [0, 0.012, 0.06], [0, 0, PI / 2], 1, 0.25); }); },
    bigudi() { for (const [x, c] of [[-0.42, '#ff7ab8'], [-0.2, '#58c8d8'], [0.2, '#ff7ab8'], [0.42, '#58c8d8']]) rim(x, (a) => { a(cyl(0.032, 0.032, 0.11, 16), c, [0, 0.028, -0.008], [0, 0, PI / 2], 1, 0.6); for (const s of [-1, 0, 1]) a(tor(0.034, 0.006, 16), '#d8d2e4', [s * 0.036, 0.028, -0.008], [0, PI / 2, 0], 1, 0.9); }); },
    anten() { for (const s of [-1, 0, 1]) rim(s * 0.17, (a) => { const H = s ? 0.12 : 0.17; a(tube([[0, -0.03, -0.01], [s * 0.012, H * 0.5, -0.01], [s * 0.03, H, 0.01]], 0.012, 10), o.base, [0, 0, 0], [0, 0, 0], 1, 0.7); a(ball(0.034, 18, 12), '#fffdf6', [s * 0.03, H + 0.02, 0.01], [0, 0, 0], 1, 0.15); a(ball(0.018, 12, 8), '#23202a', [s * 0.03, H + 0.022, 0.029], [0, 0, 0], 1, 0.1); }); },
    sargı() { at(5.2, -0.36, 0, 0.004, (a) => { const g = new THREE.BoxGeometry(0.055, 0.3, 0.006, 1, 14, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = 0.15 - p.getY(i); p.setZ(i, p.getZ(i) + Math.sin(y * 22) * 0.014 + y * 0.12); p.setX(i, p.getX(i) + Math.sin(y * 13) * 0.014); } a(g, '#e4d9c0', [0, -0.13, 0.004], [0, 0, 0.1], 1, 0.95); }); },
    yüzgeç() { at(4.7, 0.61, 0, -0.01, (a) => { const sh = new THREE.Shape(); sh.moveTo(-0.1, 0); sh.quadraticCurveTo(0.0, 0.05, -0.05 + 0.0, 0.2); sh.quadraticCurveTo(0.1, 0.15, 0.13, 0); a(new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 }), new THREE.Color(o.base).multiplyScalar(0.85).getStyle(), [0.01, 0, 0], [PI / 2, PI / 2, 0], 1, 0.8); }); for (const s of [-1, 1]) at(3.7, s * 0.33, 0, 0, (a) => a(ball(0.075), o.base, [s * 0.0, -0.03, 0.03], [0.7, 0, 0], [0.75, 0.22, 1.25], 0.8)); },
    maydanoz() { at(4.2, 0.07, -0.004, 0.004, (a) => { a(tube([[0, 0, 0], [0.03 * S, -0.004, 0.02], [0.065 * S, 0.012, 0.03]], 0.0045, 8), '#3f9a3a'); for (const [x, y] of [[0.07, 0.03], [0.09, 0.012], [0.07, 0.0]]) a(ball(0.018, 10, 8), '#4fb848', [x * S, y, 0.032], [0, 0, 0], [1, 1, 0.5], 0.8); }); },
    televizyon() { rim(0, (a) => { a(ball(0.03, 16, 8), '#2a2e36', [0, 0, -0.02]); for (const s of [-1, 1]) { a(cyl(0.0045, 0.006, 0.2, 8), '#c8ccd0', [s * 0.055, 0.1, -0.02], [0, 0, -s * 0.52], 1, 0.25, 0.8); a(ball(0.013, 12, 8), '#e0443a', [s * 0.106, 0.188, -0.02], [0, 0, 0], 1, 0.3); } }); at(4.95, 0, 0, 0, (a) => { const sh = new THREE.Shape(), r = (w, h, c, S2) => { S2.moveTo(-w + c, -h); S2.lineTo(w - c, -h); S2.quadraticCurveTo(w, -h, w, -h + c); S2.lineTo(w, h - c); S2.quadraticCurveTo(w, h, w - c, h); S2.lineTo(-w + c, h); S2.quadraticCurveTo(-w, h, -w, h - c); S2.lineTo(-w, -h + c); S2.quadraticCurveTo(-w, -h, -w + c, -h); }; r(0.2, 0.115, 0.045, sh); const ho = new THREE.Path(); r(0.176, 0.092, 0.035, ho); sh.holes.push(ho); a(new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2 }), '#d8d0bc', [0, 0, 0.028], [0, 0, 0], 1, 0.35); }); },
    düğmeler() { for (const [x, c] of [[-0.06, '#f2c23a'], [0, '#58b868'], [0.06, '#e0443a']]) at(3.55, x, 0, 0.004, (a) => a(cyl(0.02, 0.022, 0.018, 18), c, [0, 0, 0.004], [PI / 2, 0, 0], 1, 0.3)); },
    boynuz() { for (const s of [-1, 1]) at(5.8, s * 0.17, 0, -0.01, (a) => a(tube([[0, -0.02, 0], [s * 0.035, 0.05, 0.02], [s * 0.03, 0.12, 0.015], [-s * 0.005, 0.17, 0.0]], 0.032, 18, 0.92), '#f0e6cf', [0, 0, 0], [0, 0, 0], 1, 0.4)); },
    havuç() { at(4.6, 0, 0, 0, (a) => { a(cone(0.03, 0.17, 16), '#ff8a1e', [0, 0, 0.08], [PI / 2 + 0.12, 0, 0], 1, 0.7); for (const z of [0.03, 0.065, 0.1]) a(tor(0.03 * (1 - z / 0.17), 0.0022, 14), '#d8660e', [0, 0.0, z], [0.12, 0, 0]); }); },
    kömür() { for (const t of [3.25, 2.2]) at(t, 0, 0, 0.002, (a) => a(new THREE.IcosahedronGeometry(0.024, 1), '#2a2830', [0, 0, 0.004], [0.4, 0.2, 0], [1, 1, 0.7], 0.7)); },
    gözbandı() { at(4.95, 0.086, 0, 0, (a) => { a(new THREE.SphereGeometry(0.1, 24, 10, 0, TAU, 0, PI / 2), '#23202a', [0, -0.004, 0.0], [PI / 2, 0, 0], [1, 0.76, 1], 0.6); }, { flat: 0.6 }); at(5.5, -0.03, 0, 0.004, (a) => a(tube([[0.2, -0.045, -0.095], [0.1, -0.02, -0.02], [0, 0.0, 0.004], [-0.1, 0.025, -0.02], [-0.2, 0.05, -0.095]].map(([x, y, z]) => [x * S, y, z]), 0.007, 20), '#23202a')); },
    tüy() { rim(0.05, (a) => { for (const [x, h, c] of [[-0.05, 0.13, '#ff9ac0'], [0, 0.18, '#ff5a94'], [0.05, 0.13, '#8a3ae0']]) a(ball(0.035, 12, 12), c, [x, h * 0.55, -0.02], [0.1, 0, -x * 5], [0.62, h / 0.062, 0.32], 0.9); a(ball(0.018), '#f2b92e', [0, 0.0, 0.012], [0, 0, 0], 1, 0.25, 0.85); }); },
    kirpik() { for (const s of [-1, 1]) at(4.95, s * 0.083, 0, 0.012, (a) => { for (let i = 0; i < 4; i++) { const g = 0.25 + i * 0.32, r = 0.083; a(tube([[s * Math.cos(g) * r, Math.sin(g) * r, 0.03], [s * Math.cos(g) * r * 1.22, Math.sin(g) * r * 1.22, 0.05], [s * Math.cos(g) * r * 1.35, Math.sin(g) * r * 1.5, 0.05]], 0.0065, 6, 0.8), '#2a1a2a'); } }, { flat: 0.6 }); },
    yanak() { for (const s of [-1, 1]) at(4.25, s * 0.145, 0, 0, (a) => a(ball(0.03, 14, 10), '#ff9a8a', [0, 0, 0], [0, 0, 0], [1.2, 0.8, 0.25], 0.95)); },
  };
  function tie(c) { at(3.75, 0, 0, 0.008, (a) => { a(extr([[-0.022, 0.012], [0.022, 0.012], [0.015, -0.02], [-0.015, -0.02]], 0.016), c, [0, 0, 0.0], [0, 0, 0], 1, 0.6); a(extr([[-0.012, 0], [0.012, 0], [0.034, -0.13], [0, -0.165], [-0.034, -0.13]], 0.01), c, [0, -0.022, 0.0], [0.05, 0, 0], 1, 0.6); }); }
  for (const k of o.takı) if (KINDS[k]) KINDS[k]();
  return out;
}
