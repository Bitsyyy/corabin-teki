"""Çorabın Teki harita araç takımı. Blender içinde her şey oyun eksenlerinde (Y yukarı) kurulur."""
import bpy, bmesh, math, json, os, random, sys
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
    if sum(len(e.link_faces)<2 for e in bm.edges)<.02*len(bm.edges) and bm.calc_volume(signed=True)<0: bmesh.ops.reverse_faces(bm,faces=bm.faces); K.ters=getattr(K,'ters',0)+1
def _satir():
    f=sys._getframe(2); son=''
    while f:
        n=os.path.basename(f.f_code.co_filename)
        if n in ('ipi.py','yatak.py','cekmece.py','oda.py','esya.py'): son+=('<' if son else '')+n[:-3]+':%d'%f.f_lineno
        f=f.f_back
    return son
def _harita(me,sc,uv):
    """UV2: torna, boru, küre ve kumaşlarda ışık haritası parçanın kendi açılımını kullanır (dikiş izi azalır); ötekiler sonradan smart_project alır"""
    nf=len(me.polygons); fl=np.zeros(nf,'f'); var='UV2' in me.uv_layers
    if var or uv!='box':
        nl=len(me.loops); u=np.empty(nl*2,'f'); (me.uv_layers['UV2'] if var else me.uv_layers['UVMap']).data.foreach_get('uv',u); u=u.reshape(-1,2).astype(float)
        ls=np.empty(nf,'i'); lt=np.empty(nf,'i'); me.polygons.foreach_get('loop_start',ls); me.polygons.foreach_get('loop_total',lt); vi=np.empty(nl,'i'); me.loops.foreach_get('vertex_index',vi)
        co=np.empty(len(me.vertices)*3,'f'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)*np.array(sc); nx=np.arange(nl)+1; nx[ls+lt-1]=ls
        d=u[nx]-u; L=np.linalg.norm(co[vi[nx]]-co[vi],axis=1); a=np.abs(d); U=(a[:,0]>1e-5)&(a[:,1]<a[:,0]*.02)&(L>1e-4); W=(a[:,1]>1e-5)&(a[:,0]<a[:,1]*.02)&(L>1e-4)
        al=np.add.reduceat(u[:,0]*u[nx][:,1]-u[nx][:,0]*u[:,1],ls)/2
        if U.sum()>1 and W.sum()>1:
            u=u*[np.percentile(L[U]/a[U,0],70),np.median(L[W]/a[W,1])]; fl=(np.abs(al)>1e-9).astype('f')
            if not var: me.uv_layers.new(name='UV2'); 
            me.uv_layers['UV2'].data.foreach_set('uv',u.astype('f').ravel())
    if 'UV2' not in me.uv_layers: me.uv_layers.new(name='UV2')
    me.uv_layers.active=me.uv_layers['UVMap']
    if 'acik' not in me.attributes: me.attributes.new('acik','FLOAT','FACE')
    me.attributes['acik'].data.foreach_set('value',fl)
