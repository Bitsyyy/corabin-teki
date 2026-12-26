# çarpışma denetimi. A: görünen yüzey çarpışmadan taşıyor (çorap içine batar). B: çarpışma görünen yüzeyden taşıyor (görünmez duvar).
import json, numpy as np
from scipy.spatial import cKDTree
J=json.load(open('bl/carp.json')); B=open('bl/carp.bin','rb').read(); C=J['C']; rng=np.random.default_rng(1)
def don(q,v):
    a=np.array(q[:3]); t=2*np.cross(a,v); return v+q[3]*t+np.cross(a,t)
def mes(c,P):
    q=c['q']; L=don([-q[0],-q[1],-q[2],q[3]],P-np.array(c['c']))
    if c['type']=='box': E=np.abs(L)-np.array(c['h'])
    elif c['type']=='capsule':
        k=np.clip(L[:,1],-c['hh'],c['hh']); return np.sqrt(L[:,0]**2+(L[:,1]-k)**2+L[:,2]**2)-c['r']
    else: E=np.c_[np.hypot(L[:,0],L[:,2])-c['r'],np.abs(L[:,1])-c['hh']]
    return np.linalg.norm(np.maximum(E,0),axis=1)+np.minimum(E.max(1),0)
def enyakin(P,oneway=True):
    D=np.full(len(P),9.); I=np.full(len(P),-1)
    for k,c in enumerate(C):
        r=(np.linalg.norm(c['h']) if c['type']=='box' else c['r']+c['hh'])+3
        s=np.where(((P-np.array(c['c']))**2).sum(1)<r*r)[0]
        if len(s): d=mes(c,P[s]); u=d<D[s]; D[s[u]]=d[u]; I[s[u]]=k
    return D,I
PS=[];NS=[];ID=[]
for k,l in enumerate(J['L']):
    P=np.frombuffer(B,np.float32,l['n']*3,l['p']).reshape(-1,3).astype(float); T=P[np.frombuffer(B,np.uint32,l['t']*3,l['i']).reshape(-1,3)]
    n=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); a=np.linalg.norm(n,axis=1)/2; ok=a>1e-7; T=T[ok];n=n[ok];a=a[ok]
    if not len(T) or T[:,:,0].min()>46: continue
    m=int(np.clip(a.sum()*25,60,60000)); j=rng.choice(len(T),m,p=a/a.sum()); u=rng.random((m,2)); f=u.sum(1)>1; u[f]=1-u[f]
    PS.append(T[j,0]+u[:,:1]*(T[j,1]-T[j,0])+u[:,1:]*(T[j,2]-T[j,0])); NS.append(n[j]/(2*a[j,None])); ID.append(np.full(m,k))
P=np.concatenate(PS);N=np.concatenate(NS);ID=np.concatenate(ID); D,_=enyakin(P)
Q=P+N*.34; Dq,_=enyakin(Q); ulas=(Dq>.25)&(P[:,0]<31)&(np.abs(P[:,2])<23)&(P[:,1]>.05)&(P[:,1]<23)
gor=cKDTree(P)
print('A: batan yüzeyler (parça, en derin, oran, yer, boy)'); R=[]
for k in np.unique(ID):
    s=ID==k; b=s&ulas&(D>.13)
    if b.sum()<6 or b.sum()/s.sum()<.03: continue
    p=P[s]; boy=np.ptp(p,axis=0); 
    if np.sort(boy)[1]<.45: continue
    R.append((np.percentile(D[b],90),b.sum()/s.sum(),P[b].mean(0).round(1),boy.round(1),J['L'][k]))
for d,o,y,b,l in sorted(R,key=lambda r:(r[4]['s'][0],r[4]['s'][1])): print(f"{d:.2f} {o:.0%} {y} {b} {l['mv']} [{l['f']}] {l['k'][:62]}")
print('B: görünmez taşan çarpışmalar'); 
for c in C:
    if c['type']=='box':
        h=np.array(c['h']); m=int(np.clip(8*(h[0]*h[1]+h[1]*h[2]+h[0]*h[2])*6,100,8000)); u=rng.uniform(-1,1,(m,3)); ar=np.array([h[1]*h[2],h[0]*h[2],h[0]*h[1]]); ax=rng.choice(3,m,p=ar/ar.sum()); u[np.arange(m),ax]=np.sign(u[np.arange(m),ax]); L=u*h
    else:
        m=600; a=rng.uniform(0,6.283,m); y=rng.uniform(-1,1,m); yan=rng.random(m)<.6; r=np.where(yan,1,np.sqrt(rng.random(m)))*c['r']; L=np.c_[r*np.cos(a),np.where(yan,y,np.sign(y))*c['hh'],r*np.sin(a)]
    W=don(c['q'],L)+np.array(c['c']); dis=np.ones(len(W),bool)
    for o in C:
        if o is not c and np.linalg.norm(np.array(o['c'])-c['c'])<60: dis&=mes(o,W)>.02
    dis&=(W[:,0]<31)&(np.abs(W[:,2])<22.9)&(W[:,1]>.1)&(W[:,1]<24)
    if dis.sum()<10: continue
    d=gor.query(W[dis])[0]; b=d>.3
    if b.mean()>.08: print(f"{np.percentile(d[b],90):.2f} {b.mean():.0%} {np.round(c['c'],1)} {c['type']} {np.round(c.get('h') or [c['r'],c['hh']],2)} {c['id']} orta {W[dis][b].mean(0).round(1)}")
