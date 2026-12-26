# her köşeden yarım küre ışını atar, isabetleri saklar (embree). Sonra coz.py ışığı buradan çözer.
import json, numpy as np, sys, time, os
from multiprocessing import Pool
K = int(sys.argv[1]); J = json.load(open('bl/oda.json')); B = open('bl/oda.bin', 'rb').read(); cat = lambda a, t, k, c: np.concatenate([np.frombuffer(B, t, m[k]*c, m[a]).reshape(-1, c) for m in J])
P, N, C = cat('p', np.float32, 'n', 3), cat('nn', np.float32, 'n', 3), cat('c', np.float32, 'n', 3); off = np.cumsum([0]+[m['n'] for m in J]); T = np.concatenate([np.frombuffer(B, np.uint32, m['t']*3, m['i']).reshape(-1, 3)+o for m, o in zip(J, off) if not m['say']]).astype(np.int32); iki = np.concatenate([np.full(m['t'], m['iki']) for m in J if not m['say']]); gor = np.concatenate([np.full(m['n'], not m['gok']) for m in J])
key = np.c_[np.round(P, 2), np.round(N, 1)]; u, ilk, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); O, M = P[ilk], N[ilk]/np.maximum(1e-6, np.linalg.norm(N[ilk], axis=1))[:, None]; n = len(O); Ng = np.cross(P[T[:, 1]]-P[T[:, 0]], P[T[:, 2]]-P[T[:, 0]])
from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
i = np.arange(K)+.5; zz = np.sqrt(1-i/K); rr = np.sqrt(i/K); ph0 = i*2.399963
S = np.array([60, 42, -28.]); S /= np.linalg.norm(S); LP = [np.array([2, 21.4, 1.]), np.array([-20, 5.75, -17.1])]
def is_(ab):
    a, b = ab; global sc
    if 'sc' not in globals(): sc = rs.EmbreeScene(); TriangleMesh(sc, P.astype(np.float32), T)
    rng = np.random.default_rng(a); m = M[a:b]; o = O[a:b]+m*.02; k = b-a; h = np.where(np.abs(m[:, 1:2]) < .9, [[0, 1, 0]], [[1, 0, 0]]); t = np.cross(h, m); t /= np.linalg.norm(t, axis=1)[:, None]; bt = np.cross(m, t); ph = ph0[None]+rng.random((k, 1))*6.283; x = rr*np.cos(ph); y = rr*np.sin(ph)
    d = (t[:, None]*x[..., None]+bt[:, None]*y[..., None]+m[:, None]*zz[None, :, None]).astype(np.float32).reshape(-1, 3); r = sc.run(np.repeat(o, K, 0).astype(np.float32), d, output=1); tri = r['primID'].astype(np.int32); ar = (np.einsum('ij,ij->i', d, Ng[np.maximum(tri, 0)]) > 0) & (tri >= 0) & ~iki[np.maximum(tri, 0)]
    q = sc.run(o.astype(np.float32), np.tile(S, (k, 1)).astype(np.float32), output=1)['primID'] < 0; gs = q*np.maximum(0, m@S); lm = np.zeros((k, 2))
    for j in range(12): w = LP[j % 2]+rng.normal(size=(k, 3))*(.12 if j % 2 else .35)-o; D = np.linalg.norm(w, axis=1); w /= D[:, None]; r2 = sc.run(o.astype(np.float32), w.astype(np.float32), output=1); lm[:, j % 2] += ((r2['primID'] < 0) | (r2['tfar'] > D-.05))*np.maximum(0, (w*m).sum(1))/D**2/6
    return tri.reshape(k, K), np.round(np.clip(np.stack([r['u'], r['v']], 1), 0, 1)*255).astype(np.uint8).reshape(k, K, 2), ar.reshape(k, K), np.round(d[:, 1]*127).astype(np.int8).reshape(k, K), gs, lm
if __name__ == '__main__':
    t0 = time.time(); print(len(P), 'köşe,', n, 'tekil,', len(T), 'üçgen', flush=True); st = 4000
    with Pool(4) as p: R = p.map(is_, [(a, min(n, a+st)) for a in range(0, n, st)], chunksize=1)
    np.savez('bl/iz.npz', tri=np.concatenate([r[0] for r in R]), uv=np.concatenate([r[1] for r in R]), ar=np.concatenate([r[2] for r in R]), dy=np.concatenate([r[3] for r in R]), gs=np.concatenate([r[4] for r in R]), lm=np.concatenate([r[5] for r in R]), inv=inv, O=O, M=M, T=T, C=C, gor=gor, bez=np.concatenate([np.full(m['n'], m['iki'] and not m['say']) for m in J])[ilk]); print('süre', time.time()-t0)
