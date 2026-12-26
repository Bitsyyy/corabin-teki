"""Tekrar kullanılan eşyalar: çamaşırlar, mandal, saksı..."""
from kit import *
import kit
def fold(x,d,seed,amp=.22,f=2.2):
    """asılı kumaş kıvrımı: d iplikten aşağı mesafe"""
    k=min(1,d/2.2); return amp*k*(math.sin(x*f+seed+.35*math.sin(d*.9+seed*2))+.45*math.sin(x*f*2.3+seed*3.1+d*.3))+.12*mn.noise(V((x*.5+seed*9,d*.4,seed)))*k
def ortu(x0,x1,y,z0,gen,m,front=3.,back=3.,sark=.1,seed=0,uvk=None,nu=26,hem=.06,hemm=None,dy=None,shape=None,collide=True,mat='cloth',amp=.22):
    """iki ipin (z0±gen) üstüne serilmiş örtü. y: ip üstü. shape(s,side)->(x sol, x sağ) kaymaları"""
    L=x1-x0; W=2*gen; tot=front+W+back; nv=max(16,int(tot/.36)); dy=dy or (lambda x:0)
    def f(u,v):
        s=v*tot; x=x0+u*L
        if s<front: d=front-s; side=1
        elif s>front+W: d=s-front-W; side=-1
        else:
            q=(s-front)/W; z=z0+gen-q*W; b=1-(2*q-1)**2
            return (x+.02*math.sin(z*3+seed),y+dy(x)+.05-sark*b+.035*math.sin(x*1.9+seed)*b+.03*math.sin(z*2.6+x*.7+seed),z)
        if shape:
            a,b=shape(d/(front if side>0 else back),side); x=x0+a+u*(L-a-b)
        r=min(1,d/.25); z=z0+side*(gen+.14*r)+side*.1*k_(d)+fold(x,d,seed+side,amp)
        return (x+.1*math.sin(d*.8+seed)*min(1,d/3),y+dy(x)+.05-d+.04*r,z)
    k_=lambda d:min(1,d/2)
    o=grid(f,nu,nv,m,uvk=uvk or ((L*K.mats[m]['uv'],tot*K.mats[m]['uv']) if not K.mats[m]['fit'] else (1,1)),hem=hem,hemm=hemm)
    if collide:
        n=max(1,round(L/3)); 
        for i in range(n):
            xa=x0+L*i/n; xb=x0+L*(i+1)/n; ya,yb=y+dy(xa),y+dy(xb); an=math.degrees(math.atan2(yb-ya,xb-xa))
            cbox(((xa+xb)/2,(ya+yb)/2-.16,z0),((xb-xa)/2+.03,.12,gen+.12),mat,r=(0,0,an))
    return o
def panel(L0,R0,top,bot,m,nu=14,nv=22,seed=0,z=0,puff=.0,amp=.18,side=1,uvr=None,hem=.05,hemm=None,recalc=False):
    """L0(t),R0(t): t=0 üst..1 alt için sol/sağ x; asılı tek kat"""
    info=K.mats[m]; k=info['uv']; W=abs(R0(0)-L0(0)); H=top-bot
    def f(u,t):
        a,b=L0(t),R0(t); x=a+(b-a)*u; d=t*H
        return (x,top-d,z+side*puff*math.sqrt(max(0,4*u*(1-u)))*min(1,.5+t)+fold(x,d,seed,amp))
    return grid(f,nu,nv,m,uvk=(W*k,-H*k) if not info['fit'] else (side,-1),hem=hem,hemm=hemm,flip=puff>0 and side>0)
def mandal(p,m='mandal1',r=(0,0,0),s=1,g=True,kati=False):
    """tahta/plastik mandal: ip üstünde, tutunma noktası"""
    with at(p,r,s):
        if kati: ccyl((0,.3,0),.15,.36,'wood',type='capsule')
        for sg in (-1,1):
            prism([(-.16,.75),(.16,.75),(.2,.35),(.13,.1),(.19,-.12),(.1,-.6),(-.1,-.6),(-.19,-.12),(-.13,.1),(-.2,.35)],.15,m,(0,0,sg*(.13)),(sg*7,0,0),b=.03,seg=1)
        tube([(.24*math.cos(a)*1.0,.2+.12*math.sin(a),-.12+.24*i/11) for i,a in enumerate([j*1.57 for j in range(12)])],.035,'celik',n=3)
        if g: return grab((0,.35,0),'peg',(0,0,1))
