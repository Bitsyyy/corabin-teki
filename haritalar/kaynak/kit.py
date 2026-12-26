"""Çorabın Teki harita araç takımı. Blender içinde her şey oyun eksenlerinde (Y yukarı) kurulur."""
import bpy, bmesh, math, json, os, random
import numpy as np
from mathutils import Vector as V, Quaternion as Q, Matrix as M, Euler
from mathutils import noise as mn
R = random.Random(7)
pi = math.pi
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
class Map:
    def __init__(s, ad):
        s.ad=ad; s.mats={}; s.col=[]; s.grabs=[]; s.zones=[]; s.movers=[]; s.cp=[]; s.sesler=[]; s.kisim=[]; s.objs=[]; s.lmk=1.0; s.node=None; s.off=None; s.extra={}
        s.xf=[M.Identity(4)]
        reset()
K=None
def yeni(ad):
    global K; K=Map(ad); return K
# ---- malzeme: tex (doku adı), renk (sRGB hex), uv (birim başına tekrar), rough, metal
def mat(ad, renk='#ffffff', tex=None, uv=.25, rough=.8, metal=0, nor=1, emis=0, alpha=1, kumas=0, fit=0, ruzgar=0, cift=0, **kw):
    if ad in K.mats: return ad
    K.mats[ad]=dict(renk=renk,tex=tex,uv=uv,rough=rough,metal=metal,nor=nor,emis=emis,alpha=alpha,kumas=kumas,fit=fit,ruzgar=ruzgar,cift=cift or kumas,**kw)
    m=bpy.data.materials.new(ad); K.mats[ad]['_m']=m
    return ad
def hexlin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]
# ---- dönüşüm yığını
class at:
    def __init__(s,p=(0,0,0),r=(0,0,0),sc=1):
        s.m=M.LocRotScale(V(p),Euler([math.radians(a) for a in r],'XYZ').to_quaternion(),V((sc,sc,sc)) if not hasattr(sc,'__len__') else V(sc))
    def __enter__(s): K.xf.append(K.xf[-1]@s.m); return s
    def __exit__(s,*a): K.xf.pop()
class dugum:
    """içindeki parçalar ayrı düğüme gider (hareketli); mover=True ise çarpışmalar da ona bağlanır"""
    def __init__(s,ad,p=(0,0,0),r=(0,0,0),mover=True): s.ad=ad;s.p=p;s.mv=mover;s.t=at(p,r)
    def __enter__(s):
        s.t.__enter__(); s.old=(K.node,K.off); K.node=s.ad; K.off=K.xf[-1].copy()
        s.i=(len(K.col),len(K.grabs),len(K.zones)); return s
    def __exit__(s,*a):
        s.t.__exit__(); q=K.off.to_quaternion()
        if s.mv: K.movers.append(dict(id=s.ad,p=list(K.off.translation),q=[q.x,q.y,q.z,q.w],colliderIds=[c['id'] for c in K.col[s.i[0]:]],grabIds=[c['id'] for c in K.grabs[s.i[1]:]],zoneIds=[c['id'] for c in K.zones[s.i[2]:]]))
        else: K.extra.setdefault('dugum',{})[s.ad]=dict(p=list(K.off.translation),q=[q.x,q.y,q.z,q.w])
        K.node,K.off=s.old
def disa(bm):
    """yüzleri dışa çevir; Blender kapalı parçayı arada ters bırakabildiği için hacim işaretiyle doğrula"""
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if all(e.is_manifold for e in bm.edges) and bm.calc_volume(signed=True)<0: bmesh.ops.reverse_faces(bm,faces=bm.faces); K.ters=getattr(K,'ters',0)+1
def emit(me, m, uv='box', keep=False, sharp=40, wn=False, smooth=True):
    """mesh (yerel) -> sahne nesnesi. uv='box' ise dünya ölçülü kutu izdüşüm"""
    mm=K.xf[-1]; info=K.mats[m]
    sc=mm.to_scale()
    if me.uv_layers.active is None or uv=='box':
        if me.uv_layers.active is None: me.uv_layers.new(name='UVMap')
        n=len(me.loops); co=np.empty(len(me.vertices)*3,'f'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)*np.array(sc)
        li=np.empty(n,'i'); me.loops.foreach_get('vertex_index',li)
        fn=np.empty(len(me.polygons)*3,'f'); me.polygons.foreach_get('normal',fn); fn=np.abs(fn.reshape(-1,3))
        lt=np.empty(len(me.polygons),'i'); me.polygons.foreach_get('loop_total',lt)
        ax=np.repeat(fn.argmax(1),lt); p=co[li]; k=info['uv']
        u=np.where(ax==0,p[:,2],p[:,0]); v=np.where(ax==1,p[:,2],p[:,1])
        if info.get('don'): u,v=v,u
        o=(R.random(),R.random()) if info.get('kay',1) else (0,0)
        me.uv_layers.active.data.foreach_set('uv',np.stack([u*k+o[0],v*k+o[1]],1).astype('f').ravel())
    me.uv_layers.active.name='UVMap'
    me.materials.clear(); me.materials.append(info['_m'])
    me.polygons.foreach_set('use_smooth',[smooth]*len(me.polygons))
    if smooth and sharp<180: me.set_sharp_from_angle(angle=math.radians(sharp))
    ob=bpy.data.objects.new('o%d'%len(K.objs),me); ob.matrix_world=mm
    bpy.context.scene.collection.objects.link(ob)
    if wn:
        md=ob.modifiers.new('w','WEIGHTED_NORMAL'); md.keep_sharp=True; md.weight=100
    ob['lmk']=K.lmk; ob['mat']=m; ob['node']=K.node or ''
    K.objs.append(ob); return ob
