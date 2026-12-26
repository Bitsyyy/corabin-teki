import sys; sys.path.insert(0,'/root/w/src')
import kit; from kit import *
K=yeni('cekmece')
import esya; from esya import *
from ortak import malzeme_seti, bitir
import oda; from oda import *
malzeme_seti(); malz2()
for a in ('et_parfum','et_nafta','et_pudra','saray'): mat(a,'#ffffff',a,fit=1,rough=.6,pof=1)
mat('parfum1','#f0a0a8',None,rough=.05,alpha=.6); mat('parfum2','#8fd0c0',None,rough=.05,alpha=.6); mat('parfum3','#e8c070',None,rough=.05,alpha=.6); mat('lale','#e8465a',None,rough=.6); mat('porselen','#f4f0e6',None,rough=.18); mat('fon_pembe','#e8737f',None,rough=.28); mat('ampul','#ffcf7a',None,emis=2.6,isik=9); mat('kristal','#e9f4ff',None,rough=.04,alpha=.45)
for a in ('jarse_petrol','jarse_sari','jarse_mercan','jarse_beyaz','puantiye','leopar','havlu_cizgi','basma','basma2','basma3','pitikare','battaniye','pike_beyaz','havlu_mercan','havlu_sari','kot'): K.mats[a]['ruzgar']=0
rr=random.Random(8)
duvarlar(True); K.lmk=.35; yatak(); komodin(29.5); K.lmk=1
K.lmk=.5; rbox((0,0,28),(62,.12,24),'kilim',b=.03)
with at((KX0+.2,34,16),(0,90,0)): rbox((0,0,0),(15,19,.8),'altin',b=.25); decal((0,0,.42),13,17,'tablo')
with at((28,40,KZ0+.3)): lathe([(0,0),(5,0),(5.4,.6),(4.8,.9),(0,.7)],'ceviz_koyu',r=(90,0,0),n=36); ydeg=[disk((0,0,0),4.6,'saat') for _ in [0] for __ in [K.xf.append(K.xf[-1]@M.LocRotScale(V((0,0,.95)),Euler((pi/2,0,0)).to_quaternion(),V((1,1,1))))]]; K.xf.pop(); rbox((.5,.5,1.1),(.3,2.4,.1),'siyah',b=.02,r=(0,0,-35)); rbox((0,1.9,1.1),(.22,4.2,.1),'siyah',b=.02)
K.lmk=1
def Lw(x,y,z): return (SX-z, y, SZ+x)     # dolap yereli -> dünya
Y1=[y+h for y,h in ROW]
# --------------------------------------------------------------- kumaş eşyalar
def katli(p,w,d,mats,ry=0,h=1.1,col=True):
    """katlı giysi destesi; üst yüksekliği döner"""
    with at(p,(0,ry,0)):
        for i,m in enumerate(mats):
            q=rr.uniform(-.04,.04); 
            with at((q,i*h+h/2,rr.uniform(-.04,.04)),(0,rr.uniform(-1.5,1.5),0)):
                def f(u,v,i=i):   # katın dolgun üst yüzü ve öne kıvrımı
                    a=(u-.5)*2; b=(v-.5)*2; e=lambda t:max(0,1-abs(t)**11)
                    return (a*(w/2-.2),h*.5*(e(a)*e(b))**.35-h*.02+.05*mn.noise(V((a*3,b*3,i+w))),b*(d/2-.2))
                grid(lambda u,v:f(.5+.5*math.sin((u-.5)*pi),.5+.5*math.sin((v-.5)*pi)),22,20,m,uvk=(w*K.mats[m]['uv'],d*K.mats[m]['uv']),flip=True)
                for s,zz in ((0,.0),(1,-h*.24),(2,h*.22)):
                    tube(smoothpath([(-w/2+.27,zz,-d/2+.1),(-w/2+.27,zz,0),(-w/2+.27,zz,d/2-.8),(-w/2+.42,zz,d/2-.42),(-w/2+.8,zz,d/2-.27),(0,zz,d/2-.27),(w/2-.8,zz,d/2-.27),(w/2-.42,zz,d/2-.42),(w/2-.27,zz,d/2-.8),(w/2-.27,zz,0),(w/2-.27,zz,-d/2+.1)],3),h*.27,m,n=8)
        H=len(mats)*h
        if col: cbox((0,H/2+.02,0),(w/2+.08,H/2+.02,d/2+.06),'cloth')
        return H
def minder(p,w,d,h):
    """kabarık taht minderi: yuvarlak köşeli, şeritli, ortası düğmeli"""
    def yz(s):
        def f(u,v):
            a=2*pi*u; r=math.sin(v*pi/2); c,q=math.cos(a),math.sin(a); k=(abs(c)**5+abs(q)**5)**-.2; x,z=c*k*r,q*k*r
            return (x*w/2,s*(h*(max(0,1-r**7))**.42-.05*math.exp(-(r/.12)**2)),z*d/2)
        grid(f,56,18,'kadife',uvk=(4,1.2),flip=s<0)
    with at(p): yz(1); yz(-1); tube([((abs(math.cos(a))**5+abs(math.sin(a))**5)**-.2*math.cos(a)*w/2*.985,0,(abs(math.cos(a))**5+abs(math.sin(a))**5)**-.2*math.sin(a)*d/2*.985) for a in np.linspace(0,2*pi,49)[:-1]],.09,'altin',n=8,closed=True); ball((0,h-.05,0),(.17,.08,.17),'altin',n=14)
