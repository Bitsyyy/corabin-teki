# üç ışığı karıştırır, yumuşatır, doku/isik.bin yazar: güneş gök lamba katsayıları
import json, numpy as np, sys
from scipy.spatial import cKDTree
J = json.load(open('bl/oda.json')); B = open('bl/oda.bin', 'rb').read(); k = [float(x) for x in sys.argv[1:4]]; R = float(sys.argv[4]); K = sys.argv[6] if len(sys.argv) > 6 else 'bl'; cat = lambda a, d: np.concatenate([np.frombuffer(B, np.float32, m['n']*3, m[a]).reshape(-1, 3) for m in J])
P, N = cat('p', 3), cat('nn', 3); gok = np.concatenate([np.full(m['n'], m['gok']) for m in J]); L = sum(c*np.load(f'{K}/g_{n}.npy')*np.array(t) for c, n, t in zip(k, ['gunes', 'gok', 'lamba'], [(1, 1.2, 1.55), (1, .97, .92), (1, 1.3, 1.95)]))*np.pi; L[P[:, 0] > 45] *= float(sys.argv[5]); Q = np.c_[P, N*R*.8]
# aynı yöne bakan yakın noktalarla gürültü giderme (altı boyutlu komşuluk)
u, inv = np.unique(np.round(Q, 3), axis=0, return_inverse=True); inv = inv.ravel(); n = len(u); c = np.bincount(inv, None, n); M = np.stack([np.bincount(inv, L[:, i], n)/c for i in range(3)], 1)
d, j = cKDTree(u).query(u, k=28, distance_upper_bound=R, workers=4); w = np.exp(-(np.where(np.isfinite(d), d, 1e9)/(R*.5))**2); j = np.where(j == n, 0, j)
for _ in range(2): M = (M[j]*w[..., None]).sum(1)/w.sum(1)[:, None]
L = M[inv]; L[gok] = 1; ic = (abs(P[:, 0]) < 30) & (abs(P[:, 2]) < 23); print('iç ort', L[ic].mean(0).round(2), 'yüzdelik', np.percentile(L[ic], [5, 25, 50, 75, 95, 99.5]).round(2), 'dış', L[P[:, 0] > 60].mean(0).round(2))
L = L+np.array([.16, .145, .125]); open('doku/isik.bin', 'wb').write(np.round(np.sqrt(np.clip(L/12, 0, 1))*255).astype(np.uint8).tobytes())
