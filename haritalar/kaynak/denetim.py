"""Görünen yüzeylerle çarpışma şekillerini karşılaştırır: gömülme, havada durma, içinden geçilen eşya."""
import kit, bpy, math, numpy as np
from mathutils import Vector as V, Quaternion as Q
from mathutils.bvhtree import BVHTree
from collections import defaultdict
YUMUSAK=('toz','hav','tuy','iplik','ip','su','kopuk','cam')
def carpmesh(K):
    vs=[];fs=[];ad=[]
    def ekle(v,f,c):
        q=Q((c['q'][3],*c['q'][:3])); o=len(vs); vs.extend(q@V(p)+V(c['c']) for p in v)
        for x in f: fs.append([i+o for i in x]); ad.append(c)
    for c in K.col:
        if c['type']=='box':
            h=c['h']; v=[(x*h[0],y*h[1],z*h[2]) for x in(-1,1) for y in(-1,1) for z in(-1,1)]; f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
        else:
            n=32;R=c['r'];h=c['hh']; P=[(R,-h),(R,h)]
            if c['type']=='capsule': P=[(R*math.cos(a),-h+R*math.sin(a)) for a in np.linspace(-1.5,0,6)]+[(R*math.cos(a),h+R*math.sin(a)) for a in np.linspace(0,1.5,6)]
            v=[(r*math.cos(2*math.pi*j/n),y,r*math.sin(2*math.pi*j/n)) for r,y in P for j in range(n)]; f=[(i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n) for i in range(len(P)-1) for j in range(n)]+[tuple(range(n)),tuple((len(P)-1)*n+j for j in range(n))[::-1]]
        ekle(v,f,c)
    return BVHTree.FromPolygons(vs,fs),ad