AHSAP={'oak_veneer_01','plywood'}
def emit(me, m, uv='box', keep=False, sharp=40, wn=False, smooth=True):
    """mesh (yerel) -> sahne nesnesi. uv='box' ise dünya ölçülü kutu izdüşüm"""
    mm=K.xf[-1]; info=K.mats[m]
    sc=mm.to_scale()
    if 'UV2' in me.uv_layers: me.uv_layers.active=me.uv_layers['UVMap']
    if me.uv_layers.active is None or uv=='box':
        if me.uv_layers.active is None: me.uv_layers.new(name='UVMap')
        n=len(me.loops); co=np.empty(len(me.vertices)*3,'f'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)*np.array(sc)
        li=np.empty(n,'i'); me.loops.foreach_get('vertex_index',li)
        fn=np.empty(len(me.polygons)*3,'f'); me.polygons.foreach_get('normal',fn); fn=np.abs(fn.reshape(-1,3))
        lt=np.empty(len(me.polygons),'i'); me.polygons.foreach_get('loop_total',lt)
        ax=np.repeat(fn.argmax(1),lt); p=co[li]; k=info['uv']
        u=np.where(ax==0,p[:,2],p[:,0]); v=np.where(ax==1,p[:,2],p[:,1])
        if info.get('don'): u,v=v,u
        elif info['tex'] in AHSAP and len(co):   # damar (doku v yönü) yüzeyin uzun kenarı boyunca aksın
            e=co.max(0)-co.min(0); eu=np.where(ax==0,e[2],e[0]); ev=np.where(ax==1,e[2],e[1]); d=eu>ev*1.05; u,v=np.where(d,v,u),np.where(d,u,v)
        o=(R.random(),R.random()) if info.get('kay',1) else (0,0)
        me.uv_layers.active.data.foreach_set('uv',np.stack([u*k+o[0],v*k+o[1]],1).astype('f').ravel())
    me.uv_layers.active.name='UVMap'; _harita(me,sc,uv)
    me.materials.clear(); me.materials.append(info['_m'])
    me.polygons.foreach_set('use_smooth',[smooth]*len(me.polygons))
    if smooth and sharp<180: me.set_sharp_from_angle(angle=math.radians(sharp))
    ob=bpy.data.objects.new('o%d'%len(K.objs),me); ob.matrix_world=mm
    bpy.context.scene.collection.objects.link(ob)
    if wn:
        md=ob.modifiers.new('w','WEIGHTED_NORMAL'); md.keep_sharp=True; md.weight=100
    ob['satir']=_satir(); ob['lmk']=K.lmk; ob['mat']=m; ob['node']=K.node or ''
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
        mm=K.xf[-1]; s=mm.to_scale(); d=dict(id='c%d'%len(K.col),type=type,c=list(mm.translation),q=_q(mm),r=r_*s.x,hh=hh*s.y,mat=mat,**k); K.col.append(d); return d
def elips(c,rad,mat='cloth',r=(0,0,0)):
    """yastık, kedi gibi yumuşak yumrular: yan yana kapsüller"""
    with at(c,r):
        rx,ry,rz=rad if hasattr(rad,'__len__') else (rad,)*3; uzx=rx>rz; L,S=(rx,rz) if uzx else (rz,rx); n=1 if S<ry*1.25 else (2 if S<ry*1.6 else (3 if S<ry*1.9 else 5))
        for i in range(n):
            o=(i-(n-1)/2)*2*(S-ry*(.92 if n<5 else .6))/max(1,n-1); q=math.sqrt(max(.1,1-(o/S)**2)); R_=ry*(q if n>1 else 1); h=max(.02,L*q-R_)
            ccyl((0,0,o) if uzx else (o,0,0),R_,h*.82 if h>.1 else h,mat,(0,0,90) if uzx else (90,0,0),type='capsule')
def yigin(prof,mat='wood',c=(0,0,0),r=(0,0,0),adim=.3):
    """torna profilinin dış yüzünü ince silindir dilimleriyle izler. prof: [(yarıçap,y)...] y artan"""
    P=sorted(((float(b),float(a)) for a,b in prof)); ys=[p[0] for p in P]; rs=[p[1] for p in P]; y0,y1=ys[0],ys[-1]; n=max(1,round((y1-y0)/adim)); dil=[]
    for i in range(n):
        a=y0+(y1-y0)*i/n; b=y0+(y1-y0)*(i+1)/n; R_=float(np.interp((a+b)/2,ys,rs))
        if dil and abs(dil[-1][2]/dil[-1][3]-R_)<.07: dil[-1][1]=b; dil[-1][2]+=R_; dil[-1][3]+=1
        else: dil.append([a,b,R_,1])
    with at(c,r):
        for a,b,s,m in dil:
            if s/m>.12: ccyl((0,(a+b)/2,0),s/m,(b-a)/2,mat)
