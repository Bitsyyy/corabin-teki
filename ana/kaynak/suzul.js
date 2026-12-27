// Sıkışan çekişin yolu: eşyaların içinden değil çevresinden geçen kısa yol (A*, ip gerdirme, köşe yumuşatma)
const H = .5, KOM = []; for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) if (x || y || z) KOM.push([x, y, z, H * Math.hypot(x, y, z)]);
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const bos = (D, x, y, z, pay = .26) => !D.dolu(x, y + .32, z, pay) && !D.dolu(x, y + .68, z, pay);
function duz(D, a, b, pay) { const n = Math.ceil(uz(a, b) / .14); for (let i = 1; i < n; i++) { const k = i / n; if (!bos(D, a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, pay)) return false; } return true; }
export function suzulYol(D, a, h, enCok = 5000) { // -> { n: [[x,y,z]...], boy }; null: yol yok; 0: enCok bitti, belki vardır
  for (let i = 0; i < 12 && !bos(D, ...h, .12); i++) h[1] += .25; // ortak bir şeye gömülüyse üstüne
  if (bos(D, ...h) && duz(D, a, h, .2)) return { n: [[...a], [...h]], boy: uz(a, h) };
  const yer = (i, j, k) => [a[0] + i * H, a[1] + j * H, a[2] + k * H], ad = (i, j, k) => (i + 128) * 65536 + (j + 128) * 256 + k + 128, g = new Map(), ata = new Map(), acik = [], kap = new Set(), dolu = new Map(), sinir = Math.min(26, uz(a, h) + 9);
  const ekle = (f, d) => { let i = acik.push([f, d]) - 1; while (i) { const u = (i - 1) >> 1; if (acik[u][0] <= f) break; [acik[u], acik[i]] = [acik[i], acik[u]]; i = u; } };
  const cek = () => { const t = acik[0], s = acik.pop(); if (acik.length) { acik[0] = s; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= acik.length) break; if (c + 1 < acik.length && acik[c + 1][0] < acik[c][0]) c++; if (acik[c][0] >= acik[i][0]) break; [acik[c], acik[i]] = [acik[i], acik[c]]; i = c; } } return t; };
  g.set(ad(0, 0, 0), 0); ekle(uz(a, h), [0, 0, 0]); let son = null;
  while (acik.length && kap.size < enCok) {
    const [, d] = cek(), n = ad(...d); if (kap.has(n)) continue; kap.add(n); const p = yer(...d); if (uz(p, h) < .75) { son = d; break; }
    for (const [x, y, z, m] of KOM) { const e = [d[0] + x, d[1] + y, d[2] + z], q = yer(...e), c = ad(...e); if (kap.has(c) || uz(q, h) > sinir || Math.max(...e.map(Math.abs)) > 120) continue;
      let k = dolu.get(c); if (k === undefined) { const yk = uz(q, a) < .8 || uz(q, h) < .8; dolu.set(c, k = !bos(D, ...q, yk ? .12 : .27)); } if (k) continue;
      const u = g.get(n) + m; if (u < (g.get(c) ?? 1e9)) { g.set(c, u); ata.set(c, d); ekle(u + uz(q, h) * 1.05, e); } }
  }
  if (!son) return acik.length ? 0 : null; let y = [[...h]]; for (let d = son; d; d = ata.get(ad(...d))) y.unshift(yer(...d)); y[0] = [...a];
  const t = [y[0]]; for (let i = 0; i < y.length - 1;) { let j = y.length - 1; while (j > i + 1 && !duz(D, y[i], y[j], .2)) j--; t.push(y[j]); i = j; } // ipi ger
  let s = [t[0]]; for (let i = 1; i < t.length; i++) { const n = Math.max(1, Math.ceil(uz(t[i - 1], t[i]) / .3)); for (let k = 1; k <= n; k++) s.push(t[i - 1].map((v, e) => v + (t[i][e] - v) * k / n)); }
  for (let r = 0; r < 6; r++) for (let i = 1; i < s.length - 1; i++) { const q = s[i].map((v, e) => v * .5 + (s[i - 1][e] + s[i + 1][e]) * .25); if (bos(D, ...q, .2)) s[i] = q; }
  let boy = 0; for (let i = 1; i < s.length; i++) boy += uz(s[i - 1], s[i]); return { n: s, boy };
}
export function yolda(y, k, c) { let h = y.boy * k; for (let i = 1; i < y.n.length; i++) { const a = y.n[i - 1], b = y.n[i], l = uz(a, b); if (h <= l || i === y.n.length - 1) { const f = l ? Math.min(1, h / l) : 1; for (let e = 0; e < 3; e++) c[e] = a[e] + (b[e] - a[e]) * f; return c; } h -= l; } return c; }