def frombm(bm,m,**k):
    disa(bm) if k.pop('recalc',True) else None
    me=bpy.data.meshes.new('m'); bm.to_mesh(me); bm.free(); return emit(me,m,**k)
def _q(mm): q=mm.to_quaternion(); return [q.x,q.y,q.z,q.w]
def cbox(c,h,mat='wood',r=(0,0,0),**k):
    with at(c,r):
        mm=K.xf[-1]; s=mm.to_scale(); d=dict(id='c%d'%len(K.col),type='box',c=list(mm.translation),q=_q(mm),h=[max(h[i]*s[i],.075) for i in range(3)],mat=mat,**k); K.col.append(d); return d
def ccyl(c,r_,hh,mat='metal',r=(0,0,0),type='cyl',**k):
    with at(c,r):
        mm=K.xf[-1]; s=mm.to_scale().x; d=dict(id='c%d'%len(K.col),type=type,c=list(mm.translation),q=_q(mm),r=r_*s,hh=hh*s,mat=mat,**k); K.col.append(d); return d
def grab(p,kind='peg',n=(0,1,0),r=.7,a=None,b=None):
    mm=K.xf[-1]; d=dict(id='g%d'%len(K.grabs),p=list(mm@V(p)),r=r,n=list((mm.to_3x3()@V(n)).normalized()),kind=kind)
    if a: d['a']=list(mm@V(a)); d['b']=list(mm@V(b))
    K.grabs.append(d); return d
def zone(type,c,h,**k):
    mm=K.xf[-1]@M.Translation(V(c)); d=dict(id=k.pop('id','z%d'%len(K.zones)),type=type,c=list(mm.translation),q=_q(mm),h=list(h),**k); K.zones.append(d); return d
def ses(id,p,loop=True): K.sesler.append(dict(id=id,p=list(K.xf[-1]@V(p)),loop=loop))
def cpoint(c,h,s1,s2,yaw=0): K.cp.append(dict(id='k%d'%len(K.cp),c=list(c),h=list(h),spawns=[dict(p=list(s1),yaw=yaw),dict(p=list(s2),yaw=yaw)]))
def kisim(ad,c,h): K.kisim.append(dict(ad=ad,c=list(c),h=list(h)))
# ---- temel biçimler
def rbox(c,s,m,b=.08,seg=2,r=(0,0,0),col=None,taper=None,**k):
    """c merkez, s tam ölçü"""
    with at(c,r):
        bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1)
        for v in bm.verts:
            v.co=V((v.co.x*s[0],v.co.y*s[1],v.co.z*s[2]))
            if taper and v.co.y>0: v.co.x*=taper; v.co.z*=taper
        b=min(b,min(s)*.45)
        if b>0: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=b,segments=seg,profile=.5,affect='EDGES')
        o=frombm(bm,m,wn=b>0,sharp=60,**k)
        if col: cbox((0,0,0),[x/2 for x in s],col)
        return o