def kabuk(fn,nu,nv,t=.14,mat='cloth',dis=1):
    """eğri yüzeyi kalınlığı t olan yatık tahtalarla izler; dis=-1 ters yana kalınlaşır"""
    for i in range(nu):
        for j in range(nv):
            a,b,c_,d=(V(fn(u,v)) for u,v in ((i/nu,j/nv),((i+1)/nu,j/nv),((i+1)/nu,(j+1)/nv),(i/nu,(j+1)/nv)))
            x=(b-a)+(c_-d); y=(d-a)+(c_-b); lx=x.length/2; ly=y.length/2
            if lx<.05 or ly<.05: continue
            n=x.cross(y).normalized(); x.normalize(); z=x.cross(n).normalized(); m=M((x,n,z)).transposed()
            K.xf.append(K.xf[-1]@M.Translation((a+b+c_+d)/4-n*dis*t/2)@m.to_4x4()); cbox((0,0,0),(lx/2+.04,t/2,ly/2+.04),mat); K.xf.pop()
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
        o=frombm(bm,m,wn=b>0,sharp=75,**k)
        if col: cbox((0,0,0),[x/2 for x in s],col)
        return o
def _yakin(): return K.lmk>=.9 and not getattr(K,'kaba',0)
class kaba:
    """içindeki parçalar otomatik sıklaştırılmaz (küçük, çok sayıda ya da uzak parçalar)"""
    def __enter__(s): K.kaba=getattr(K,'kaba',0)+1
    def __exit__(s,*a): K.kaba-=1
def _dilim(n,r_,tol=.005,ust=72):
    """yakındaki yuvarlaklar için dilim sayısı: kirişin sapması tol birimi geçmez"""
    if not _yakin(): return n
    r_=abs(r_)*K.xf[-1].to_scale().x
    if r_<.07: return n
    return max(n,min(ust,int(math.ceil(pi/math.acos(max(-1,1-min(1,tol/r_)))/2)*2)))
def _donus(a,b,c):
    p,q=b-a,c-b; return math.degrees(p.angle(q)) if p.length>1e-6 and q.length>1e-6 else 0
def _yumusat(P,closed=False,kose=48,az=9,esit=True,enaz=0):
    """yolu yalnız yumuşak dönüşlerinde sıklaştırır, bilerek konmuş köşeler kalır; her aralığa eşit bölme"""
    N=len(P); D=[_donus(P[i-1],P[i],P[(i+1)%N]) if (closed or 0<i<N-1) else 0 for i in range(N)]
    e=max([d for d in D if d<=kose] or [0])
    if e<=az: return P,1
    s0=min(5,int(math.ceil(e/az))); s=s0; out=[]; yum=lambda i:D[i] if D[i]<=kose else 0; kos=lambda i:D[i]>kose
    for i in range(N if closed else N-1):
        p1,p2=P[i],P[(i+1)%N]; p0=p1*2-p2 if (kos(i) or (not closed and i==0)) else P[i-1]; p3=p2*2-p1 if (kos((i+1)%N) or (not closed and i+2>=N)) else P[(i+2)%N]
        d=(p2-p1).length
        if not esit: s=1 if d<enaz else min(5,max(1,int(math.ceil(max(yum(i),yum((i+1)%N))/az))))
        m1=(p2-p0)*.5; m2=(p3-p1)*.5   # teğet boyu aralığı aşmasın: taşma olmaz
        if m1.length>d: m1*=d/m1.length
        if m2.length>d: m2*=d/m2.length
        for j in range(s): t=j/s; out.append((2*t**3-3*t*t+1)*p1+(t**3-2*t*t+t)*m1+(3*t*t-2*t**3)*p2+(t**3-t*t)*m2)
    if not closed: out.append(P[-1])
    return out,s
def lathe(prof,m,c=(0,0,0),n=28,r=(0,0,0),sharp=35,uvx=None,yum=True,**k):
    """prof: [(yarıçap,y)...] alttan üste"""
    with at(c,r):
        n=_dilim(n,max(p[0] for p in prof))
        if yum and K.lmk>=.3 and not getattr(K,'kaba',0) and len(prof)>3 and max(p[0] for p in prof)>.25: prof=[(max(0,v.x),v.y) for v in _yumusat([V((a,b,0)) for a,b in prof],kose=66,az=11,esit=False,enaz=.16)[0]]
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
    o=lathe([(0,-h/2),(r_-b,-h/2),(r_-b*.3,-h/2+b*.3),(r_,-h/2+b),(r2,h/2-b),(r2-b*.3,h/2-b*.3),(r2-b,h/2),(0,h/2)],m,c,n,r,sharp=50,yum=False,**k)
    if col: ccyl(c,max(r_,r2),h/2,col,r)
    return o
