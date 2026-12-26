"""UV2, ışık pişirme, glb dışa aktarma"""
from kit import *
import kit, time, subprocess, base64
from PIL import Image, ImageFilter
def birlestir():
    """durağanları tek nesnede, hareketlileri düğüm başına birleştir"""
    K=kit.K; kit.bosalt(); dg=bpy.context.evaluated_depsgraph_get(); gr={}
    for o in K.objs:
        ev=o.evaluated_get(dg); me=bpy.data.meshes.new_from_object(ev,preserve_all_data_layers=True,depsgraph=dg)
        nd=o['node']; mm=o.matrix_world.copy()
        if nd:
            base=next((m for m in K.movers if m['id']==nd),None) or K.extra['dugum'][nd]
            q=base['q']; mm=(M.LocRotScale(V(base['p']),Q((q[3],q[0],q[1],q[2])),V((1,1,1)))).inverted()@mm
        me.transform(mm); 
        if mm.determinant()<0: me.flip_normals()
        me.attributes.new('lmk','FLOAT','FACE').data.foreach_set('value',[o['lmk']]*len(me.polygons)); n2=bpy.data.objects.new(o.name+'e',me); gr.setdefault(nd,[]).append((n2,o['mat']))
    for o in K.objs: bpy.data.objects.remove(o)
    K.objs=[]; out={}
    sc=bpy.context.scene
    for nd,l in gr.items():
        for o,_ in l: sc.collection.objects.link(o)
        bpy.ops.object.select_all(action='DESELECT')
        for o,_ in l: o.select_set(True)
        bpy.context.view_layer.objects.active=l[0][0]
        if len(l)>1: bpy.ops.object.join()
        ob=bpy.context.view_layer.objects.active; ob.name=nd or 'duragan'; out[nd]=ob
        if nd:
            base=next((m for m in K.movers if m['id']==nd),None) or K.extra['dugum'][nd]; q=base['q']
            ob.rotation_mode='QUATERNION'; ob.location=base['p']; ob.rotation_quaternion=(q[3],q[0],q[1],q[2])
    bpy.context.view_layer.update()
    tri=sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in out.values()); print('ucgen',tri,'dugum',len(out))
    from collections import Counter; c=Counter()
    for o in out.values():
        for p in o.data.polygons: c[o.material_slots[p.material_index].name]+=len(p.vertices)-2
    print(c.most_common(16)); return out
def ortalama(tex):
    p='/root/w/tex/%s_diff.jpg'%tex; 
    if not os.path.exists(p): p='/root/w/doku/%s.png'%tex
    if not os.path.exists(p): return (1,1,1)
    a=np.asarray(Image.open(p).convert('RGB').resize((32,32)),float)/255; return tuple((a**2.2).reshape(-1,3).mean(0))
def malzemeler(GRI):
    for ad,i in kit.K.mats.items():
        m=i['_m']; m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); out=nt.nodes.new('ShaderNodeOutputMaterial')
        c=hexlin(i['renk'])
        if i['tex'] and i['tex'] not in GRI: c=[a*b for a,b in zip(c,ortalama(i['tex']))]
        elif i['tex']: c=[a*.85 for a in c]
        if i.get('saydam_pisir'): s=nt.nodes.new('ShaderNodeBsdfTransparent')
        elif i['emis']:
            s=nt.nodes.new('ShaderNodeEmission'); s.inputs[0].default_value=(*c,1); s.inputs[1].default_value=i.get('isik',i['emis'])
        elif i['alpha']<1:
            s=nt.nodes.new('ShaderNodeBsdfTransparent'); s.inputs[0].default_value=(.95,.95,.95,1)
        else:
            s=nt.nodes.new('ShaderNodeBsdfDiffuse'); s.inputs[0].default_value=(*c,1)
        nt.links.new(s.outputs[0],out.inputs[0])
def uv2(ob,N,pay=3):
    for o in bpy.context.scene.objects:   # hareketlilerde ışık haritası yok
        if o.type=='MESH' and o!=ob and 'UV2' in o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers['UV2'])
    me=ob.data; me.uv_layers.active=me.uv_layers['UV2']; fl=np.empty(len(me.polygons),'f'); me.attributes['acik'].data.foreach_get('value',fl); print('hazir acilim',float(fl.mean()))
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active=ob
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_mode(type='FACE'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT'); me=ob.data; me.polygons.foreach_set('select',fl<.5); me.update(); bpy.ops.object.mode_set(mode='EDIT')
    t=time.time(); bpy.ops.uv.smart_project(angle_limit=math.radians(72),island_margin=0,area_weight=0,scale_to_bounds=False)
    bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale()
    bpy.ops.object.mode_set(mode='OBJECT'); me=ob.data; np_=len(me.polygons); f=np.empty(np_,'f'); me.attributes['lmk'].data.foreach_get('value',f); lt=np.empty(np_,'i'); me.polygons.foreach_get('loop_total',lt)
    u=np.empty(len(me.loops)*2,'f'); me.uv_layers['UV2'].data.foreach_get('uv',u); u=(u.reshape(-1,2)*np.repeat(f,lt)[:,None]).astype('f'); me.uv_layers['UV2'].data.foreach_set('uv',u.ravel())
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True,margin_method='FRACTION',margin=pay/N/2,shape_method='AABB')
    bpy.ops.object.mode_set(mode='OBJECT'); print('uv2',round(time.time()-t))