def denetle(K,rota,spawns,adim=.3,esik=.13):
    kit.bosalt(); vs=[];fs=[];sah=[]
    for o in K.objs:
        me=o.data; M=np.array(o.matrix_world); co=np.empty(len(me.vertices)*3,'f'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)@M[:3,:3].T+M[:3,3]; b=len(vs); vs.extend(map(tuple,co)); [fs.append([i+b for i in p.vertices]) for p in me.polygons]; sah+= [o]*len(me.polygons)
    G=BVHTree.FromPolygons(vs,fs); C,cad=carpmesh(K); asagi=V((0,-1,0)); yuk=V((0,1,0))
    yer=[r[1] for r in rota]+[r[3] for r in rota if len(r)>3 and r[3]]+[g['p'] for g in K.grabs]+[s['p'] for k in K.cp for s in k['spawns']]+[s['p'] for s in spawns]; yer=np.array(yer,float)
    A=yer.min(0)-9; B=yer.max(0)+9
    hazir=[]
    for c in K.col:
        q=Q((c['q'][3],*c['q'][:3])).inverted(); hazir.append((c,q,V(c['c']),V(c['h']).length if c['type']=='box' else c['r']+c['hh']))
    def uzaklik(p,atla=None):   # noktanın en yakın çarpışmaya işaretli uzaklığı
        en=9
        for c,q,m,R in hazir:
            d=p-m
            if d.length_squared>(R+1)**2: continue
            l=q@d
            if c['type']=='box': e=[abs(l[i])-c['h'][i] for i in range(3)]; u=math.sqrt(sum(max(0,x)**2 for x in e))+min(0,max(e))
            elif c['type']=='capsule': k=max(-c['hh'],min(c['hh'],l.y)); u=math.sqrt(l.x**2+(l.y-k)**2+l.z**2)-c['r']
            else: a=math.hypot(l.x,l.z)-c['r']; b=abs(l.y)-c['hh']; u=math.hypot(max(a,0),max(b,0))+min(0,max(a,b))
            en=min(en,u)
        return en
    ici=lambda p:uzaklik(p)<0
    T=defaultdict(list); X=defaultdict(list); n=0
    for x in np.arange(A[0],B[0],adim):
        for z in np.arange(A[2],B[2],adim):
            d=np.hypot(yer[:,0]-x,yer[:,2]-z)
            if d.min()>9: continue
            y=B[1]; duz=[]
            while y>A[1]-12:
                h=C.ray_cast(V((x,y,z)),asagi)
                if h[0] is None: break
                y=h[0].y-.02
                if h[1].y<.76: continue
                p=h[0]
                if ici(p+yuk*.03): continue
                duz.append((p.y,h[2]))
                if uzaklik(p+yuk*.32)<.27 or uzaklik(p+yuk*.7)<.27: continue
                hu=C.ray_cast(p+yuk*.06,yuk,1.0)
                if hu[0] is not None: continue
                n+=1
                g=G.ray_cast(p+yuk*.95,asagi,2.2)
                if g[0] is None: X[cad[h[2]]['id']].append((x,p.y,z,-9)); continue
                e=g[0].y-p.y; o=sah[g[2]]
                if e>esik: T[(o['satir'],o['mat'],'GOMULUR')].append((x,p.y,z,e))
                elif e<-esik: T[(cad[h[2]]['id'],o['satir']+' '+o['mat'],'HAVADA')].append((x,p.y,z,e))
            # çarpışması olmayan, üstüne basılacak gibi görünen yüzeyler
            y=B[1]
            while y>A[1]-3:
                g=G.ray_cast(V((x,y,z)),asagi)
                if g[0] is None: break
                y=g[0].y-.03
                if abs(g[1].y)<.8: continue
                yy=g[0].y
                if any(abs(a-yy)<.35 for a,_ in duz) or ici(g[0]+yuk*.02): continue
                if np.sqrt(((yer-np.array([x,yy,z]))**2).sum(1)).min()>7: continue
                if G.ray_cast(g[0]+yuk*.03,yuk,.8)[0] is not None: continue
                o=sah[g[2]]; T[(o['satir'],o['mat'],'BOSLUK')].append((x,yy,z,0))
    print('ornek',n)
    for ad in ('GOMULUR','HAVADA','BOSLUK'):
        print('==',ad)
        for (a,b,t),l in sorted(T.items(),key=lambda q:-len(q[1])):
            if t!=ad or len(l)<(3 if t!='BOSLUK' else 8): continue
            l=np.array(l); i=len(l)//2; print('%-34s %-26s n=%-4d en=%.2f ort=%.2f  or=%s'%(a,b[:44],len(l),l[np.abs(l[:,3]).argmax(),3],l[:,3].mean(),np.round(l[i,:3],1)))
    print('== gorunmez',{k:(len(v),[round(q,1) for q in v[len(v)//2][:3]]) for k,v in X.items() if len(v)>2})
def sizinti(K,rota,sis=False):
    """kameranın gidebileceği yerlerden her yöne ışın atar: önce tek yüzlü bir parçanın arkasına (oyunda görünmez) ya da boşluğa çarpan ışınları kaynağına göre döker"""
    from mathutils.bvhtree import BVHTree; from collections import defaultdict
    import kit; kit.bosalt(); vs=[]; fs=[]; src=[]; cf=[]
    for o in K.objs:
        me=o.data; mm=o.matrix_world; n0=len(vs); vs+=[mm@v.co for v in me.vertices]; t=mm.determinant()<0; mt=o.get('mat','?'); inf=K.mats.get(mt,{})
        for p in me.polygons: q=[n0+i for i in p.vertices]; fs.append(q[::-1] if t else q); src.append((o.get('satir','?'),mt)); cf.append(2 if inf.get('alpha',1)<1 or inf.get('kesik') else (1 if inf.get('cift') else 0))
    T=BVHTree.FromPolygons(vs,fs); print('ucgen agaci',len(fs)); yon=[]
    for i in range(900): y=1-2*(i+.5)/900; r=math.sqrt(1-y*y); a=i*2.39996; yon.append(V((r*math.cos(a),y,r*math.sin(a))))
    hz=[(c,Q((c['q'][3],*c['q'][:3])).inverted(),V(c['c'])) for c in K.col]
    def icinde(p):
        for c,q,m in hz:
            l=q@(p-m)
            if c['type']=='box': 
                if all(abs(l[i])<c['h'][i]+.15 for i in range(3)): return True
            elif math.hypot(l.x,l.z)<c['r']+.15 and abs(l.y)<c['hh']+(c['r'] if c['type']=='capsule' else 0)+.15: return True
        return False
    D=defaultdict(lambda:[0,None,None]); bos=[0,None,None]; kam=0
    for r in rota:
        for A in (V(r[1]),V(r[3]) if len(r)>3 and r[3] else None):
            if A is None: continue
            goz=A+V((0,.9,0))
            for i in range(14):
                a=i*2*math.pi/7; d=V((math.cos(a),(.12,.55)[i//7],math.sin(a))).normalized(); h=T.ray_cast(goz,d,5.0); p=goz+d*((h[3]-.3) if h[0] else 5.0)
                if (h[0] and h[3]<.6) or icinde(p): continue
                kam+=1
                for y in yon:
                    b=p; 
                    for _ in range(12):
                        c,n,ix,u=T.ray_cast(b,y,1500)
                        if c is None:
                            if sis: bos[0]+=1; bos[1]=bos[1] or tuple(round(v,1) for v in p); bos[2]=bos[2] or tuple(round(v,2) for v in y)
                            break
                        if cf[ix]==2: b=c+y*.002; continue
                        if cf[ix]==1: break
                        if n.dot(y)>1e-4 and not (c-p).length<.05: k=D[src[ix]]; k[0]+=1; k[1]=k[1] or tuple(round(v,1) for v in c); k[2]=k[2] or tuple(round(v,1) for v in p)
                        break
    print('== SIZINTI kamera',kam,'bosluk',bos)
    for k,v in sorted(D.items(),key=lambda x:-x[1][0])[:40]: print('%-42s %-16s n=%-6d yer=%s kam=%s'%(k[0],k[1],v[0],v[1],v[2]))

def vur(K,rota):
    """gomul.mjs'nin bulduğu gömülmeleri kaynak nesnelerine bağlar"""
    import json; from mathutils.bvhtree import BVHTree
    dg=bpy.context.evaluated_depsgraph_get(); H=json.load(open('/root/w/out/vur_%s.json'%K.ad)); by={}
    for o in K.objs:
        if not o['node']: by.setdefault(o['mat'],[]).append(o)
    T={}; S_={}
    for h in H:
        if '@' in h['ne'] or h['n']<2: continue
        p=V(h['p']); en=None
        for o in by.get(h['ne'],[]):
            if o.name not in T:
                bb=[o.matrix_world@V(q) for q in o.bound_box]; T[o.name]=(V([min(b[i] for b in bb) for i in range(3)]),V([max(b[i] for b in bb) for i in range(3)]))
            a,b=T[o.name]
            if any(p[i]<a[i]-.8 or p[i]>b[i]+.8 for i in range(3)): continue
            if o.name not in S_: S_[o.name]=BVHTree.FromObject(o,dg)
            r=S_[o.name].find_nearest(o.matrix_world.inverted()@p)
            if r[0] is None: continue
            u=((o.matrix_world@r[0])-p).length
            if en is None or u<en[0]: en=(u,o)
        if en and en[0]<.7: o=en[1]; e=o.setdefault('_h',0) if 0 else GR.setdefault(o.name,dict(o=o,n=0,yok=0,d=0,c={},p=h['p'])); e['n']+=h['n']; e['yok']+=h['n']*(h['c'] is None); e['d']=max(e['d'],h['d'] if h['c'] else 0); (e['c'].setdefault(h['c'],0)); e['c'][h['c']]+=h['n']
    L=sorted(GR.values(),key=lambda e:(e['o']['satir'],-e['n'])); son=None
    for e in L:
        o=e['o']; bb=np.array(o.bound_box); s=(bb.max(0)-bb.min(0))*np.array(o.matrix_world.to_scale()); print(o['satir'],o['mat'],'n%d yok%d d%.2f'%(e['n'],e['yok'],e['d']),'boy',s.round(1).tolist(),'yer',[round(q,1) for q in e['p']],dict(sorted(e['c'].items(),key=lambda q:-q[1])[:3]))
GR={}
