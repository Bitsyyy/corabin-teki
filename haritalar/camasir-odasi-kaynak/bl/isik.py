import bpy, json, numpy as np, sys, time, math
from mathutils import Vector
SMP = int(sys.argv[1]); J = json.load(open('bl/oda.json')); B = open('bl/oda.bin', 'rb').read()
sys.stdout.reconfigure(line_buffering=True)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = SMP; cy.max_bounces = 7; cy.diffuse_bounces = 7; cy.use_adaptive_sampling = False; cy.sample_clamp_indirect = 6; cy.caustics_reflective = cy.caustics_refractive = False
mt = bpy.data.materials.new('m'); mt.use_nodes = True; nt = mt.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); d = nt.nodes.new('ShaderNodeBsdfDiffuse'); a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'renk'; nt.links.new(a.outputs[0], d.inputs[0]); nt.links.new(d.outputs[0], o.inputs[0])
A = lambda off, n, t: np.frombuffer(B, t, n, off); obs = []
for k, m in enumerate(J):
    n, t = m['n'], m['t']; P = A(m['p'], n*3, np.float32).reshape(-1, 3); N = A(m['nn'], n*3, np.float32).reshape(-1, 3); C = A(m['c'], n*3, np.float32).reshape(-1, 3); I = A(m['i'], t*3, np.uint32)
    me = bpy.data.meshes.new(str(k)); me.vertices.add(n); me.vertices.foreach_set('co', (P[:, [0, 2, 1]]*[1, -1, 1]).astype(np.float32).ravel()); me.loops.add(t*3); me.loops.foreach_set('vertex_index', I.astype(np.int32)); me.polygons.add(t); me.polygons.foreach_set('loop_start', np.arange(0, t*3, 3, dtype=np.int32)); me.update(calc_edges=True)
    me.normals_split_custom_set_from_vertices((N[:, [0, 2, 1]]*[1, -1, 1]).tolist()); c = me.color_attributes.new('renk', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.c_[C, np.ones(n)].astype(np.float32).ravel()); l = me.color_attributes.new('isik', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = l; me.materials.append(mt)
    ob = bpy.data.objects.new(str(k), me); sc.collection.objects.link(ob); obs.append(ob)
    if m['say']: ob.visible_diffuse = ob.visible_shadow = ob.visible_glossy = ob.visible_transmission = False
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background'] if 'Background' in w.node_tree.nodes else w.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value = (.62, .8, 1, 1); bg.inputs[1].default_value = 1.7
sd = bpy.data.lights.new('s', 'SUN'); sd.energy = 8.5*1.25; sd.color = (1, .67, .33); sd.angle = .01; s = bpy.data.objects.new('s', sd); sc.collection.objects.link(s); v = Vector((60, 28, 42)); s.rotation_euler = v.to_track_quat('Z', 'Y').to_euler()  # oyun (60,42,-28)
pd = bpy.data.lights.new('l', 'POINT'); pd.energy = 4*math.pi*95; pd.color = (1, .66, .3); pd.shadow_soft_size = .6; pl = bpy.data.objects.new('l', pd); sc.collection.objects.link(pl); pl.location = (2, -1, 21.4)
for loc, (w1, h1) in (((30.4, 2, 17.5), (14, 11)), ((30.4, -13.5, 10.25), (8, 20.5))):  # pencere ve kapı: gök ışığı kapısı
    ad = bpy.data.lights.new('p', 'AREA'); ad.shape = 'RECTANGLE'; ad.size = w1; ad.size_y = h1; ad.cycles.is_portal = True; ao = bpy.data.objects.new('p', ad); sc.collection.objects.link(ao); ao.location = loc; ao.rotation_euler = (math.pi/2, 0, math.pi/2)
dis = [np.median(A(m['p'], m['n']*3, np.float32)[::3]) > 45 for m in J]
use = [o for o, m in zip(obs, J) if not m['gok']]; ic = [o for o, m, d in zip(obs, J, dis) if not m['gok'] and not d]; print(len(use), len(ic))
def bake(f, use, smp):
    cy.samples = smp
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in use]; bpy.context.view_layer.objects.active = use[0]; sc.render.bake.target = 'VERTEX_COLORS'; t0 = time.time(); bpy.ops.object.bake(type='DIFFUSE', pass_filter=f, target='VERTEX_COLORS'); print('bake', f, time.time()-t0, flush=True); R = []
    for o, m in zip(obs, J): x = np.zeros(m['n']*4, np.float32); o.data.color_attributes['isik'].data.foreach_get('color', x); R.append(x.reshape(-1, 4)[:, :3].copy())
    return R
on = lambda x, y, z: (setattr(s, 'hide_render', not x), setattr(pl, 'hide_render', not y), setattr(bg.inputs[1], 'default_value', 1.0 if z else 0))
on(1, 0, 0); np.save('bl/g_gunes.npy', np.concatenate(bake({'INDIRECT'}, ic, 5*SMP)))
on(0, 0, 1); np.save('bl/g_gok.npy', np.concatenate(bake({'DIRECT', 'INDIRECT'}, use, 5*SMP)))
on(0, 1, 0); np.save('bl/g_lamba.npy', np.concatenate(bake({'DIRECT', 'INDIRECT'}, ic, 2*SMP)))
