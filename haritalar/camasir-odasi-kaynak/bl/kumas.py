# Blender kumaş benzetimi: çamaşırlar ve yığınlar. Çıktı: numpy .npz (konum, uv, yüz)
import bpy, sys, math, random, numpy as np
from mathutils import Vector, noise
from mathutils.geometry import delaunay_2d_cdt
SC = .22  # 1 oyun birimi kaç metre sayılsın
which = sys.argv[1:]
def bez(p0, p1, p2, p3, n=14): return [tuple((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d for a, b, c, d in zip(p0, p1, p2, p3)) for t in [i/n for i in range(1, n+1)]]
def quad(p0, p1, p2, n=12): return [tuple((1-t)**2*a+2*(1-t)*t*b+t*t*c for a, b, c in zip(p0, p1, p2)) for t in [i/n for i in range(1, n+1)]]
def resample(poly, h):
    out = []
    for i, a in enumerate(poly):
        b = poly[(i+1) % len(poly)]; n = max(1, round(math.dist(a[:2], b[:2])/h))
        for k in range(n): t = k/n; out.append((a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]))
    return out
def inside(p, poly):
    c = False; x, y = p; n = len(poly)
    for i in range(n):
        x1, y1 = poly[i][:2]; x2, y2 = poly[i-1][:2]
        if (y1 > y) != (y2 > y) and x < (x2-x1)*(y-y1)/(y2-y1)+x1: c = not c
    return c
def dseg(p, poly):
    m = 1e9; P = Vector(p)
    for i in range(len(poly)):
        a = Vector(poly[i-1][:2]); b = Vector(poly[i][:2]); d = b-a; t = max(0, min(1, (P-a).dot(d)/max(1e-9, d.length_squared))); m = min(m, (P-a-d*t).length)
    return m
def sil(poly, w, H, h, bulge):  # poly: (u, v aşağı, dikişli mi) ; iki kat, dikişli kenarlar ortak
    P = resample([((u-.5)*.985*w, -(.5+(v-.5)*.985)*H, s) for u, v, s in poly], h); nb = len(P); pts = [Vector(p[:2]) for p in P]
    y = -H
    r = 0
    while y < 0:
        x = -w/2+(h/2 if r % 2 else 0)
        while x < w/2:
            if inside((x, y), P) and dseg((x, y), P) > h*.55: pts.append(Vector((x, y)))
            x += h
        y += h*.866; r += 1
    v2, e2, f2, ov, oe, of = delaunay_2d_cdt(pts, [(i, (i+1) % nb) for i in range(nb)], [], 1, 1e-5)
    V = []; UV = []; F = []; m = [{}, {}]
    seam = [P[i][2] and P[i-1][2] for i in range(nb)]
    for side in (0, 1):
        for i, v in enumerate(v2):
            o = ov[i][0] if ov[i] else -1; edge = 0 <= o < nb
            if side and edge and seam[o]: m[1][i] = m[0][i]; continue
            d = 0 if edge and seam[o] else dseg(v, P) if not edge else .12
            z = bulge*math.sqrt(min(1, d/(w*.18)))*(1 if side == 0 else -1); m[side][i] = len(V); V.append((v.x, z+noise.noise((v.x*2, v.y*2, side*5))*.04, v.y)); UV.append((v.x/w+.5, v.y/H+1))
        for f in f2: ff = [m[side][i] for i in f]; F.append(ff if side == 0 else ff[::-1])
    return V, UV, F
def sheet(w, H, h, back=0, amp=.1, waves=4, squeeze=.9):  # ipe katlanmış dikdörtgen
    L = H*(1+back); nx = round(w/h); ny = round(L/h); V = []; UV = []; F = []
    for j in range(ny+1):
        s = j/ny*L; fr = s-H*back  # <0 arka
        for i in range(nx+1):
            u = i/nx; x = (u-.5)*w*squeeze; fold = amp*math.sin(u*waves*2*math.pi+1.3*math.sin(u*9)); z = (.09 if fr >= 0 else -.09)+fold*min(1, abs(fr)/.6+.35); V.append((x, z if back else fold, -abs(fr))); UV.append((u, 1-fr/H if fr >= 0 else 1+fr/H))
    for j in range(ny):
        for i in range(nx): a = j*(nx+1)+i; F.append((a, a+1, a+nx+2, a+nx+1))
    return V, UV, F