def ball(c,rad,m,n=16,sq=(1,1,1),r=(0,0,0),nz=0,seed=0,freq=1.5,kure=None,**k):
    """kure='y'|'x': deseni enlem-boylam sarar (dikişsiz), kutuplar o eksende; yoksa kutu izdüşüm"""
    with at(c,r):
        rr=rad if hasattr(rad,'__len__') else (rad,)*3; rr=[rr[i]*sq[i] for i in range(3)]; n=_dilim(n,max(rr),.0035,40); h=max(6,n//2+1); info=K.mats[m]
        yon=(lambda p:V((p[1],-p[0],p[2]))) if kure=='x' else (lambda p:V(p)); co=[]
        for i in range(h+1):
            t=pi*i/h; y=-math.cos(t); q=math.sin(t)
            for j in ([0] if i in (0,h) else range(n)): co.append(yon((q*math.cos(2*pi*j/n),y,q*math.sin(2*pi*j/n))))
        verts=[]
        for p in co:
            f=1+(mn.noise(V((p.x,-p.z,p.y))*freq+V((seed*7.1,seed,0)))*nz if nz else 0); verts.append((p.x*rr[0]*f,p.y*rr[1]*f,p.z*rr[2]*f))
        ix=lambda i,j:0 if i==0 else (len(co)-1 if i==h else 1+(i-1)*n+j%n); faces=[]; uvs=[]
        for i in range(h):
            for j in range(n):
                q=[(i,j,j),(i+1,j,j),(i+1,j+1,j+1),(i,j+1,j+1)]
                if i==0: q=[(0,0,j+.5)]+q[1:3]
                elif i==h-1: q=[q[0],(h,0,j+.5),q[3]]
                faces.append([ix(a,b) for a,b,_ in q]); uvs+=[(1-u/n,a/h) for a,_,u in q]
        me=bpy.data.meshes.new('m'); me.from_pydata(verts,[],faces); uv=np.array(uvs,'f'); R_=sum(rr)/3
        if kure:
            kk=info['uv']; me.uv_layers.new(name='UVMap').data.foreach_set('uv',(uv*[max(1,round(2*pi*R_*kk)),max(.5,pi*R_*kk)]).astype('f').ravel())
        else: me.uv_layers.new(name='UVMap')
        me.uv_layers.new(name='UV2').data.foreach_set('uv',(uv*[2*pi*R_,pi*R_]).astype('f').ravel()); me.uv_layers.active=me.uv_layers['UVMap']
        return emit(me,m,uv='keep' if kure else 'box',sharp=180,**k)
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
    P=[V(p) for p in pts]; info=K.mats[m]; r1=rad(.5) if callable(rad) else rad
    if _yakin() and r1*K.xf[-1].to_scale().x>=.045 and len(P)>2: P,_=_yumusat(P,closed)
    if n>4: n=_dilim(n,r1,.008,28)
    N=len(P)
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
    return emit(me,m,uv='keep',sharp=75,**k)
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
        with kaba(): tube(ring,hem,hemm or m,n=5 if hem<.1 or not K.lmk>=.9 else 7,closed=True)
    return o
def prism(poly,d,m,c=(0,0,0),r=(0,0,0),b=.05,seg=2,**k):
    """poly: [(x,y)] düzlemde, z boyunca d kalınlık"""
    with at(c,r):
        bm=bmesh.new(); vs=[bm.verts.new((x,y,-d/2)) for x,y in poly]; f=bm.faces.new(vs)
        e=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,0,d))
        disa(bm)
        if b: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if len(e.link_faces)==2 and e.calc_face_angle(0)>.5],offset=b,segments=seg,profile=.5,affect='EDGES')
        bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>4])
        return frombm(bm,m,wn=True,sharp=75,**k)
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
