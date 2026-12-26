# ışık çözümü: güneş, gök, lamba gücü, taban, dış çarpan. Sekmeler saklı isabetlerden, gürültü giderme 6 boyutlu komşuluktan.
import numpy as np, sys, time
from scipy.spatial import cKDTree
import numba as nb
g, s, l, tb, dc = [float(x) for x in sys.argv[1:6]]; Z = np.load('bl/iz.npz'); tri, uv, ar, dy, inv, O, M, T, C = [Z[k] for k in ('tri', 'uv', 'ar', 'dy', 'inv', 'O', 'M', 'T', 'C')]; n, K = tri.shape
Tu = inv[T].astype(np.int32); alb = C[T].mean(1).astype(np.float32); kotu = ar.mean(1) > .35
gun = (Z['gs'][:, None]*g*np.array([1, .78, .52])).astype(np.float32); lam = (Z['lm'][:, :1]*l*np.array([1, .87, .67])+Z['lm'][:, 1:]*9*np.array([.95, 1, 1])).astype(np.float32); gok = np.array([.74, .87, 1.], np.float32)*s*np.pi
d, j = cKDTree(np.c_[O, M*1.1]).query(np.c_[O, M*1.1], k=24, distance_upper_bound=1.3, workers=4); w = np.exp(-(np.where(np.isfinite(d), d, 1e9)/.6)**2).astype(np.float32); j = np.where(j == n, 0, j); w *= np.exp(-(np.einsum('ijk,ik->ij', O[j]-O[:, None], M)/.13)**2).astype(np.float32); w = w*(~kotu[j])+1e-9*(np.arange(24) == 0)  # aynı düzlemde olmayan komşu (duvarın arkası) karışmaz
suz = lambda E: ((E[j]*w[..., None]).sum(1)/w.sum(1)[:, None]).astype(np.float32)
@nb.njit(parallel=True, fastmath=True)
def topla(E, tri, uv, ar, dy, Tu, alb, gok, alt):
    n, K = tri.shape; R = np.zeros((n, 3), np.float32)
    for i in nb.prange(n):
        for k in range(K):
            t = tri[i, k]
            if t < 0:
                f = 1. if dy[i, k] > 0 else (0. if alt[i] else .45)  # zemine değen tabanlar yerin altından ışık almasın
                for c in range(3): R[i, c] += gok[c]*f
            elif not ar[i, k]:
                a = uv[i, k, 0]/255.; b = uv[i, k, 1]/255.; p, q, r = Tu[t]
                for c in range(3): R[i, c] += alb[t, c]*((1-a-b)*E[p, c]+a*E[q, c]+b*E[r, c])
        for c in range(3): R[i, c] /= K
    return R
alt = (O[:, 1] < .2) & (abs(O[:, 0]) < 31) & (abs(O[:, 2]) < 23.5); t0 = time.time(); lam = suz(lam); E = np.zeros((n, 3), np.float32)
for it in range(7): E = suz(topla(E+lam+gun, tri, uv, ar, dy, Tu, alb, gok, alt))
D = E+lam; ds = O[:, 0] > 45; D[ds] *= dc; D += tb*np.array([1, .94, .86]); bez = np.where(Z['bez'] & ~ds)[0]; dd, jj = cKDTree(O[bez]).query(O[bez], k=40, distance_upper_bound=1., workers=4); ww = np.isfinite(dd)*1.; Y = D[bez]; D[bez] = .5*Y+.6*(Y[np.where(jj == len(bez), 0, jj)]*ww[..., None]).sum(1)/ww.sum(1)[:, None]+.12
def genis(D):  # seyrek köşeli düz yüzeylerde (duvar, tavan) kalan benek: aynı düzlemdeki geniş komşuluk, gölge kenarını koruyarak
    a = np.where(~kotu & ~ds & (d[:, 5] > .5))[0]; t = cKDTree(np.c_[O, M*8]); dd, jj = t.query(np.c_[O, M*8][a], k=60, distance_upper_bound=4.5, workers=4); bos = jj == n; jj = np.where(bos, 0, jj)
    y = D.mean(1); w = np.exp(-(np.where(bos, 1e9, dd)/2)**2-(np.einsum('ijk,ik->ij', O[jj]-O[a][:, None], M[a])/.1)**2-(np.log(y[jj]/y[a][:, None])/.45)**2)*~kotu[jj]; w[:, 0] += 1e-6; R = D.copy(); R[a] = (D[jj]*w[..., None]).sum(1)/w.sum(1)[:, None]; return R
D = genis(genis(D))
ic = (abs(O[:, 0]) < 30) & (abs(O[:, 2]) < 23) & ~kotu; print('iç', D[ic].mean(0).round(2), np.percentile(D[ic], [5, 25, 50, 75, 95]).round(2), 'dış', D[ds].mean(0).round(2), 'gömülü', kotu.mean().round(2), 'süre', time.time()-t0)
L = D[inv]; L[~Z['gor']] = 1; open('doku/isik.bin', 'wb').write(np.round(np.sqrt(np.clip(L/12, 0, 1))*255).astype(np.uint8).tobytes())