def gomlek(x,y,z,w,h,m,seed=0,kol=1,hemm=None,arm=3.2,ters=1,yaka=True,kolm=None):
    """ayak ucundan değil omuzdan asılı gömlek/forma"""
    with at((x,y,z)):
        for sd in (1,-1):
            panel(lambda t:-w/2+.35*math.sin(t*3)*.3,lambda t:w/2-.35*math.sin(t*3)*.3,0,-h,m,nu=16,nv=20,seed=seed,z=.0,puff=.32,side=sd,amp=.12,hemm=hemm)
        for s in (-1,1):
            top=.0
            pts=[(s*(w/2-.15),-.75,0),(s*(w/2+.5),-1.2,.1),(s*(w/2+.75),-1.9,.15),(s*(w/2+.7),-1-arm,.05+.2*math.sin(seed))]
            tube(smoothpath(pts,6),lambda t:.68-.14*t+.05*math.sin(t*14+seed),kolm or m,n=12,cap=False,flat=.45)
            tube([(pts[-1][0]+.5*math.cos(a),pts[-1][1],pts[-1][2]+.25*math.sin(a)) for a in np.linspace(0,2*pi,14)[:-1]],.07,hemm or m,n=5,closed=True)
        if yaka: tube([(.75*math.cos(a),.05-.32*max(0,math.sin(a)),.34*math.sin(a)) for a in np.linspace(0,2*pi,20)[:-1]],.11,hemm or m,n=6,closed=True)
def pantolon(x,y,z,w,h,m,seed=0,hemm=None):
    with at((x,y,z)):
        for sd in (1,-1):
            for s in (-1,1):
                a,b=(-w/2,0) if s<0 else (0,w/2)
                panel(lambda t:a+(.12*t if s>0 else -.0*t)+(.18*max(0,t-.25) if s>0 else 0),lambda t:b-(.18*max(0,t-.25) if s<0 else 0),0,-h,m,nu=9,nv=24,seed=seed+s,puff=.34,side=sd,amp=.14,hemm=hemm)
        tube([(w/2*math.cos(a),-.12,.3*math.sin(a)) for a in np.linspace(0,2*pi,26)[:-1]],.16,hemm or m,n=6,closed=True,flat=1)
def corap(p,m,mb,s=1,r=(0,0,0),seed=0):
    with at(p,r,s):
        pts=smoothpath([(0,0,0),(0,-.8,.02),(.02,-1.5,0),(.3,-1.95,0),(.9,-2.1,0)],5)
        tube(pts,lambda t:.3 if t<.8 else .3*math.sqrt(max(.02,1-((t-.8)/.2)**2)),m,n=12,flat=.55,cap=False)
        tube([(0,.02,0),(0,-.4,.01)],.33,mb,n=12,flat=.55)
        ball((.8,-2.1,0),(.36,.3,.2),mb,n=10); ball((.12,-1.88,0),(.3,.28,.2),mb,n=10)
def teneke(p,w,h,m,etiket=None,cicek=None,seed=0,top=True,r=(0,0,0),yap=9):
    """yağ tenekesinden saksı"""
    with at(p,r):
        rbox((0,h/2,0),(w,h,w),m,b=.18,seg=3)
        for y in (.18,h-.16): 
            c=[(w/2,y),(w/2,y)]
            tube([(sx*(w/2-.1),y,sz*(w/2-.1)) for sx,sz in ((-1,-1),(1,-1),(1,1),(-1,1))],.12,'teneke',n=6,closed=True)
        rbox((0,h-.12,0),(w-.2,.2,w-.2),'toprak',b=.05)
        if etiket:
            for a in (0,90,180,270):
                with at((0,h/2,0),(0,a,0)): decal((0,0,w/2+.012),w*.86,h*.72,etiket)
        cbox((0,h/2-.02,0),(w/2,h/2-.02,w/2),'metal')
        if cicek: ccyl((0,h+w*.3,0),w*.34,w*.2,'cloth',type='capsule')
        if cicek: sardunya((0,h-.05,0),cicek,w*.75,seed,yap)