def lathe(prof,m,c=(0,0,0),n=28,r=(0,0,0),sharp=35,uvx=None,**k):
    """prof: [(yarıçap,y)...] alttan üste"""
    with at(c,r):
        info=K.mats[m]; P=np.array(prof,float); L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; mr=P[:,0].max()
        verts=[];faces=[];uvs=[]
        for i,(rr,y) in enumerate(P):
            for j in range(n):
                a=2*pi*j/n; verts.append((max(rr,1e-4)*math.cos(a),y,max(rr,1e-4)*math.sin(a)))
        kk=info['uv']; tx=max(1,round(2*pi*mr*kk)) if not info['fit'] else info.get('tu',1); vy=kk if not info['fit'] else 1/max(L[-1],1e-6)
        for i in range(len(P)-1):
            for j in range(n):
                a,b=i*n+j,i*n+(j+1)%n; faces.append((a,a+n,b+n,b))
                u0,u1=1-j/n,1-(j+1)/n; uvs+= [(u0*tx,L[i]*vy),(u0*tx,L[i+1]*vy),(u1*tx,L[i+1]*vy),(u1*tx,L[i]*vy)]
        me=bpy.data.meshes.new('m'); me.from_pydata(verts,[],faces); me.uv_layers.new(name='UVMap').data.foreach_set('uv',np.array(uvs,'f').ravel())
        return emit(me,m,uv='keep',sharp=sharp,**k)
def cyl(c,r_,h,m,b=.05,n=24,r=(0,0,0),col=None,r2=None,**k):
    r2=r2 or r_; b=min(b,r_*.4,h*.4)
    o=lathe([(0,-h/2),(r_-b,-h/2),(r_-b*.3,-h/2+b*.3),(r_,-h/2+b),(r2,h/2-b),(r2-b*.3,h/2-b*.3),(r2-b,h/2),(0,h/2)],m,c,n,r,sharp=50,**k)
    if col: ccyl(c,max(r_,r2),h/2,col,r)
    return o
def ball(c,rad,m,n=16,sq=(1,1,1),r=(0,0,0),nz=0,seed=0,freq=1.5,**k):
    with at(c,r):
        bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=n,v_segments=max(6,n//2+2),radius=1)
        rr=rad if hasattr(rad,'__len__') else (rad,)*3
        for v in bm.verts:
            f=1+(mn.noise(v.co*freq+V((seed*7.1,seed,0)))*nz if nz else 0)
            v.co=V((v.co.x*rr[0]*sq[0]*f,v.co.z*rr[1]*sq[1]*f,-v.co.y*rr[2]*sq[2]*f))
        return frombm(bm,m,sharp=180,**k)
def smoothpath(pts,sub=6,closed=False):
    P=[V(p) for p in pts]; out=[]
    n=len(P); rng=range(n if closed else n-1)
    for i in rng:
        p1,p2=P[i],P[(i+1)%n]; p0=P[i-1] if (i or closed) else p1*2-p2; p3=P[(i+2)%n] if (closed or i+2<n) else p2*2-p1
        for j in range(sub):
            t=j/sub; out.append(.5*((2*p1)+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3))
    if not closed: out.append(P[-1])
    return out
def tube(pts,rad,m,n=8,closed=False,cap=True,flat=1,**k):
    P=[V(p) for p in pts]; N=len(P); info=K.mats[m]
    T=[]
    for i in range(N):
        a=P[(i-1)%N] if (closed or i) else P[i]; b=P[(i+1)%N] if (closed or i<N-1) else P[i]
        t=(b-a); T.append(t.normalized() if t.length>1e-9 else V((0,1,0)))
    up=V((0,1,0)) if abs(T[0].y)<.9 else V((1,0,0)); nrm=T[0].cross(up).normalized(); verts=[];L=0;uvrow=[]
    frames=[]
    for i in range(N):
        if i:
            q=T[i-1].rotation_difference(T[i]); nrm=(q@nrm).normalized(); L+=(P[i]-P[i-1]).length
        nrm=(nrm-T[i]*nrm.dot(T[i])).normalized(); bi=T[i].cross(nrm); rr=rad(i/(N-1)) if callable(rad) else rad
        for j in range(n):
            a=2*pi*j/n; verts.append(P[i]+nrm*math.cos(a)*rr+bi*math.sin(a)*rr*flat)
        uvrow.append(L)
    faces=[];uvs=[]; rr0=rad(.5) if callable(rad) else rad; kk=info['uv']; tx=max(1,round(2*pi*rr0*kk))
    for i in range(N if closed else N-1):
        l0=uvrow[i]; l1=uvrow[i+1] if i<N-1 else L+(P[0]-P[-1]).length; i2=(i+1)%N
        for j in range(n):
            j2=(j+1)%n; faces.append((i*n+j,i*n+j2,i2*n+j2,i2*n+j)); uvs+=[(j/n*tx,l0*kk),((j+1)/n*tx,l0*kk),((j+1)/n*tx,l1*kk),(j/n*tx,l1*kk)]
    if cap and not closed:
        faces.append(tuple(range(n))[::-1]); faces.append(tuple((N-1)*n+j for j in range(n))); uvs+=[(0,0)]*(2*n)
    me=bpy.data.meshes.new('m'); me.from_pydata(verts,[],faces); me.uv_layers.new(name='UVMap').data.foreach_set('uv',np.array(uvs,'f').ravel())
    bm=bmesh.new(); bm.from_mesh(me); disa(bm); bm.to_mesh(me); bm.free()
    return emit(me,m,uv='keep',sharp=60,**k)
def grid(fn,nu,nv,m,uvk=None,closed_u=False,hem=None,hemm=None,recalc=False,flip=False,**k):
    """fn(u,v)->(x,y,z), u,v 0..1. uvk: (ku,kv) doku tekrarı"""
    info=K.mats[m]; uvk=uvk or (1,1); verts=[tuple(fn(i/nu,j/nv)) for j in range(nv+1) for i in range(nu+1)]
    faces=[];uvs=[]; w=nu+1
    for j in range(nv):
        for i in range(nu):
            f=[(i,j),(i+1,j),(i+1,j+1),(i,j+1)]
            if flip: f=f[::-1]
            faces.append([b*w+a for a,b in f]); uvs+=[(a/nu*uvk[0],b/nv*uvk[1]) for a,b in f]
    me=bpy.data.meshes.new('m'); me.from_pydata(verts,[],faces); me.uv_layers.new(name='UVMap').data.foreach_set('uv',np.array(uvs,'f').ravel())
    o=emit(me,m,uv='keep',sharp=180,**k)
    if hem:
        ring=[verts[i] for i in range(nu+1)]+[verts[j*w+nu] for j in range(1,nv+1)]+[verts[nv*w+i] for i in range(nu-1,-1,-1)]+[verts[j*w] for j in range(nv-1,0,-1)]
        tube(ring,hem,hemm or m,n=5,closed=True)
    return o
def prism(poly,d,m,c=(0,0,0),r=(0,0,0),b=.05,seg=2,**k):
    """poly: [(x,y)] düzlemde, z boyunca d kalınlık"""
    with at(c,r):
        bm=bmesh.new(); vs=[bm.verts.new((x,y,-d/2)) for x,y in poly]; f=bm.faces.new(vs)
        e=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,0,d))
        disa(bm)
        if b: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if len(e.link_faces)==2 and e.calc_face_angle(0)>.5],offset=b,segments=seg,profile=.5,affect='EDGES')
        bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>4])
        return frombm(bm,m,wn=True,sharp=60,**k)