def sim(name, V, UV, F, pin, frames=70, wind=0, selfc=True, coll=None, bend=.4, mass=.25, drop=False):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.frame_end = frames
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(c*SC for c in v) for v in V], [], F); me.update(); ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob)
    if pin: g = ob.vertex_groups.new(name='pin'); g.add([i for i, v in enumerate(V) if pin(v)], 1, 'REPLACE')
    md = ob.modifiers.new('c', 'CLOTH'); s = md.settings; s.quality = 8; s.mass = mass; s.tension_stiffness = s.compression_stiffness = 18; s.shear_stiffness = 6; s.bending_stiffness = bend; s.air_damping = 1.5; s.tension_damping = s.compression_damping = 8; s.bending_damping = .5
    if pin: s.vertex_group_mass = 'pin'
    md.collision_settings.use_self_collision = selfc; md.collision_settings.self_distance_min = .006; md.collision_settings.distance_min = .008; md.collision_settings.collision_quality = 4; md.point_cache.frame_end = frames
    if coll:
        for (cv, cf) in coll:
            m2 = bpy.data.meshes.new('k'); m2.from_pydata([tuple(c*SC for c in v) for v in cv], [], cf); m2.update(); o2 = bpy.data.objects.new('k', m2); sc.collection.objects.link(o2); o2.modifiers.new('x', 'COLLISION'); o2.collision.thickness_outer = .01; o2.collision.cloth_friction = 18
    if wind: bpy.ops.object.effector_add(type='WIND', location=(0, -1, 0), rotation=(-math.pi/2+.2, 0, .3)); w = bpy.context.object; w.field.strength = wind; w.field.noise = 3; w.field.flow = .5
    for f in range(1, frames+1): sc.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); e = ob.evaluated_get(dg).to_mesh(); P = np.array([v.co[:] for v in e.vertices], dtype=np.float32)/SC
    T = [];
    for f in F:
        for k in range(1, len(f)-1): T.append((f[0], f[k], f[k+1]))
    P = P[:, [0, 2, 1]]*np.array([1, 1, 1], dtype=np.float32)  # Blender Z yukarı -> oyun Y yukarı, z = -y
    P[:, 2] *= 1
    np.savez(f'{name}.npz', p=P, uv=np.array(UV, np.float32), f=np.array(T, np.uint32)); print(name, len(P), len(T), P.min(0).round(2), P.max(0).round(2), flush=True)
near = lambda pts, r=.16: lambda v: any(math.dist((v[0], v[2]), p) < r for p in pts)
S = lambda u, v: (u, v, True); O = lambda u, v: (u, v, False)
def mk_tisort():
    w = h = 4.6; neck = [O(.36, .02)]+[(a, b, False) for a, b in quad((.36, .02), (.5, .1), (.64, .02))]
    poly = neck[:-1]+[S(.64, .02), S(.78, .07), S(.995, .42), S(.84, .5), S(.755, .33), S(.77, .975), S(.23, .975), S(.245, .33), S(.16, .5), S(.005, .42), S(.22, .07), S(.361, .02)]
    # kol ağızları ve etek açık: ara noktalar
    q = []
    for i, p in enumerate(poly):
        q.append(p); n = poly[(i+1) % len(poly)]
        if (p[:2], n[:2]) in (((.995, .42), (.84, .5)), ((.77, .975), (.23, .975)), ((.16, .5), (.005, .42))): q += [(p[0]+(n[0]-p[0])*t, p[1]+(n[1]-p[1])*t, False) for t in (.04, .35, .65, .96)]
    V, UV, F = sil(q, w, h, .125, .34); sim('tisort', V, UV, F, near([(-.92, -.16), (.92, -.16)], .2), 80, 25, bend=.25)