def yaprak(p,r,s,m='yaprak'):
    with at(p,r,s):
        n=8; vs=[(0,.0,0)]+[(math.cos(a)*(.5+.05*math.cos(5*a)),.09+.05*math.sin(5*a),math.sin(a)*(.5+.05*math.cos(5*a))) for a in [2*pi*i/n for i in range(n)]]
        toplu(m,vs,[(0,1+(i+1)%n,1+i) for i in range(n)])
_o=([(1,0,0),(-1,0,0),(0,.7,0),(0,-.7,0),(0,0,1),(0,0,-1)],[(2,4,0),(2,1,4),(2,5,1),(2,0,5),(3,0,4),(3,4,1),(3,1,5),(3,5,0)])
def tac(p,m):
    with at(p,(R.random()*90,R.random()*90,0),.15): toplu(m,*_o)
def sardunya(p,m,s=2,seed=0,yap=9):
    rr=random.Random(seed)
    with at(p):
        for i in range(yap):
            a=rr.random()*6.28; d=rr.uniform(.15,1)*s*.6; h=rr.uniform(.5,1.5)*s*.45; e=(math.cos(a)*d,h,math.sin(a)*d)
            tube(smoothpath([(e[0]*.2,0,e[2]*.2),(e[0]*.5,h*.6,e[2]*.5),e],3),.035,'sap',n=4,cap=False)
            for j in range(3): yaprak((e[0]+rr.uniform(-.3,.3),h+rr.uniform(-.25,.1),e[2]+rr.uniform(-.3,.3)),(rr.uniform(-35,35),rr.uniform(0,360),rr.uniform(-35,35)),rr.uniform(.6,1.0))
        for i in range(max(2,yap//3)):
            a=rr.random()*6.28; d=rr.uniform(.0,.7)*s*.5; h=rr.uniform(1.3,1.9)*s*.5; e=V((math.cos(a)*d,h,math.sin(a)*d))
            tube([(e.x*.3,0,e.z*.3),tuple(e)],.035,'sap',n=4,cap=False)
            for j in range(11):
                q=V((rr.gauss(0,1),rr.gauss(.3,1),rr.gauss(0,1))).normalized()*.26; tac(e+q,m)
def pencere(w,h,m='boya_beyaz',cam='cam',derin=.5,bol=2,perde=None,seed=0,pervaz=True,panjur=None,ic=None):
    """merkez alt orta, +Z dışarı; yerel düzlem z=0 duvar yüzü"""
    t=.45
    for x in (-w/2+t/2,w/2-t/2): rbox((x,h/2,-.1),(t,h,.7),m,b=.07,seg=1)
    for y in (t/2,h-t/2): rbox((0,y,-.1),(w,t,.7),m,b=.07,seg=1)
    for i in range(1,bol): rbox((-w/2+w*i/bol,h/2,-.12),(.34,h-.2,.5),m,b=.06,seg=1)
    rbox((0,h*.7,-.14),(w-.3,.22,.4),m,b=.05,seg=1)
    decal((0,h/2,-.18),w-.5,h-.5,cam)
    decal((0,h/2,-1.6),w-.4,h-.4,ic or 'ic_karanlik')
    if perde:
        for s in (-1,1): panel(lambda t:s*w*.25-w*.22,lambda t:s*w*.25+w*.22,h-.4,.4,perde,nu=16,nv=6,seed=seed+s,z=-1.0,amp=.14,hem=0)
    if pervaz: rbox((0,-.18,.45),(w+1.2,.36,1.3),'mermer',b=.08)
    if panjur:
        for s in (-1,1):
            with at((s*(w/2+w*.26),h/2,.12)):
                rbox((0,0,0),(w*.5,h,.22),panjur,b=.05,seg=1)
                for k in range(int(h/.6)): rbox((0,-h/2+.5+k*.6,.13),(w*.5-.5,.4,.08),panjur,b=.02,seg=1,r=(-25,0,0))
def ok_kagit(p,r=(0,0,0),a=0,s=1.1):
    """sarı yapışkan kağıt: yol oku (a: düzlemde dönüş)"""
    with at(p,r): 
        with at((0,0,0),(0,0,a)): decal((0,0,.03),s,s,'okkagit')