def pisir(ob,N,spp,sunlar,ad):
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=spp; sc.cycles.max_bounces=5; sc.cycles.diffuse_bounces=4; sc.cycles.transparent_max_bounces=16
    sc.cycles.use_adaptive_sampling=False; sc.render.bake.margin=6; sc.render.bake.use_clear=True; sc.cycles.sample_clamp_indirect=6
    mats=[s.material for s in ob.material_slots]; ob.data.uv_layers.active=ob.data.uv_layers['UV2']
    res=0
    for tur in (('INDIRECT',True),('DIRECT',False)):
        im=bpy.data.images.new('lm'+tur[0],N,N,float_buffer=True,alpha=True); 
        for m in mats:
            nt=m.node_tree; n=nt.nodes.get('BK') or nt.nodes.new('ShaderNodeTexImage'); n.name='BK'; n.image=im; nt.nodes.active=n
        for s in sunlar: s.hide_render=not tur[1]
        t=time.time(); bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active=ob
        bpy.ops.object.bake(type='DIFFUSE',pass_filter={tur[0]})
        a=np.empty(N*N*4,'f'); im.pixels.foreach_get(a); a=a.reshape(N,N,4); print(tur,round(time.time()-t),a[...,:3].mean()); res=res+a[...,:3]
    for s in sunlar: s.hide_render=False
    return res
def yaz_lm(a,yol,range_=None):
    m=(a.sum(2)>0).astype('f'); 
    def bl(x):
        for ax in (0,1): x=(np.roll(x,1,ax)+2*x+np.roll(x,-1,ax))/4
        return x
    w=bl(bl(m)); b=np.stack([bl(bl(a[...,i]*m)) for i in range(3)],2)/np.maximum(w,1e-4)[...,None]; a=np.where((w>0)[...,None],b,a)
    r=range_ or float(np.percentile(a[m>0],99.7)); x=np.clip(a/r,0,1); x=np.where(x<=.0031308,x*12.92,1.055*x**(1/2.4)-.055)
    med=x[m>0].mean(0); x=np.where((w>0)[...,None],x,med)
    Image.fromarray((x[::-1]*255+.5).astype('u1')).save(yol,quality=80,method=6); print('lm',yol,'aralik',r,os.path.getsize(yol)//1024,'KB'); return r
def cevre(p,yol,W=512,spp=48):
    sc=bpy.context.scene; cd=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cd); sc.collection.objects.link(co); cd.type='PANO'; cd.panorama_type='EQUIRECTANGULAR'; cd.clip_start=.05; cd.clip_end=2000
    co.location=p; co.rotation_euler=(0,pi/2*-1,0); sc.camera=co; sc.render.resolution_x=W; sc.render.resolution_y=W//2; sc.render.resolution_percentage=100
    sc.cycles.samples=spp; sc.cycles.use_denoising=True; sc.render.image_settings.file_format='HDR' if 0 else 'OPEN_EXR'; sc.view_settings.view_transform='Raw' if 0 else 'Standard'
    sc.render.filepath='/root/w/out/env_'+kit.K.ad+'.exr'; bpy.ops.render.render(write_still=True)
    im=bpy.data.images.load('/root/w/out/env_'+kit.K.ad+'.exr'); a=np.empty(W*W//2*4,'f'); im.pixels.foreach_get(a); a=a.reshape(W//2,W,4)[...,:3]
    r=float(max(1,np.percentile(a,99.5))); x=np.clip(a/r,0,1); x=np.where(x<=.0031308,x*12.92,1.055*x**(1/2.4)-.055); Image.fromarray((x[::-1]*255).astype('u1')).save(yol,quality=92); return r
def aktar(ad,glb):
    bpy.ops.object.select_all(action='DESELECT')
    for o in bpy.context.scene.objects:
        if o.type=='MESH': o.select_set(True)
    for m in bpy.data.materials:
        if m.node_tree: nt=m.node_tree; nt.nodes.clear(); a=nt.nodes.new('ShaderNodeBsdfPrincipled'); b=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(a.outputs[0],b.inputs[0])
    ob=bpy.data.objects['duragan']; me=ob.data; f=np.empty(len(me.polygons),'f'); me.attributes['lmk'].data.foreach_get('value',f)
    if (f<.2).any():   # uzak şehir ayrı düğüm: gölge düşürmez
        bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active=ob; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
        me.polygons.foreach_set('select',f<.2); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT')
        for o in bpy.context.selected_objects:
            if o!=ob: o.name='duragan_uzak'
    for o in bpy.context.scene.objects:
        if o.type=='MESH': o.select_set(True)
    raw='/root/w/out/%s_ham.glb'%ad
    bpy.ops.export_scene.gltf(filepath=raw,export_yup=False,use_selection=True,export_materials='EXPORT',export_image_format='NONE',export_normals=True,export_texcoords=True,export_apply=False,export_animations=False)
    print('ham',os.path.getsize(raw)//1024,'KB'); return raw