def cubuk(a,b,r,mat='cloth'):
    a,b=V(a),V(b); K.xf.append(K.xf[-1]@M.Translation((a+b)/2)@V((0,1,0)).rotation_difference((b-a).normalized()).to_matrix().to_4x4()); ccyl((0,0,0),r,(b-a).length/2,mat,type='capsule'); K.xf.pop()
def rulo(p,m,mb,r=.95,rot_=(0,0,0)):
    """çift katlanmış çorap topağı"""
    with at(p,rot_): ball((0,0,0),(r*1.12,r*.86,r),m,n=18,nz=.12,seed=int(p[0]*7+p[2]*3),kure='x'); tube([(r*.55+.0*a,r*.62*math.cos(a),r*.62*math.sin(a)) for a in np.linspace(0,2*pi,17)[:-1]],r*.24,mb,n=7,closed=True); ball((r*.95,0,0),(r*.35,r*.5,r*.5),mb,n=12,kure='x'); ccyl((r*.1,0,0),r*.92,r*.3,'cloth',r=(0,0,90),type='capsule')
def yumusak(x0,x1,z0,z1,y,mats,seed=0,boy=2.7):
    """çekmece dolgusu: yan yana kıvrılmış giysiler"""
    n=max(1,round((x1-x0)/boy)); w=(x1-x0)/n
    for i in range(n):
        m=mats[i%len(mats)]; cx=x0+w*(i+.5)
        def f(u,v):
            a=(u-.5)*2; z=z0+(z1-z0)*v; return (cx+a*w*.5,y+.02-.34*abs(a)**9+.04*math.sin(z*2.1+i*2+seed)+.07*mn.noise(V((a*2+i,z*.8,seed))),z)
        grid(lambda u,v:f(.5+.5*math.sin((u-.5)*pi),v),18,22,m,uvk=(w*1.3*K.mats[m]['uv'],(z1-z0)*K.mats[m]['uv']),flip=True)
def cekmece(xc,w,k,e,mats,dolgu=None,ad=None,duz=0):
    """k. kat çekmecesi, e kadar açık. dolgu üst y döner (yerel dolap ekseninde)"""
    y,h=ROW[k]; top=y+h-.4; d=SD-1.2
    def ciz():
        for s in (-1,1): rbox((xc+s*(w/2-.3),y+h/2-.2,7-d/2),(.5,h-.9,d),'ic_ahsap',b=.08); 
        rbox((xc,y+.35,7-d/2),(w-.6,.4,d),'ic_ahsap',b=.03); rbox((xc,y+h/2-.2,7-d+.3),(w-.6,h-.9,.4),'ic_ahsap',b=.05)
        with at((xc,y+h/2,7.1)): cek_yuz(w,h-.35,1 if w<20 else 2,col=1)
        dy=dolgu or top-.35; yumusak(xc-w/2+.6,xc+w/2-.6,7-d+.6,6.6,dy,mats,k)
        z0=7-e+.05; cbox((xc,(y+dy+.06)/2,(z0+6.9)/2),(w/2-.1,(dy+.06-y)/2,(6.9-z0)/2),'cloth'); cbox((xc,y+h/2,7.1),(w/2,h/2-.17,.41),'wood')
        for s in (-1,1): cbox((xc+s*(w/2-.3),y+h/2-.2,(z0+6.9)/2),(.25,h/2-.45,(6.9-z0)/2),'wood')
        return dy
    if ad:
        return ciz
    with at((0,0,e)): return ciz()
def kapali(xc,w,k):
    y,h=ROW[k]
    with at((xc,y+h/2,7.1)): cek_yuz(w,h-.35,1,col=1); cbox((0,0,0),(w/2,h/2-.17,.42),'wood')
