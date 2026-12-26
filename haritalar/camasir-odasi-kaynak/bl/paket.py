# kumaşları ve saksıyı tek ikiliye toplar
import bpy, numpy as np, json, struct, sys
def dec(p, uv, f, ratio):
    bpy.ops.wm.read_factory_settings(use_empty=True); me = bpy.data.meshes.new('a'); me.from_pydata(p.tolist(), [], f.tolist()); l = me.uv_layers.new(); idx = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', idx); l.data.foreach_set('uv', uv[idx].ravel()); ob = bpy.data.objects.new('a', me); bpy.context.scene.collection.objects.link(ob); m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = ratio; m.use_collapse_triangulate = True
    return read(ob)
def read(ob):
    e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles(); n = len(e.loops); vi = np.empty(n, np.int32); e.loops.foreach_get('vertex_index', vi); P = np.empty(len(e.vertices)*3, np.float32); e.vertices.foreach_get('co', P); P = P.reshape(-1, 3); U = np.empty(n*2, np.float32); e.uv_layers.active.data.foreach_get('uv', U); U = U.reshape(-1, 2); T = np.empty(len(e.loop_triangles)*3, np.int32); e.loop_triangles.foreach_get('loops', T)
    key = {}; vp = []; vu = []; mp = np.empty(n, np.uint32)
    for i in range(n):
        k = (int(vi[i]), round(float(U[i, 0]), 4), round(float(U[i, 1]), 4))
        if k not in key: key[k] = len(vp); vp.append(P[vi[i]]); vu.append(U[i])
        mp[i] = key[k]
    return np.array(vp), np.array(vu), mp[T].reshape(-1, 3)
out = {}
for n in ['tisort', 'pantolon', 'corap', 'havlu', 'carsaf', 'yigin1', 'yigin2', 'yigin3']:
    d = np.load(f'bl/{n}.npz'); p, uv, f = d['p'].copy(), d['uv'], d['f']
    if n.startswith('yigin'):
        a, b = np.percentile(p, 1, 0), np.percentile(p, 99, 0); p[:, 0] -= (a[0]+b[0])/2; p[:, 2] -= (a[2]+b[2])/2; p[:, 1] -= p[:, 1].min(); p /= np.array([(b[0]-a[0])/2, p[:, 1].max(), (b[2]-a[2])/2]); s = np.array([2., 1.3, 2.]); q, u, t = dec(p*s, uv, f, .42); out[n] = (q/s, u, t); q, u, t = dec(p*s, uv, f, .13); out[n+'k'] = (q/s, u, t)
    else: out[n] = (p, uv, f)
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath='ham2/m/potted_plant_04/potted_plant_04.gltf')
obs = [o for o in bpy.context.scene.objects if o.type == 'MESH']; print([(o.name, len(o.data.polygons), [m.name for m in o.data.materials]) for o in obs])
bpy.context.view_layer.objects.active = obs[0]; [o.select_set(True) for o in obs]; bpy.ops.object.join(); o = obs[0]; bpy.ops.object.transform_apply(); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = .6; p, u, t = read(o); p = p[:, [0, 2, 1]]*np.array([1, 1, -1]); p[:, 1] -= p[:, 1].min(); print('saksi', p.min(0), p.max(0), len(t)); u[:, 1] = u[:, 1]; out['saksi'] = (p*(1/p[:, 1].max()), u, t)
hd = []; body = b''
for k, (p, u, f) in out.items():
    lo, hi = p.min(0), p.max(0); q = np.round((p-lo)/(hi-lo)*65535).astype('<u2'); ulo, uhi = u.min(0), u.max(0); uq = np.round((u-ulo)/(uhi-ulo)*65535).astype('<u2'); hd.append(dict(ad=k, n=len(p), t=len(f), o=len(body), lo=[float(x) for x in lo], hi=[float(x) for x in hi], ulo=[float(x) for x in ulo], uhi=[float(x) for x in uhi])); assert len(p) < 65536; body += q.tobytes()+uq.tobytes()+f.astype('<u2').tobytes()
    if len(body) % 2: body += b'\0'
    print(k, len(p), len(f))
h = json.dumps(hd).encode(); h += b' '*((4-len(h) % 4) % 4); open('doku/kumas.bin', 'wb').write(struct.pack('<I', len(h))+h+body)
