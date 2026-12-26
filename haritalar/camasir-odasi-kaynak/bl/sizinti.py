# oyuncunun/kameranın bulunabileceği noktalardan ışın atar. 1) oda kabuğunu delip dışarı kaçan, 2) arkası çizilmeyen yüzeye gelen (içi görünen) ışınları listeler.
import json, numpy as np, sys
from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
J=json.load(open('bl/siz.json'));B=open('bl/siz.bin','rb').read();rng=np.random.default_rng(3);C=J['C']
T=[];M=[];S=[]
for k,l in enumerate(J['L']):
    if l['tr'] or l['at'] : 
        if l['tr']: continue
    P=np.frombuffer(B,np.float32,l['n']*3,l['p']).reshape(-1,3);I=np.frombuffer(B,np.uint32,l['t']*3,l['i']).reshape(-1,3)
    if l['det']: I=I[:,::-1]
    t=P[I];T.append(t);M.append(np.full(len(t),k));S.append(np.full(len(t),l['side']))
T=np.concatenate(T).astype(np.float32);M=np.concatenate(M);S=np.concatenate(S);N=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0])
sc=rs.EmbreeScene();TriangleMesh(sc,T)
def rot(q,v):
    a=np.array(q[:3]);t=2*np.cross(a,v);return v+q[3]*t+np.cross(a,t)
def mes(c,P):
    q=c['q'];L=rot([-q[0],-q[1],-q[2],q[3]],P-np.array(c['c']))
    if c['type']=='box':E=np.abs(L)-np.array(c['h'])
    elif c['type']=='capsule':
        k=np.clip(L[:,1],-c['hh'],c['hh']);return np.sqrt(L[:,0]**2+(L[:,1]-k)**2+L[:,2]**2)-c['r']
    else:E=np.c_[np.hypot(L[:,0],L[:,2])-c['r'],np.abs(L[:,1])-c['hh']]
    return np.linalg.norm(np.maximum(E,0),axis=1)+np.minimum(E.max(1),0)
n=int(sys.argv[1]) if len(sys.argv)>1 else 6000
P=rng.uniform([-30,.1,-23],[33,27,23],(n*3,3));ok=np.ones(len(P),bool)
for c in C:
    if c.get('noCam') or c.get('oneWay'):continue
    ok&=mes(c,P)>.2
P=P[ok][:n];R=600
print(len(P),'kamera noktası',len(P)*R,'ışın',len(T),'üçgen')
O=np.repeat(P,R,0).astype(np.float32);D=rng.normal(size=O.shape);D/=np.linalg.norm(D,axis=1)[:,None];D=D.astype(np.float32)
# kameraya görünen ilk yüz: arkası çizilmeyenlerden geç, ilk geçtiğini not al
o=O.copy();trav=np.zeros(len(O),np.float32);tri=np.full(len(O),-1);ilkArka=np.full(len(O),-1);arkaT=np.full(len(O),np.inf);aktif=np.arange(len(O))
for it in range(40):
    if not len(aktif):break
    r=sc.run(o[aktif],D[aktif],output=1);p=r['primID'];t=r['tfar'];h=p>=0
    a=aktif[h];p=p[h].astype(int);t=t[h];d=np.einsum('ij,ij->i',N[p],D[a]);gor=(S[p]==2)|((S[p]==0)&(d<0))|((S[p]==1)&(d>0))
    trav[a]+=t;tri[a[gor]]=p[gor];b=a[~gor];q=p[~gor];ye=ilkArka[b]<0;ilkArka[b[ye]]=q[ye];arkaT[b[ye]]=trav[b[ye]]
    o[b]=o[b]+D[b]*(t[~gor]+2e-3)[:,None];trav[b]+=2e-3;aktif=b
son=np.where(tri>=0,trav,1e6);H=O+D*son[:,None]
# oda kutusundan çıkış
ic=(np.abs(P[:,0])<30)&(np.abs(P[:,2])<23);ic=np.repeat(ic,R)
with np.errstate(divide='ignore'):
    e=np.minimum.reduce([np.where(D[:,0]>0,(30-O[:,0])/D[:,0],(-30-O[:,0])/D[:,0]),np.where(D[:,1]>0,(27-O[:,1])/D[:,1],-O[:,1]/D[:,1]),np.where(D[:,2]>0,(23-O[:,2])/D[:,2],(-23-O[:,2])/D[:,2])])
X=O+D*e[:,None];sag=X[:,0]>29.99
ac=sag&(((X[:,2]>-9)&(X[:,2]<5)&(X[:,1]>12)&(X[:,1]<23))|((X[:,2]>9.5)&(X[:,2]<17.5)&(X[:,1]<20.5)))
kac=ic&~ac&(son>e+.03)&(son>e+.0)
kac&=~((son<e+.15))
print('1) kabuktan kaçan ışın',kac.sum(),'/',ic.sum())
from collections import Counter
print(Counter(map(tuple,np.round(X[kac]/1.0).astype(int))).most_common(40))
# içi görünen yüzler: ilk çarpılan arka yüz ve ardından görünen şey ondan belirgin uzakta
A=(ilkArka>=0)&(son-arkaT>.12);xa=O+D*np.where(np.isfinite(arkaT),arkaT,0)[:,None];A&=xa[:,0]<34
print('2) arkası çizilmeyen yüzeyden geçen ışın',A.sum(),'/',len(O))
ck=Counter(M[ilkArka[A]])
for k,c in ck.most_common(25):
    s=np.where(A)[0][M[ilkArka[A]]==k];cc=Counter(map(tuple,np.round(xa[s]/2).astype(int)*2)).most_common(6);i=s[0];print(k,J['L'][k]['mt'],c,cc,'örnek kamera',O[i].round(1),'yüz',xa[i].round(2))
# 3) pencereden/kapıdan bakınca boşluk
f=H[:,1];bos=(tri<0);print('3) hiçbir şeye değmeyen',bos.sum());gok=np.where(tri>=0,S[np.maximum(tri,0)]==1,False);alt=gok&(D[:,1]<-.02);print('gökyüzü küresinin ufuk altı görünen',alt.sum(),'en eğimli',D[alt,1].min() if alt.any() else None,Counter(map(tuple,np.round(O[alt]/3).astype(int)*3)).most_common(8))
u=(31.7-O[:,0])/np.where(np.abs(D[:,0])>1e-6,D[:,0],1e-6);G=O+D*u[:,None];y=G[:,1];z=G[:,2];m=.45
yan=ic&ac&(son>u+.4)&~(((z>-9-m)&(z<5+m)&(y>12-m)&(y<23+m))|((z>9.5-m)&(z<17.5+m)&(y>-m)&(y<20.5+m)));print('4) pervazın yanından kaçan',yan.sum(),Counter(map(tuple,np.round(X[yan]).astype(int))).most_common(8))
for ad,b in(('değmeyen',bos),('ufuk altı',alt)):
    print(ad,'odanın içinden',(b&(O[:,0]<30)).sum());w=np.where(b&(O[:,0]<30))[0][:6]
    for i in w:print(O[i].round(1),D[i].round(2),'duvarda',X[i].round(1))