dolap_govde()
with at((SX,0,SZ),(0,-90,0)):
    w=SW; cbox((0,SH/2-.2,-.05),(w/2+.02,SH/2-.6,6.98),'wood'); cbox((0,SH-.7,.2),(w/2+1,.7,SD/2+.8),'wood'); cbox((0,2.4,0),(w/2+.4,.8,SD/2+.3),'wood')
    A,B,WW=-8.75,8.75,16.6
    # ---- yer: kitap, şapka kutusu, puf
    with at((13.5,0,24),(0,12,0)):
        rbox((-.1,.6,0),(6.1,.9,8),'sayfa',b=.03); [rbox((0,y,0),(6.6,.18,8.4),'kitap2',b=.06) for y in (.09,1.11)]; rbox((3.2,.6,0),(.22,1.2,8.4),'kitap2',b=.08); ydecal((0,1.21,0),6.3,8.1,'kt_ans'); cbox((0,.6,0),(3.3,.6,4.2),'cardboard')
        with at((3.32,.6,0),(0,90,0)): decal((0,0,0),8,1.0,'ks_ans')
    with at((5.8,0,22)):
        lathe([(0,0),(3.7,0),(3.75,.1),(3.75,2.7)],'basma3',n=44); lathe([(3.6,2.32),(3.8,2.3),(3.95,2.35),(3.95,3.45),(3.8,3.6),(0,3.62)],'kitap3',n=44); tube([(3.98*math.cos(a),2.8,3.98*math.sin(a)) for a in np.linspace(0,2*pi,41)[:-1]],.16,'orgu1',n=6,closed=True,flat=2); ccyl((0,1.8,0),4.08,1.81,'cardboard'); cbox((0,4.0,-2.5),(1.85,.55,.5),'cloth')
        for s in (-1,1): tube(smoothpath([(0,3.7,-2.6),(s*1.0,4.5,-2.3),(s*1.7,3.9,-2.5),(s*.2,3.75,-2.6)],7),.2,'orgu1',n=9,flat=2)
    ok_kagit((13.2,1.24,26.6),(-90,0,0),180,1.4); ok_kagit((8.2,3.64,23.4),(-90,0,0),180,1.3)
    with at((-4,0,21.9),(0,0,0),(.9,1.1,.9)):   # kadife puf
        n=52; lathe([(4.2,1.0),(4.9,1.4),(5.3,2.6),(5.35,4.4),(5.2,5.8),(4.6,6.7),(3,7.15),(1.2,7.1),(0,6.9)],'kadife',n=n,sharp=180); [lathe([(0,0),(.35,0),(.5,.2),(.7,1.4),(0,1.4)],'altin',c=(3.4*math.cos(a),0,3.4*math.sin(a)),n=12) for a in (.8,2.4,3.9,5.5)]
        for i in range(16): a=i*pi/8; tube(smoothpath([(5.0*math.cos(a),1.4,5.0*math.sin(a)),(5.42*math.cos(a),3.4,5.42*math.sin(a)),(5.2*math.cos(a),5.9,5.2*math.sin(a)),(3*math.cos(a),7.17,3*math.sin(a)),(.4*math.cos(a),6.95,.4*math.sin(a))],4),.09,'altin',n=5)
        ball((0,6.95,0),(.7,.2,.7),'altin',n=20); yigin([(5.48,0),(5.48,4.7),(5.3,5.9),(4.85,6.65),(4.05,7.05),(3.1,7.2),(2.9,7.24)],'cloth',adim=.22); tube([(5.35*math.cos(a),1.3,5.35*math.sin(a)) for a in np.linspace(0,2*pi,41)[:-1]],.2,'altin',n=6,closed=True)
        for i in range(90): a=i*2*pi/90; tube([(5.4*math.cos(a),1.2,5.4*math.sin(a)),(5.5*math.cos(a),.25,5.5*math.sin(a))],.05,'altin',n=3,cap=False)
    # ---- 1. kat: kazaklar (sol açık)
    t1=cekmece(A,WW,0,9,['orgu1','orgu2','orgu3','orgu4']); kapali(B,WW,0)
    katli((A+5.4,t1-.1,12.0),5.2,6.2,['orgu4','orgu2','orgu1'],h=1.15)
    for i in range(9): (lambda p:(ball(p,.42,'porselen',n=18),ccyl(p,.42,.01,'tile',type='capsule')))((A-6.9+(i%3)*.95+rr.uniform(-.05,.05),t1+.36,11.4+(i//3)*.95+rr.uniform(-.05,.05)))
    with at((A-5.4,t1-.1,9.4),(0,24,0)): rbox((0,1.1,0),(3.4,2.2,2.2),'karton',b=.06,col='cardboard'); decal((0,1.1,1.112),3.1,2,'et_nafta')
    with at((A+4.4,Y1[0]-.3,16.75)):   # öne sarkan kazak kolu: dolgun örgü, lastikli manşet
        kol=smoothpath([(0,-.75,-3.4),(0,-.15,-1.6),(0,.1,-.5),(0,-.3,.45),(.05,-1.6,.62),(-.1,-3.4,.55),(.08,-5.0,.62)],5)
        tube(kol,lambda t:1.35-.38*t+.07*math.sin(t*46),'orgu3',n=22,flat=.5)
        tube([(.08,-5.0,.62),(.1,-6.4,.6)],.92,'orgu4',n=20,flat=.55)
        for q in (.3,.75,1.2): tube([(.09+.95*math.cos(a),-5.0-q,.6+.55*math.sin(a)) for a in np.linspace(0,2*pi,21)[:-1]],.1,'orgu1',n=5,closed=True)
    cbox((A+4.4,Y1[0]-.25,15.6),(1.4,.62,1.7),'cloth'); cbox((A+4.4,Y1[0]-3.0,17.36),(1.12,2.6,.6),'cloth'); cbox((A+4.45,Y1[0]-6.0,17.36),(1.05,.8,.62),'cloth')
    grab((A+4.4,Y1[0]-2.5,17.3),'rope',(0,0,1),.7,(A+4.4,Y1[0]-.8,17.3),(A+4.4,Y1[0]-6.2,17.3))
    # ---- 2. kat: gömlek ve kravat (sağ açık)
    t2=cekmece(B,WW,1,8,['pitikare','jarse_beyaz','basma','havlu_cizgi','jarse_petrol']); kapali(A,WW,1)
    katli((B-5.2,t2-.1,9.3),5.2,4.0,['pike_beyaz','jarse_petrol','pitikare'],h=1.0)
    def kravat(x,z,y,L,m,s=0):
        def f(u,v): ww=(.5+.75*v if v<.86 else 1.15*(1-(v-.86)/.14*.98)); return (x+(u-.5)*2*ww+.18*math.sin(v*5+s),y-L*v,z+.12*math.sin(v*8+s)+.16*math.sin(u*pi))
        grid(f,6,24,m,uvk=(.8,L*.3),hem=.05,flip=True); tube(smoothpath([(x,y,z),(x,y+.3,z-.5),(x,y-.1,z-1.6)],4),.42,m,n=8,flat=.4); cbox((x,y-.02,z-.75),(.48,.42,.8),'cloth'); cbox((x,y-L*.5,z+.05),(.85,L*.48,.16),'cloth')
    for i,(x,L,m) in enumerate(((B+6.4,7,'puantiye'),(B+3.6,8.6,'basma3'),(B-3.2,7.6,'leopar'),(B-6,6.2,'battaniye'))): kravat(x,15.7,Y1[1]-.1,L,m,i)
    grab((B+3.6,Y1[1]-3,15.9),'rope',(0,0,1),.7,(B+3.6,Y1[1]-.6,15.9),(B+3.6,Y1[1]-7.5,15.9)); grab((B-3.2,Y1[1]-3,15.9),'rope',(0,0,1),.7,(B-3.2,Y1[1]-.6,15.9),(B-3.2,Y1[1]-6.8,15.9))
    with at((B+5.5,t2-.05,10.4),(0,-20,0)): [tube(smoothpath([(0,.35+.7*i,0),(1.2,.35+.7*i,.8),(1.6,.35+.7*i,2.2),(.2,.35+.7*i,3),(-1.2,.35+.7*i,2.2),(-.9,.35+.7*i,.6),(0,.35+.7*i,0)],4),.34,'deri',n=8,flat=1) for i in range(2)]; rbox((0,.7,-.2),(1.1,1.3,.5),'altin',b=.1); cbox((.2,.7,1.5),(1.8,.72,1.85),'plastic')
    # ---- 3. kat: eldiven, bere (sol, kendi kendine kayar)
    kapali(B,WW,2)
    c3=cekmece(A,WW,2,9,['orgu2','kadife','orgu4','orgu1'],ad='x')
    with dugum('cek3',(0,0,7)):
        t3=c3()
        def eldiven(p,m,mb,ry=0,rx=0,s=1):
            with at(p,(rx,ry,0),s):
                cbox((.1,.05,.05),(1.0,1.95,.42),'cloth')
                ball((0,0,0),(.95,1.15,.42),m,n=18); tube([(0,-1.0,0),(0,-1.9,0)],.72,mb,n=12,flat=.62); [tube(smoothpath([(-.66+.44*i,.7,0),(-.78+.52*i,1.5,.05),(-.86+.57*i,2.0-.25*abs(i-1.5),.16)],4),.25,m,n=8) for i in range(4)]; tube(smoothpath([(.7,-.2,0),(1.3,.2,.1),(1.5,.8,.2)],4),.27,m,n=8)
        eldiven((A-5.6,t3+1.5,5.6),'orgu2','orgu3',10,-8); eldiven((A-3.0,t3+1.4,5.9),'orgu1','orgu4',-14,-8); eldiven((A-.4,t3+.45,2.0),'orgu4','orgu2',60,-84)
        pass
    with at((21.5,0,11),(0,0,0)):
        with at((0,0,0)):
            lathe([(3.0,0),(3.25,.3),(3.25,1.1),(3.0,1.3)],'orgu3',n=30); lathe([(3.05,1.2),(3.0,2.0),(2.4,2.75),(1.2,3.05),(0,3.0)],'orgu1',n=30,sharp=180); [tube(smoothpath([(3.27*math.cos(a),.2,3.27*math.sin(a)),(3.27*math.cos(a),1.2,3.27*math.sin(a))],2),.1,'orgu3',n=4) for a in np.linspace(0,2*pi,33)[:-1]]; yigin([(3.25,0),(3.2,1.3),(3.0,2.0),(2.4,2.75),(1.6,3.0)],'cloth')
    # ---- 4. kat: pijama, atkı (sağ açık)
    kapali(A,WW,3)
    t4=cekmece(B,WW,3,7.5,['basma2','pike_beyaz','havlu_mercan','basma','havlu_sari'])
    katli((B+4.6,t4-.1,10.9),5.8,5.4,['basma2','havlu_sari','basma3'],h=.95)
    with at((.42,Y1[3]-.55,11.4),(0,-90,0)): grid(lambda u,v:((u-.5)*3.2+.15*math.sin(v*6),-5.6*v,.12+.1*math.sin(u*9+v*3)+.14*math.sin(v*7)),10,28,'battaniye',uvk=(.7,2),hem=.08,flip=True); [tube([(-1.5+i*.25,-5.6,.15),(-1.5+i*.25+rr.uniform(-.1,.1),-6.5,.15)],.05,'orgu1',n=4,cap=False) for i in range(13)]
    cbox((.3,Y1[3]-3.3,11.4),(.16,2.8,1.65),'cloth')
    grab((.2,Y1[3]-3,11.4),'rope',(-1,0,0),.7,(.2,Y1[3]-1,11.4),(.2,Y1[3]-6.0,11.4))
    # ---- 5. kat sağ: aralık, sol: ÇORAP SARAYI
    kapali(B,WW,4)
    t6=cekmece(A,WW,4,11,['kadife'],dolgu=ROW[4][0]+2.2)
    R2=[('jarse_petrol','jarse_sari'),('jarse_mercan','jarse_beyaz'),('puantiye','jarse_beyaz'),('leopar','jarse_mercan'),('orgu3','orgu1'),('orgu2','orgu4'),('havlu_cizgi','jarse_petrol'),('basma3','jarse_sari')]
    n=0
    for ix in range(7):
        for iz in range(6):
            x=A-6.6+ix*2.2; z=4.4+iz*2.0
            if 2<=ix<=4 and iz>=2: continue
            n+=1; rulo((x,t6+.75,z),*R2[(ix*3+iz*5)%8],.92,(rr.uniform(-15,15),rr.uniform(0,360),rr.uniform(-20,20)))
            if (ix in (0,6)) and iz<5: rulo((x+rr.uniform(-.1,.1),t6+2.1,z+.9),*R2[(ix+iz*3+1)%8],.88,(0,rr.uniform(0,360),0))
    for s in (-1,1): ccyl((A+s*5.6,t6+3.5,8.7),.22,3.5,'wood'); s<0 or cbox((A,t6+.42,12.4),(2.86,.46,1.56),'cloth')
    for s in (-1,1): # iki boş taht yastığı
        minder((A+s*1.4,t6+.42,12.4),2.86,3.0,.46)
    # sarayın kapısı: kürdan direkler, tabela, ampuller
    for s in (-1,1): lathe([(.26,0),(.2,.3),(.18,6.6),(.34,6.9),(0,7.2)],'altin',c=(A+s*5.6,t6,8.7),n=14)
    with at((A,t6+5.3,8.7),(-4,0,0)): rbox((0,0,0),(10.4,2.5,.3),'ceviz',b=.12,col='wood'); decal((0,0,.17),9.9,2.1,'saray')
    for k,(p,q,sg) in enumerate((((A-5.6,t6+6.9,8.7),(A-8,Y1[4]+.1,17.6),1.2),((A+5.6,t6+6.9,8.7),(A+8,Y1[4]+.1,17.6),1.2),((A-8,Y1[4]+.1,18.2),(A+8,Y1[4]+.1,18.2),1.5))):
        pts=hangrope(p,q,sg,24); tube([tuple(v) for v in pts],.05,'boya_yesil',n=5)
        for i in range(2,24,3): v=pts[i]; lathe([(.1,.0),(.1,-.14)],'altin',c=tuple(v),n=8); ball((v.x,v.y-.34,v.z),.2,'ampul',n=10,sq=(1,1.25,1))
    # --------------------------------------------------------------- dolabın tepesi
    with at((0,SH,0)):
        # ayna
        with at((0,0,-5.6),(-4,0,0)):
            P=lambda k:[(k*8.6*math.cos(a),10.2+k*8.2*math.sin(a)) for a in np.linspace(0,2*pi,57)[:-1]]
            tube([(x,y,0) for x,y in P(1)],.55,'altin',n=10,closed=True); tube([(x,y,.25) for x,y in P(.93)],.16,'altin',n=6,closed=True); prism(P(.95),.2,'ayna',b=0); [tube(smoothpath([(s*9.2,.2,0),(s*9.9,5,0),(s*8.9,10.2,0)],6),.4,'altin',n=8) for s in (-1,1)]; rbox((0,.6,0),(20,1.2,1.6),'ceviz_koyu',b=.25,col='wood')
            for a in np.linspace(.3,2.84,7): cicek3=(9.3*math.cos(a),10.2+8.9*math.sin(a)); ball((cicek3[0],cicek3[1],.2),.62,'altin',n=12)
        cbox((0,9.4,-5.95),(9.7,9.4,.8),'metal')
        # dantel örtü
        rbox((10,.06,1),(14,.1,10),'bez_beyaz',b=.03,col='cloth'); decal((10,.115,1),14,10,'dantel',r=(-90,0,0)); [tube([(3+i*1.0+.45*math.cos(a),.07,6.1+.45*math.sin(a)) for a in np.linspace(0,2*pi,19)[:-1]],.07,'bez_beyaz',n=6,closed=True) for i in range(15)]
        # vazo: devrik, su sızar
        with at((14,1.75,-1.5),(0,-28,90)): lathe([(0,-3),(1.3,-3),(1.4,-2.8),(1.9,-1.2),(1.75,.6),(1.0,2),(.95,2.8),(1.35,3.3),(1.25,3.35),(.8,2.8),(.8,2)],'porselen',n=34); [tube([(1.94*math.cos(a),-1.2+.5*math.sin(a*6),1.94*math.sin(a)) for a in np.linspace(0,2*pi,49)[:-1]],.07,'boya_mavi',n=5,closed=True)]; yigin([(1.4,-3),(1.9,-1.2),(1.75,.6),(1.0,2),(.95,2.8),(1.35,3.35)],'tile',adim=.4)
        for i in range(4): 
            a=-28+i*13; q=math.radians(a); st=smoothpath([(11.2,1.7,-.2),(8.6-i*.2,1.0,1.4*math.sin(q)+1.2),(6.6-i*.5,.5,1.2+i*1.1-.8)],5); tube(st,.13,'sap',n=6); e=st[-1]; cubuk(st[len(st)//2],e,.16); cubuk(st[0],st[len(st)//2],.16)
            with at(tuple(e),(0,-i*20,75)): ccyl((0,.75,0),.5,.35,'cloth',type='capsule'); [ball((.3*math.cos(b),.75,.3*math.sin(b)),(.36,.85,.36),['lale','havlu_sari','lale','cicek2'][i],n=10) for b in np.linspace(0,2*pi,6)[:-1]]
        ball((9.6,.08,1.8),(3.0,.04,2.0),'su',n=40); zone('wet',(9.6,.5,1.8),(2.6,.6,1.7),id='vazo',rate=.9); ses('vazo',(10,1,1))
        # saç kurutma makinesi
        with at((3.2,1.9,-2.6),(0,14,0)):
            lathe([(0,-2.4),(1.5,-2.3),(1.85,-1.6),(1.9,.0),(1.6,1.6),(1.25,3.0),(1.2,4.6),(1.3,4.7),(1.05,4.7),(1.0,3)],'fon_pembe',r=(0,0,90),n=34); lathe([(1.2,4.2),(1.32,4.25),(1.32,4.8),(1.0,4.8)],'supur_koyu',r=(0,0,90),n=30); [tube([(2.38,(.35+.35*i)*math.cos(a),(.35+.35*i)*math.sin(a)) for a in np.linspace(0,2*pi,20)[:-1]],.05,'altin',n=4,closed=True) for i in range(4)]
            tube(smoothpath([(.6,-.6,.9),(1.2,-1.0,3.2),(1.6,-1.2,5.6)],5),lambda t:.85-.1*t,'fon_pembe',n=14); rbox((1.0,-.25,3.4),(.5,.35,1.1),'supur_koyu',b=.1); tube(smoothpath([(1.6,-1.3,5.6),(3.5,-1.86,7),(8,-1.87,5.2),(13,-1.87,8),(14.8,-1.85,9.6),(14.9,-6,10.2),(14.6,-22,10.0)],7),.16,'supur_koyu',n=6)
            yigin([(1.5,-2.35),(1.88,-1.4),(1.88,.0),(1.6,1.6),(1.25,3.0),(1.28,4.8)],'plastic',r=(0,0,90),adim=.45); K.xf.append(K.xf[-1]@M.Translation(V((1.1,-.92,3.2)))@V((0,1,0)).rotation_difference(V((1.0,-.6,4.7)).normalized()).to_matrix().to_4x4()); ccyl((0,0,0),.8,1.9,'plastic',type='capsule'); K.xf.pop()
        zone('dry',(-3.4,2.2,-3.6),(2.6,1.8,1.6),id='fon',rate=1.6); zone('wind',(-3.4,2.2,-3.6),(2.6,1.8,1.6),id='fonhava',force=[0,3,-8]); ses('fon',(1,2,-3))
        # parfüm şişeleri: basamak ve silüet
        def sise(p,w,h,d,m,et=None,kap=1.1):
            with at(p): rbox((0,h/2,0),(w,h,d),m,b=.3,seg=4); rbox((0,h*.36,0),(w-.4,h*.62,d-.4),m,b=.2); cyl((0,h+.2,0),.5,.5,'altin'); (ball((0,h+.45+kap*.6,0),kap*.75,'kristal',n=14) if kap>1 else cyl((0,h+.9,0),.62,1.0,'altin',b=.12)); et and decal((0,h*.45,d/2+.02),w*.72,h*.42,et); cbox((0,h/2,0),(w/2,h/2,d/2),'tile'); ccyl((0,h+.7,0),.6,.7,'tile')
        sise((-9.9,0,-3.8),2.6,3.4,1.6,'parfum2',None,.8); sise((-12.6,0,-3.2),3.0,4.4,1.8,'parfum1','et_parfum',1.4); sise((-15.4,0,-2.6),2.4,3.0,1.6,'parfum3',None,.8)
        with at((16.2,0,-4.8)): lathe([(0,0),(1.6,0),(1.7,.2),(1.7,2.2),(1.75,2.3),(1.75,3.2),(1.5,3.4),(0,3.4)],'kitap3',n=30); ball((0,3.6,0),(1.1,.7,1.1),'terlik2',n=24,nz=.12); yigin([(1.75,0),(1.75,3.3),(1.1,3.6),(.7,4.15)],'tile')
        # mücevher kutusu: tepeyi bölen duvar, üstünde müzik kutusu
        with at((-4.2,0,1.6)):
            rbox((0,1.6,0),(4.8,3.2,12.4),'ceviz_koyu',b=.25,seg=3); rbox((0,3.4,0),(5.2,.5,12.8),'ceviz',b=.2,seg=3); cbox((0,1.82,0),(2.6,1.83,6.4),'wood'); [rbox((x,2.3,z),(.14,.9,1.2),'altin',b=.05) for x in (2.45,-2.45) for z in (-3.5,0,3.5)]; [rbox((x*.0+2.43,y,0),(.08,.14,12),'altin',b=.02) for x in (1,) for y in (.7,2.8)]
        ses('muzik-kutusu',(-4.2,5,3))
        with dugum('muzik',(-4.2,3.65,3.6)):
            cyl((0,.22,0),2.2,.44,'altin',b=.12,n=40); cyl((0,.46,0),1.95,.06,'ayna',b=0,n=40); lathe([(.12,.45),(.1,1.5)],'altin',c=(0,0,-1.0),n=8)
            corap((-.2,3.9,-1.0),'cicek2','jarse_beyaz',1.0,(0,0,0)); grid(lambda u,v:((.35+1.05*v)*math.cos(u*2*pi),2.75-.25*v+.16*math.sin(u*2*pi*9)*v,-1.0+(.35+1.05*v)*math.sin(u*2*pi)),54,5,'tul',uvk=(3,1)); ccyl((0,.22,0),2.2,.24,'metal'); ccyl((0,2.2,-1.0),.4,1.7,'cloth')
        grab((-1.45,2.6,5.6),'handle',(1,0,0)); tube(smoothpath([(-1.7,2.3,5.0),(-1.3,2.6,5.2),(-1.3,2.6,6.0),(-1.7,2.3,6.2)],4),.13,'altin')
        cyl((-.2,.8,-5+9.4),1.25,1.6,'cicek1',b=.25,col='plastic'); cyl((-.2,1.7,4.4),.9,.3,'altin',b=.08,n=32,col='metal')   # ruj kapağı basamağı
        # çalar saat
        with at((-14.6,0,3.0),(0,24,0)): lathe([(0,-1.0),(2.3,-1.0),(2.5,-.8),(2.5,.8),(2.3,1.0)],'boya_kirmizi',c=(0,3,0),r=(90,0,0),n=36); decal((0,3,1.02),4.4,4.4,'saat') if 0 else None; 
        with at((-14.6,3,3.0),(0,24,0)):
            with at((0,0,1.01),(90,0,0)): disk((0,0,0),2.25,'saat',0)
            rbox((.35,.45,1.1),(.16,1.2,.06),'siyah',b=.02,r=(0,0,-38)); rbox((-.0,.75,1.12),(.12,1.7,.06),'siyah',b=.02); [ball((s*1.35,2.65,0),(.95,.7,.95),'altin',n=16) for s in (-1,1)]; tube(smoothpath([(-1.2,3.2,0),(0,4,0),(1.2,3.2,0)],5),.13,'altin'); [tube([(s*1.4,-2,0),(s*2,-3,0)],.2,'altin') for s in (-1,1)]; ccyl((0,0,0),2.5,1.0,'metal',r=(90,0,0)); cbox((0,-2.6,0),(1.7,.4,.9),'metal'); ses('saat',(0,0,0))
        # lamba
        lathe([(0,0),(2.0,0),(2.1,.3),(.8,.8),(.5,2),(1.0,3.2),(1.1,4.2),(.4,5.4),(.3,8)],'porselen',c=(-16,0,-5),n=28) if 0 else None
    # yandan sarkan inci kolye: üst kata çıkış tutamağı
    pts=hangrope((8.9,SH-.15,8.5),(14.6,SH-.15,8.5),1.7,30); [ball(tuple(v),.27,'porselen',n=10) for v in pts]; grab((11.75,SH-1.7,8.8),'rope',(0,0,1),.7,(10.4,SH-1.5,8.8),(13.1,SH-1.5,8.8))
    ok_kagit((B+6.2,SH+.09,3.6),(-90,0,0),180,1.3)
    kisim('Kazak Katı',Lw(A,13,14),(8,5,9)); kisim('Kravat Katı',Lw(B,20.5,12),(8,3.4,8)); kisim('Eldiven Katı',Lw(A,28,12),(8,3.6,8)); kisim('Dolabın Tepesi',Lw(0,47,1),(8,5,18)); kisim('Çorap Sarayı',Lw(A,39.5,13),(6,3.2,8.6))
# --------------------------------------------------------------- oyun verisi
def cp(c,h,a,b,yaw=pi/2): cpoint(Lw(*c),(h[2],h[1],h[0]),Lw(*a),Lw(*b),yaw) # yaw: kayıt yerinde kamera rotadaki sıradaki durağa baksın
T1,T2,T3,T4,T6=t1,t2,t3,t4,t6
cp((-4,9.2,21.9),(4.2,1.6,4.2),(-4.6,7.88,21.4),(-3.2,7.88,22.6))
cp((A,T1+1.4,12),(8,1.6,4),(A-1.6,T1+.05,12),(A-.2,T1+.05,13),0)
cp((B,T2+1.4,11.4),(8,1.6,3.6),(B+1,T2+.05,12),(B+2.4,T2+.05,12.6),3.107)
cp((B,T4+1.4,11),(8,1.6,3.4),(B-3,T4+.05,11),(B-1.6,T4+.05,11.6),0)
cp((9,SH+1.4,2),(8,1.6,5.5),(8,SH+.1,5.4),(9.4,SH+.1,5.4),2.723)
P=Lw
K.extra['pickups']=[('şapka kutusunun arkası',P(5.8,.7,16.9)),('naftalin topları',P(A-7,T1+.7,14.5)),('berenin tepesi',P(21.5,3.8,11)),('kemerin arkası',P(B+2.2,T2+.7,9.2)),('mücevher kutusunun arkası',P(-8.2,SH+.7,.5))]
rota=[('dogus',P(21,.2,24),''),('kitap',P(13.8,1.2,24),'zipla',P(19.4,.0,24)),('sapka',P(6.6,3.62,22.4),'sapan',P(11.4,1.2,23.4)),('puf',P(-2.4,7.83,21.9),'sapan',P(3.4,3.62,22)),('kazak',P(-7.5,T1,13.8),'ip',P(-3.6,7.83,21.8),dict(g=P(A+4.4,Y1[0]-1.6,17.3))),('deste1',P(A+5.4,T1+3.35,12),'sapan',P(A-.4,T1,12.4)),('kravat',P(2.6,T2,13.2),'sapan',P(A+6.8,T1+3.35,13)),('deste2',P(B-5.2,T2+2.9,9.6),'sapan',P(B+1.6,T2,11.4)),('eldiven',P(-2.6,T3,11.6),'sapan',P(1.9,T2+2.9,10.4)),
 ('pijama',P(2.6,T4,11.6),'ip',P(-4.2,T3,11.4),dict(g=P(.2,30.2,11.4))),('deste3',P(B+4.6,T4+2.75,11),'sapan',P(B-1.6,T4,11.4)),('tepe',P(11.8,SH,6.3),'ip',P(12.4,T4+2.75,12.6),dict(g=P(11.75,SH-1.5,8.8))),('kutu',P(-3.6,SH+3.65,.2),'sapan',P(1.8,SH,2.6)),('saray',P(A+.6,T6+.9,12.6),'atla',P(-6.2,SH+3.65,5.8),dict(dy=1.8))]
bitir(K,se=.0001,rota=rota,intro=dict(p=[8,30,40],look=[44,24,6]),spawns=[dict(p=list(Lw(21,.3,23.4)),yaw=2.6),dict(p=list(Lw(21.4,.3,24.8)),yaw=2.6)],goal=dict(c=list(Lw(A,T6+1.4,12)),h=[5.2,1.5,4.6]),killY=-8,bounds=dict(min=[KX0,-2,KZ0],max=[KX1,KY,KZ1]),
 sun=dict(yon=[-.42,.50,.76],renk='#a9c0ff',guc=2.4,hedef=[36,18,10],uzak=80,yari=40),ortam=(30,26,12),dunya=('#5a6ea8',.35),
 lambalar=[dict(tip='POINT',p=(32.7,27.5,-15.1),yon=None,renk='#ffb566',guc=4200,shadow_soft_size=1.4),dict(tip='POINT',p=Lw(A,44.5,13),yon=None,renk='#ffc473',guc=1500,shadow_soft_size=1.2),dict(tip='POINT',p=Lw(4,54,10),yon=None,renk='#ffcf90',guc=1900,shadow_soft_size=2),dict(tip='AREA',p=(6,46,20),yon=(-.75,.45,.2),renk='#ffb878',guc=5200,size=16),dict(tip='AREA',p=(9,15,-3),yon=(-1,.05,-.1),renk='#ffa968',guc=3600,size=16),dict(tip='AREA',p=(17.5,30,49),yon=(0,-.1,1),renk='#86a4ff',guc=26000,size=26)],
 isiklar=[dict(p=[32.7,27,-13],renk='#ffb566',guc=240,uzak=60),dict(p=list(Lw(A,43.5,14)),renk='#ffc473',guc=90,uzak=22),dict(p=[14,34,22],renk='#ffc88c',guc=320,uzak=80)],
 env=dict(background='#1a2348',fog=['#2a2f55',60,320],exposure=1.22,yogunluk=1,dolayli=1.25),spekular=1.8)