def decal(c,w,h,m,r=(0,0,0)):
    """görsel etiketi: +Z yüzüne bakar, uv 0..1"""
    with at(c,r):
        me=bpy.data.meshes.new('m'); me.from_pydata([(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[],[(0,1,2,3)])
        me.uv_layers.new(name='UVMap').data.foreach_set('uv',[0,0,1,0,1,1,0,1]); return emit(me,m,uv='keep')
def hangrope(a,b,sag,n=24):
    a,b=V(a),V(b); return [a.lerp(b,i/n)-V((0,sag*4*(i/n)*(1-i/n),0)) for i in range(n+1)]
def rot(p,a): c,s=math.cos(a),math.sin(a); return (p[0]*c-p[1]*s,p[0]*s+p[1]*c)

def toplu(m,V_,F_):
    """çok sayıda minik parçayı tek nesnede biriktir (düz uv)"""
    mm=np.array(K.xf[-1]); v=np.asarray(V_,float); v=v@mm[:3,:3].T+mm[:3,3]
    d=K.extra.setdefault('_t',{}).setdefault((m,K.node,K.lmk),([],[],[0])); d[1].extend([[i+d[2][0] for i in f] for f in F_]); d[0].append(v); d[2][0]+=len(v)
def bosalt():
    for (m,nd,lk),(v,f,_) in K.extra.pop('_t',{}).items():
        me=bpy.data.meshes.new('t'); me.from_pydata([tuple(x) for x in np.concatenate(v)],[],f); xf,K.xf=K.xf,[M.Identity(4)]; o=emit(me,m,sharp=180); o['node']=nd or ''; o['lmk']=lk; K.xf=xf

def ydecal(c,w,h,m,a=0):
    """yere/üste yatık görsel, a: dikey eksende dönüş"""
    with at(c,(0,a,0)): decal((0,0,0),w,h,m,(-90,0,0))

def disk(c,r,m,a=0,n=48):
    with at(c,(0,a,0)):
        me=bpy.data.meshes.new('m'); P=[(math.cos(2*pi*i/n),math.sin(2*pi*i/n)) for i in range(n)]; me.from_pydata([(x*r,0,-y*r) for x,y in P],[],[tuple(range(n))]); me.uv_layers.new(name='UVMap').data.foreach_set('uv',[q for x,y in P for q in (.5+x*.49,.5+y*.49)]); return emit(me,m,uv='keep')
