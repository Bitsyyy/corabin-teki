// Lastiğin yolu: uçları çoraplarda olan, eşyaların kenarından dolanan gergin ip. Fizik de çizim de bu yolu kullanır.
import { mesafe, NRM } from './fizik.js';
const N = 32, R = .1, BOS = 3.4; // düğüm sayısı, ipin kalınlık payı, gevşek boyu
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export class Ip {
  constructor() { this.n = Array.from({ length: N + 1 }, () => [0, 0, 0]); this.e = this.n.map(() => [0, 0, 0]); this.boy = 0; this.ucA = [0, 0, 0]; this.ucB = [0, 0, 0]; this.dolasik = false; this.var = false; }
  kur(A, B) { for (let i = 0; i <= N; i++) for (let k = 0; k < 3; k++) this.n[i][k] = this.e[i][k] = A[k] + (B[k] - A[k]) * i / N; this.var = true; this.olc(); }
  // prev'in ayırma düzlemine göre dışarı iter: ince raflardan öbür yana atlamaz
  it(yakin, p, e) {
    for (const c of yakin) {
      const m = mesafe(c, p[0], p[1], p[2]); let gec = m < R; if (!gec) { const ox = (p[0] + e[0]) / 2, oy = (p[1] + e[1]) / 2, oz = (p[2] + e[2]) / 2; gec = mesafe(c, ox, oy, oz) < 0; if (!gec) continue; }
      const d0 = mesafe(c, e[0], e[1], e[2]); if (d0 <= 0) { const d = mesafe(c, p[0], p[1], p[2]); if (d < R) for (let k = 0; k < 3; k++) p[k] += NRM[k] * (R - d); continue; }
      const f = NRM[0] * (p[0] - e[0]) + NRM[1] * (p[1] - e[1]) + NRM[2] * (p[2] - e[2]) + d0 - R; if (f < 0) for (let k = 0; k < 3; k++) p[k] -= NRM[k] * f;
    }
  }
  adim(A, B, D, dt, tur = 6) {
    const n = this.n, e = this.e; if (!this.var || uz(A, n[0]) > 2.5 || uz(B, n[N]) > 2.5) this.kur(A, B);
    const da = [A[0] - n[0][0], A[1] - n[0][1], A[2] - n[0][2]], db = [B[0] - n[N][0], B[1] - n[N][1], B[2] - n[N][2]];
    let x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9; for (const p of n) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; if (p[2] < z0) z0 = p[2]; if (p[2] > z1) z1 = p[2]; }
    const yakin = D.C.filter(c => { const r = c._r + .6, x = Math.max(x0 - c.c[0], 0, c.c[0] - x1), y = Math.max(y0 - c.c[1], 0, c.c[1] - y1), z = Math.max(z0 - c.c[2], 0, c.c[2] - z1); return !c.oneWay && x * x + y * y + z * z < r * r; });
    const gev = this.boy < BOS, dus = gev ? 9 * dt * dt * 14 : 0; // gevşekken sarkar
    for (let i = 0; i <= N; i++) { const u = i / N, p = n[i], q = e[i]; for (let k = 0; k < 3; k++) { q[k] = p[k]; p[k] += da[k] * (1 - u) + db[k] * u; } if (i && i < N) { p[1] -= dus; this.it(yakin, p, q); } }
    const bos = BOS / N, m = [0, 0, 0], me = [0, 0, 0];
    for (let t = 0; t < tur; t++) {
      for (let j = 1; j < N; j++) { const i = t & 1 ? N - j : j, p = n[i], a = n[i - 1], b = n[i + 1], q = e[i]; for (let k = 0; k < 3; k++) q[k] = p[k];
        const la = uz(p, a), lb = uz(p, b), ka = Math.max(0, la - bos) / (la || 1), kb = Math.max(0, lb - bos) / (lb || 1); if (ka || kb) for (let k = 0; k < 3; k++) p[k] += ((a[k] - p[k]) * ka + (b[k] - p[k]) * kb) * .5; if (yakin.length) this.it(yakin, p, q); }
      if (yakin.length && t === tur - 1) for (let i = 0; i < N; i++) { const a = n[i], b = n[i + 1]; for (const c of yakin) { for (let k = 0; k < 3; k++) m[k] = (a[k] + b[k]) / 2; const d = mesafe(c, m[0], m[1], m[2]); if (d < R * .6 && d > -.25) for (let k = 0; k < 3; k++) { const f = NRM[k] * (R * .6 - d); if (i) a[k] += f; if (i < N - 1) b[k] += f; } } }
    }
    this.olc();
  }
  olc() { const n = this.n; let l = 0; for (let i = 0; i < N; i++) l += uz(n[i], n[i + 1]); this.boy = l; const d = uz(n[0], n[N]); this.dolasik = l > d + .15 && l > BOS + .1; this.yon(0, 1, this.ucA); this.yon(N, -1, this.ucB); }
  yon(i, s, o) { const n = this.n, a = n[i]; let j = i + s; while (j > 0 && j < N && uz(a, n[j]) < .55) j += s; const l = uz(a, n[j]) || 1; for (let k = 0; k < 3; k++) o[k] = (n[j][k] - a[k]) / l; }
}