def mk_pantolon():
    w, h = 3.2, 5.2; q = [S(.1, .005)]+[O(.1+.8*t, .006) for t in (.02, .3, .6, .98)]+[S(.9, .005), S(.985, .99)]+[O(.985+(.56-.985)*t, .99) for t in (.05, .5, .95)]+[S(.56, .99), S(.5, .36), S(.44, .99)]+[O(.44+(.015-.44)*t, .99) for t in (.05, .5, .95)]+[S(.015, .99)]
    V, UV, F = sil(q, w, h, .125, .3); sim('pantolon', V, UV, F, near([(-1.05, -.06), (1.05, -.06)], .2), 80, 18, bend=1.6, mass=.4)
def mk_corap():
    w, h = 1.5, 2.3; q = [S(.2, .005)]+[O(.2+.42*t, .006) for t in (.05, .5, .95)]+[S(.62, .005), S(.62, .55)]+[(a, b, True) for a, b in bez((.62, .55), (.7, .62), (.99, .66), (.98, .82))+bez((.98, .82), (.96, 1), (.6, .99), (.42, .96))+bez((.42, .96), (.14, .93), (.18, .75), (.2, .55))]
    V, UV, F = sil(q, w, h, .085, .26); sim('corap', V, UV, F, near([(-.13, -.08)], .2), 70, 8, bend=1.2)
def mk_havlu():
    V, UV, F = sheet(3, 4.6, .115, .82, .13, 4, .9); sim('havlu', V, UV, F, lambda v: v[2] > -.06, 70, 14, bend=1.2, mass=.4)
def mk_carsaf():
    V, UV, F = sheet(7.8, 6, .16, .8, .2, 6, .95); xs = [-3.1, -1.05, 1.05, 3.1]; sim('carsaf', V, UV, F, lambda v: v[2] > -.17 and any(abs(v[0]-x) < .16 for x in xs), 80, 16, bend=.25)
def mound(rx, ry, rz, sd):
    V = []; F = []; n, m = 40, 14
    for j in range(m+1):
        for i in range(n):
            a = i/n*2*math.pi; b = j/m*math.pi/2; d = Vector((math.cos(a)*math.cos(b), math.sin(a)*math.cos(b), math.sin(b))); k = .72+.5*noise.noise(d*1.7+Vector((sd, 0, 0)))+.2*noise.noise(d*4+Vector((sd, 3, 0))); V.append((d.x*rx*k, d.y*rz*k, max(0, d.z*ry*k)))
    for j in range(m):
        for i in range(n): a = j*n+i; b = j*n+(i+1) % n; F.append((a, b, b+n, a+n))
    return V, F
FL = ([(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [(0, 1, 2, 3)])
def mk_yigin(k):  # buruşuk çamaşır: pilili kumaş tepeciğin üstüne düşer
    random.seed(k); n = 62; w = 5.4; V = []; UV = []; F = []
    for j in range(n+1):
        for i in range(n+1):
            x = (i/n-.5)*w; y = (j/n-.5)*w; r = math.hypot(x, y); a = math.atan2(y, x); s = .5+.05*k; nz = noise.noise((x*.8+k*7, y*.8, 0))
            V.append((x*s+.35*noise.noise((x*1.2, y*1.2, k)), y*s+.35*noise.noise((x*1.2, y*1.2, k+9)), 1.7+.42*r*math.sin(a*7+k)*.5+nz*.9)); UV.append((i/n, j/n))
    for j in range(n):
        for i in range(n): a = j*(n+1)+i; F.append((a, a+1, a+n+2, a+n+1))
    sim(f'yigin{k}', V, UV, F, None, 75, 0, coll=[mound(1.15, 1.0, 1.05, k*3.3), FL], bend=.3, mass=.35)
J = dict(tisort=mk_tisort, pantolon=mk_pantolon, corap=mk_corap, havlu=mk_havlu, carsaf=mk_carsaf, y1=lambda: mk_yigin(1), y2=lambda: mk_yigin(2), y3=lambda: mk_yigin(3))
for w in which: J[w]()
