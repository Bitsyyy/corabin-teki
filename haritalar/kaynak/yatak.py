import sys; sys.path.insert(0,'/root/w/src')
import kit; from kit import *
K=yeni('yatak-alti')
import esya; from esya import *
from ortak import malzeme_seti, bitir
import oda; from oda import *
malzeme_seti(); malz2()
rr=random.Random(5)
duvarlar(); yatak(); komodin(29.5); K.lmk=.6; dolap(); K.lmk=1
# --- uzakta oda eşyası: tablo, saat, sandalye, kilim
K.lmk=.6
with at((KX0+.2,34,16),(0,90,0)): rbox((0,0,0),(15,19,.8),'altin',b=.25); decal((0,0,.42),13,17,'tablo')
with at((28,40,KZ0+.3)): lathe([(0,0),(5,0),(5.4,.6),(4.8,.9),(0,.7)],'ceviz_koyu',r=(90,0,0),n=36); K.xf.append(K.xf[-1]@M.LocRotScale(V((0,0,.95)),Euler((pi/2,0,0)).to_quaternion(),V((1,1,1)))); disk((0,0,0),4.6,'saat'); K.xf.pop(); rbox((.9,1.0,1.1),(.3,3.4,.1),'siyah',b=.02,r=(0,0,-40)); rbox((-1.2,.4,1.1),(.22,4.2,.1),'siyah',b=.02,r=(0,0,70))
rbox((-4,0,28),(62,.12,26),'kilim',b=.03); 
for x in (-35.4,27.4):
    for i in range(52): tube([(x,.12,15.4+i*.5),(x+(1.4 if x>0 else -1.4),.06,15.4+i*.5+rr.uniform(-.2,.2))],.07,'hali_puskul',n=4,cap=False)
with at((-38,0,38),(0,130,0)):   # sandalye + üstünde hırka
    for x in (-5,5):
        for z in (-5,5): lathe([(.55,0),(.8,6),(.7,15)],'ceviz',c=(x,0,z),n=12)
        rbox((x,24,-5.3),(1,20,1),'ceviz',b=.2,r=(-5,0,0))
    rbox((0,15.4,0),(12.4,1,12),'ceviz_koyu',b=.3); [rbox((0,20+q*5,-5.6-q*.4),(10,2.2,.6),'ceviz',b=.2) for q in range(3)]
    with at((0,31.5,-6.6)): panel(lambda t:-6,lambda t:6,0,-13,'orgu1',nu=30,nv=18,seed=2,amp=.5,z=1.2); panel(lambda t:-6,lambda t:6,0,-8,'orgu1',nu=30,nv=12,seed=4,amp=.5,z=-.6)
K.lmk=1
# --------------------------------------------------------------- parçalar
def kitap(c,ry,w,h,d,mk,kt=None,ks=None,col=True):
    """yatık kitap: w en (x), h kalınlık, d boy (z). sırt +x"""
    with at(c,(0,ry,0)):
        rbox((-.1,h/2,0),(w-.5,h-.36,d-.4),'sayfa',b=.03,seg=1)
        for y in (.09,h-.09): rbox((0,y,0),(w,.18,d),mk,b=.06)
        rbox((w/2-.08,h/2,0),(.22,h,d),mk,b=.08)
        if kt: 
            with at((0,h+.008,0),(-90,0,0)): decal((0,0,0),w*.96,d*.96,kt)
        if ks: 
            with at((w/2+.04,h/2,0),(0,90,0)): decal((0,0,0),d*.96,h*.86,ks)
        if col: cbox((0,h/2,0),(w/2,h/2,d/2),'cardboard')
def kup(c,ry,s,harf,rx=0):
    with at(c,(rx,ry,0)):
        rbox((0,s/2,0),(s,s,s),'kup_ahsap',b=s*.07,seg=3)
        for q,(r) in enumerate(((0,0,0),(0,90,0),(0,180,0),(0,270,0),(-90,0,0))):
            with at((0,s/2,0),r): decal((0,0,s/2+.012),s*.84,s*.84,'kup_'+'corap'[(harf+q)%5])
        cbox((0,s/2,0),(s/2,s/2,s/2),'wood')
def toz(p,r,seed=0,m='toz',tel=0,col=False):
    ball(p,r,m,n=22,nz=.5,freq=2.6,seed=seed); q=random.Random(seed)
    for i in range(int(90+260*r*r) if tel else 70):
        d=V((q.gauss(0,1),q.gauss(.2,1),q.gauss(0,1))).normalized(); a=V(p)+d*r*.85; e=a+(d+V((q.uniform(-.9,.9),q.uniform(-.9,.9),q.uniform(-.9,.9))))*r*q.uniform(.3,.75); md=(a+e)/2+V((q.uniform(-.2,.2),q.uniform(-.2,.3),q.uniform(-.2,.2)))*r; w=V((.009,.006,.009))*(1+r*.4)
        toplu('toz_tel',[a-w,a+w,md-w,md+w,e],[(0,1,3,2),(2,3,4)])
def yaysar(p,rad,h,m='celik_mat',tur=5,kal=.14,uc=True):
    n=tur*16; pts=[(p[0]+rad*(1-.25*math.sin(pi*i/n))*math.cos(i*2*pi/16),p[1]-h*i/n,p[2]+rad*(1-.25*math.sin(pi*i/n))*math.sin(i*2*pi/16)) for i in range(n+1)]
    tube(pts,kal,m,n=8); ccyl((p[0],p[1]-h/2,p[2]),rad*.9+kal,h/2,'metal')
def misket(p,r,m): ball(p,r,m,n=22); tube([(p[0]+r*.55*math.cos(a*2.2)*math.sin(a),p[1]+r*.8*math.cos(a),p[2]+r*.55*math.sin(a*2.2)*math.sin(a)) for a in np.linspace(.3,2.8,16)],r*.16,'cicek1' if m=='misket1' else 'boya_mavi',n=5,flat=2)
def dugme(p,r,m,rot_=(0,0,0)):
    with at(p,rot_): 
        lathe([(0,.0),(r,.0),(r*1.02,.1*r+.05),(r*.92,.2*r+.05),(r*.72,.14*r+.03),(0,.12*r+.03)],m,n=24)
        ccyl((0,.09*r,0),r,.09*r,'plastic')
        for a in range(4): cyl((.22*r*math.cos(a*1.57+.78),.13*r+.03,.22*r*math.sin(a*1.57+.78)),.09*r,.03,'siyah',b=0,n=10)
def makarak(p,r,h,m,rot_=(0,0,0)):
    with at(p,rot_):
        for y in (.12,h-.12): cyl((0,y,0),r,.24,'kup_ahsap',b=.08)
        lathe([(r*.5,.24)]+[(r*(.8+.05*(i%2)),.24+(h-.48)*i/22) for i in range(23)]+[(r*.5,h-.24)],m,n=22); ccyl((0,h/2,0),r,h/2,'wood')
# --------------------------------------------------------------- giriş: halı, terlik, kitap
with at((-34,.05,6)):
    rbox((0,.18,0),(20,.36,17),'terlik2',b=.16); cbox((0,.2,0),(10,.25,8.5),'cloth')
    for i in range(3000):   # yalnız rastgele sırayı korur
        x,z=rr.uniform(-10,10),rr.uniform(-8.5,8.5); a_=rr.uniform(0,6.28); d_=V((math.cos(a_),0,math.sin(a_))); w_=V((-d_.z,0,d_.x))*.035; b_=V((x,.33,z)); o_=b_+d_*.1+V((0,rr.uniform(.12,.2),0)); e=o_+d_*rr.uniform(.12,.28)+V((0,rr.uniform(-.02,.08),0))
def terlik(p,ry,s=1,col=True):
    with at(p,(0,ry,0),s):
        S=[(2.0*(1 if x>0 else .92)*math.cos(a)*(1-.14*math.exp(-((math.sin(a)*5+.8)/1.7)**2)),5.2*math.sin(a)) for a in np.linspace(0,2*pi,40)[:-1] for x in (math.cos(a),)]
        with at((0,.4,0),(90,0,0)): prism(S,.8,'lastik',b=.18,seg=3)
        with at((0,.95,0),(90,0,0)): prism([(a*.94,b*.96) for a,b in S],.5,'terlik2',b=.2,seg=3)
        def ust(u,v):
            a=pi*u; z=-.2-5.0*v; w=2.15*math.sqrt(max(.0,1-(max(0,v-.35)/.68)**2)) if v>.35 else 2.12; hh=2.6*(1-v*.62)*math.sqrt(max(0,1-max(0,v-.55)**2*3.6)); return (w*math.cos(a),.9+hh*math.sin(a),z)
        grid(ust,22,16,'terlik',uvk=(2.4,2),hem=.2,hemm='terlik2'); ball((0,3.4,-1.2),1.0,'terlik2',n=20,nz=.35,freq=3)
        if col:
            for i in range(8):
                z=-4.55+1.3*i; zz=z; hw=max(min(S,key=lambda q:abs(q[1]-zz)+(9 if q[0]<0 else 0))[0],.3); cbox((0,.6,z),(hw,.6,.65),'cloth')
            kabuk(lambda u,v:ust(u,v*.96),6,5,.16); elips((0,3.4,-1.2),.95)
kitap((-29.2,.4,3),14,6.6,1.15,8.6,'kitap3','kt_kara','ks_kara')
terlik((-23.8,0,6.6),-62,1.15); terlik((-31,0.3,14.2),28,1.15)
ok_kagit((-29.0,1.57,5.0),(-90,0,0),0,1.3)
# --------------------------------------------------------------- Toz Ormanı
kup((-18.6,0,2.2),12,2.6,0); kup((-15.3,0,-1.0),-18,3.9,1); kup((-14.9,0,4.2),33,2.0,2) if 0 else None; kup((-16.4,0,-10),50,3.0,3)
for i,(x,z,r) in enumerate(((-19,-6,1.8),(-17.6,9.5,2.1),(-20,11.4,1.3),(-13,8.8,1.3),(-20.3,-11.6,2.4),(-11.8,-9.6,1.8),(-18.3,-1.4,.7),(-9,-12,2.2),(-6,11.8,1.4),(4,12.2,1.7),(19,11.8,2.2),(19.4,-4,1.3),(-1.5,-12.3,1.9),(8.4,-12.2,1.5),(-14.2,12,.9),(20,3,.9))):
    toz((x,r*.8,z),r,i,['toz','toz_pembe'][i%3==1],int(60+50*r)); 
    if r>.5: ccyl((x,r*.8,z),r*.97,.02,'cloth',type='capsule')
for i in range(10):   # toz ağaçları: latalardan sarkan ağ ve toz iplikleri
    x,z=rr.uniform(-20,-7),rr.choice([rr.uniform(-12,-5),rr.uniform(6,12)]); L=rr.uniform(3,8); tube(smoothpath([(x,11.5,z),(x+rr.uniform(-.6,.6),11.5-L*.5,z+rr.uniform(-.6,.6)),(x+rr.uniform(-.4,.4),11.5-L,z)],5),lambda t:.05+.12*abs(math.sin(t*17)),'toz',n=5); toz((x,11.3-L,z),rr.uniform(.35,.8),i+50,'toz',26)
for s in ((-19.6,11.4,-12,1),(-19.6,11.4,12,-1),(19.8,11.4,12.2,-1)):   # örümcek ağı köşeler
    c=V(s[:3]); A=V((6*(1 if s[0]<0 else -1),0,0)); B=V((0,-6,0)); 
    for i in range(6): q=i/5; tube([c,c+A*(1-q)+B*q],.02,'toz_tel',n=3,cap=False)
    for k in range(1,6): tube([c+(A*(1-q/8)+B*q/8)*(k/6)*(1-.08*math.sin(q*pi*1.0)) for q in range(9)],.015,'toz_tel',n=3,cap=False)
# zıplatan toz yumağı
toz((-9.6,.85,3.6),1.55,77,'toz_pembe',170); ccyl((-9.6,.9,3.6),1.25,.8,'cloth'); zone('bounce',(-9.6,2.05,3.6),(1.2,.4,1.2),id='tozyay')
# ayakkabı kutusu
with at((-6.6,0,-3.4),(0,8,0)):
    rbox((0,2.3,0),(9.4,4.6,6.2),'karton',b=.08); rbox((0,4.55,0),(9.9,1.1,6.7),'karton_kir',b=.1); decal((0,2.1,3.115),4.6,2.6,'adimsan')
    with at((-4.71,2.1,0),(0,-90,0)): decal((0,0,0),4.4,2.6,'adimsan')
    cbox((0,2.55,0),(4.95,2.55,3.35),'cardboard')
    with at((0,5.11,.6),(-90,0,0)): ok_kagit((1.6,0,0),(0,0,0),0,1.4)
corap((-10.6,5.9,-3.2),'jarse_mercan','jarse_beyaz',1,(0,120,0)); ccyl((-10.62,5.55,-3.18),.33,.3,'cloth',type='capsule')
# --------------------------------------------------------------- Kayıp Eşyalar Şehri
with at((2.4,0,-1.8),(0,-6,0)):   # kitap kulesi
    kitap((0,0,0),4,7.4,1.5,9.6,'kitap2','kt_ans','ks_ans'); kitap((.2,1.5,-.2),-9,6.8,1.3,9,'kitap4',None,'ks_su'); kitap((-.1,2.8,.1),7,7.0,1.6,9,'kitap1','kt_ceza','ks_ceza'); kitap((.1,4.4,0),-3,6.4,1.2,8.4,'kitap3','kt_kara','ks_kara')
with at((2.2,5.62,-3.2),(0,24,0)):   # termofor (sızdırır)
    def tf(sg):
        def f(u,v): 
            a=2*pi*u; r=v; x=2.3*r*math.copysign(abs(math.cos(a))**.7,math.cos(a)); z=3.0*r*math.copysign(abs(math.sin(a))**.7,math.sin(a)); return (x,.75+sg*.72*math.sqrt(max(0,1-r**3.2))+.05*math.sin(x*5)*(1-r)*(sg>0),z)
        return f
    grid(tf(1),64,16,'lastik',uvk=(4,2)); grid(tf(-1),64,10,'lastik',uvk=(4,2),flip=True); 
    tube([(0,.75,2.8),(0,.75,3.9)],.62,'lastik',n=14); lathe([(.62,0),(.78,.1),(.78,.5),(.45,.62),(.4,.95),(0,1.0)],'siyah',c=(0,.75,3.7),r=(90,0,0),n=40)
    for i in range(5): tube([(-1.5+i*.75,1.46-.1*abs(i-2)**1.5*.6,-1.9),(-1.5+i*.75,1.46-.1*abs(i-2)**1.5*.6,1.6)],.07,'lastik',n=5)
    [cbox((0,.75,0),(a,b,c),'plastic') for a,b,c in ((2.1,.42,2.8),(1.75,.62,2.35),(1.2,.7,1.7))]; ccyl((0,.75,3.5),.62,.85,'plastic',r=(90,0,0)); ccyl((0,.75,4.05),.8,.3,'plastic',r=(90,0,0)); zone('wet',(0,2.0,0),(1.9,.7,2.6),id='termofor',rate=.9); ses('termofor',(0,1,0))
su=[(4.6,5.63,.2),(4.9,5.63,1.4)]; 
for i,(x,z,r) in enumerate(((7.4,.6,1.5),(8.3,1.8,.9),(6.6,2.0,.7))): ball((x,.02,z),r,'su',n=20,sq=(1,.04,1))
zone('wet',(7.5,.3,1),(1.8,.4,1.6),id='birikinti',rate=.6)
# kalem köprü: kitap kulesi -> kurabiye kutusu
def kalem(a,b,r=.42):
    a,b=V(a),V(b); d=(b-a).normalized(); L=(b-a).length; q=V((0,1,0)).rotation_difference(d); e=[math.degrees(t) for t in q.to_euler()]
    with at(tuple(a),tuple(e)):
        lathe([(0,0),(r*.95,0),(r,.1),(r,.9)],'kalem_pembe',n=6,sharp=20); lathe([(r*1.05,.9),(r*1.05,1.5)],'altin',n=14); lathe([(r,1.5),(r,L-1.4)],'kalem_sari',n=6,sharp=20); lathe([(r,L-1.4),(.12,L-.25)],'kup_ahsap',n=12); lathe([(.12,L-.25),(0,L)],'kursun',n=10); ccyl((0,L/2,0),r,L/2-r,'wood',type='capsule')
# kurabiye kutusu
with at((12.2,0,-3.6)):
    lathe([(0,0),(4.0,0),(4.05,.1),(4.05,5.2)],'kurabiye_yan',n=48); lathe([(4.0,5.0),(4.22,5.0),(4.26,5.1),(4.26,6.15),(4.15,6.3),(3.9,6.35),(0,6.35)],'altin',n=48); 
    disk((0,6.365,0),3.92,'kurabiye',90)
    ccyl((0,3.17,0),4.2,3.18,'metal')
kalem((4.9,6.25,-4.4),(10.6,6.75,-4.4)); kalem((4.7,6.2,-3.5),(10.9,6.75,-3.0),.4)
makarak((14.6,6.36,-5.4),1.0,1.7,'orgu1'); makarak((9.6,0,1.9),1.2,2.2,'orgu2',(90,40,0)) if 0 else None; dugme((14.8,6.37,-1.9),.8,'boya_mavi',(4,0,6)); 
# teneke otobüs / oyuncak
with at((-1.2,0,5.6),(0,18,0)):
    rbox((0,1.9,0),(6,2.6,2.7),'boya_kirmizi',b=.4,seg=4); rbox((0,3.4,0),(5.6,.5,2.5),'boya_beyaz',b=.22,seg=3); 
    for i in range(4): [rbox((-2.1+i*1.35,2.4,s*1.36),(1.0,.9,.08),'cam_koyu',b=.03) for s in (-1,1)]
    for x in (-1.9,1.9): [cyl((x,.72,s*1.25),.72,.5,'lastik_koyu',r=(90,0,0),b=.14) for s in (-1,1)]; [cyl((x,.72,s*1.52),.36,.06,'altin',r=(90,0,0),b=.02) for s in (-1,1)]
    rbox((3.02,2.4,0),(.1,.9,2.0),'cam_koyu',b=.03); [ball((3.02,1.25,s*.85),.24,'isik_sicak',n=10) for s in (-1,1)]
    tube([(-3,1.9,0),(-3.7,1.9,0)],.12,'altin'); [tube([(-3.7+.0*a,1.9+s*.55+.4*math.sin(a),.4*math.cos(a)) for a in np.linspace(0,2*pi,14)[:-1]],.12,'altin',n=6,closed=True) for s in (-1,1)]
    cbox((0,1.78,0),(2.95,1.42,1.33),'metal'); cbox((0,3.35,0),(2.75,.3,1.2),'metal'); [ccyl((x,.72,s*1.4),.72,.22,'metal',r=(90,0,0)) for x in (-1.9,1.9) for s in (-1,1)]; cbox((-3.6,1.9,0),(.55,.35,1.0),'metal')
misket((8.9,.8,5.2),.8,'misket1'); misket((4.6,.62,7.0),.62,'misket2'); misket((-12.4,.7,1.3),.7,'misket2'); ses('misket',(8.9,.8,5.2)); [ccyl(p,r,.01,'metal',type='capsule') for p,r in (((8.9,.8,5.2),.8),((4.6,.62,7),.62),((-12.4,.7,1.3),.7))]
dugme((6.6,.03,4.4),.9,'boya_yesil'); dugme((-4.4,.03,2.6),.7,'kalem_sari'); dugme((13,.03,3.4),.8,'boya_kirmizi'); 
ydecal((17.3,.1,5.0),3.4,4.8,'kart',35)
for x,z in ((9.8,3.2),(-3.2,9.6)): cyl((x,.12,z),1.1,.2,'altin',b=.05,n=48,col='metal')
# --------------------------------------------------------------- Süpürgenin İni
with dugum('supurge',(0,0,9.2)):
    lathe([(0,.35),(3.0,.35),(3.25,.5),(3.3,.9),(3.3,1.6),(3.15,1.9),(2.9,2.0),(0,2.05)],'supur_beyaz',n=56); lathe([(3.31,.75),(3.42,.8),(3.42,1.35),(3.31,1.4)],'supur_koyu',n=56)
    disk((0,2.062,0),2.95,'supurx',-90)
    cyl((1.55,2.2,0),.95,.45,'supur_koyu',b=.12,n=32); ball((2.4,2.3,0),.12,'isik_kirmizi',n=8)
    for s in (-1,1): 
        ball((3.05,1.55,s*.9),.42,'beyaz',n=18); ball((3.38,1.55,s*.86),.19,'siyah',n=12); rbox((3.1,2.03,s*.95),(.35,.2,1.1),'supur_koyu',b=.06,r=(s*24,0,0)); cyl((0,.45,s*2.4),.45,.5,'lastik_koyu',r=(90,0,0))
        for a in range(5): b=a*1.257; tube([(2.6,.25,s*2.3),(2.6+1.3*math.cos(b),.1,s*2.3+1.3*math.sin(b))],.045,'supur_koyu',n=4)
    ccyl((0,1.2,0),3.3,.84,'plastic'); ccyl((1.55,2.2,0),.95,.22,'plastic'); zone('hazard',(0,.45,0),(3.0,.3,3.0),id='supur',rate=1); ses('supurge',(0,1,0))
with at((19.7,0,8.4),(0,-90,0)):   # şarj istasyonu
    rbox((0,2.2,-1),(4,4.4,1),'supur_koyu',b=.25,seg=3); rbox((0,.12,.8),(4,.24,3),'supur_koyu',b=.08); rbox((0,3.3,-.46),(1.6,.24,.08),'isik_led',b=.03); cbox((0,2.2,-1),(2,2.2,.5),'plastic')
    for i in range(3): corap((-1.2+1.2*i,.9,-.1),['jarse_sari','jarse_petrol','jarse_mercan'][i],'jarse_beyaz',.55,(0,90,60)) 
# bavul
with at((14.6,0,-10.4),(0,0,0)):
    pass
with at((11.4,0,-11.0)):
    rbox((0,2.6,0),(11.6,5.0,5.4),'deri',b=.32,seg=5)
    for y in (2.6,): tube([(sx*5.82,y,sz*2.72) for sx,sz in ((-1,-1),(1,-1),(1,1),(-1,1))],.12,'altin',n=6,closed=True)
    for x in (-3.4,3.4): rbox((x,2.6,0),(1.0,5.1,5.5),'deri_acik',b=.1); rbox((x,3.4,2.8),(1.3,1.1,.2),'altin',b=.06)
    for sx in (-1,1):
        for sz in (-1,1): ball((sx*5.42,5.0-.32,sz*2.33),.46,'altin',n=12,sq=(1,.8,1))
    tube(smoothpath([(-1.4,2.6,2.8),(-1.3,2.6,3.6),(1.3,2.6,3.6),(1.4,2.6,2.8)],5),.24,'deri_acik'); cbox((0,2.6,0),(5.8,2.55,2.75),'cardboard')
with at((12.6,5.1,-11.2),(0,6,0)):   # üstünde katlı battaniye
    for i,mm in enumerate(('orgu2','battaniye','orgu4')): rbox((0,.55+i*1.05,0),(7.4-.2*i,1.1,4.8-.1*i),mm,b=.32,seg=5)
    [cbox((0,.55+i*1.05,0),(3.64-.1*i,.55,2.34-.05*i),'cloth') for i in range(3)]
# fener: devrilmiş, ormana ışık verir
with at((-2.6,.75,-9.6),(0,28,0)):
    lathe([(0,-3.4),(.6,-3.4),(.66,-3.3),(.66,1),(1.0,1.8),(1.1,1.9),(1.1,2.5),(.95,2.5)],'boya_kirmizi',r=(0,0,90),n=26); yigin([(.66,-3.4),(.66,1),(1.0,1.8),(1.1,1.95),(1.1,2.5)],'plastic',r=(0,0,90)); cyl((-2.35,0,0),.92,.05,'isik_sicak',r=(0,0,90),b=0); rbox((1.2,.66,0),(.9,.2,.4),'siyah',b=.06)
# --------------------------------------------------------------- Yaylar
for x,z,h in ((3.4,6.6,2.6),(7.2,3.4,2.2),(9.2,-7.8,3.0),(15.8,-3.2,2.4),(17.6,-8.2,3.2),(5.6,-9.4,2.0)): yaysar((x,11.8,z),.8,h)
yaysar((8.2,11.6,-7.2),.9,2.6); grab((8.2,8.9,-7.2),'hook',(0,1,0)); yaysar((16.4,11.6,-6.2),.9,2.4); grab((16.4,9.1,-6.2),'hook',(0,1,0))
with dugum('yayli',(17.0,8.4,-1.6)):   # sallanan yay + düğme platform
    yaysar((0,3.4,0),.55,3.0,'celik',7,.12); dugme((0,-.1,0),1.7,'orgu3'if 0 else 'boya_kirmizi'); ccyl((0,1.9,0),.55,1.5,'metal',type='capsule')
corap((-13.6,11.3,-3.4),'jarse_petrol','jarse_sari',1.1,(0,50,0)); corap((14,11.2,6),'jarse_sari','jarse_mercan',1.1,(0,200,0)); corap((-2,11.2,1.4),'jarse_beyaz','jarse_petrol',1.0,(0,90,0))
for p in ((-13.6,11.3,-3.4),(14,11.2,6),(-2,11.2,1.4)): mandal((p[0],p[1]+.2,p[2]),'mandal2',g=False)
# --------------------------------------------------------------- kalorifer: sıcak hava bacası (yatak ile duvar arası)
with at((13.5,0,-18.4)):
    for i in range(12):
        x=-6.6+i*1.2; rbox((x,7.2,0),(1.02,11.4,1.7),'radyator',b=.42,seg=4)
    for y in (2.2,12.2): tube([(-7.2,y,0),(7.2,y,0)],.42,'radyator',n=12)
    tube(smoothpath([(7.2,2.2,0),(8.6,2.2,0),(8.8,1.6,0),(8.8,0,0)],5),.36,'radyator'); lathe([(.5,0),(.7,.2),(.75,1.4),(.6,1.6)],'plastik_gri',c=(8.0,2.2,0),r=(0,0,90),n=16); cbox((0,7.2,0),(7.2,5.75,.9),'metal'); ccyl((8.5,1.2,0),.65,1.3,'metal'); ses('kalorifer',(0,8,0))
    rbox((0,13.4,.0),(15.6,.4,2.4),'mermer',b=.1,col='tile')
zone('wind',(14.2,14.5,-15.6),(6.9,8.5,1.8),id='sicak',force=[0,29.5,0]); zone('dry',(13.5,10,-15.8),(6.2,5,1.6),id='sicakkuru',rate=1.0)
grab((9.4,14.9,-17.6),'hook',(0,0,1)); tube(smoothpath([(9.4,13.6,-17.6),(9.4,14.6,-17.6),(9.4,14.95,-17.3),(9.4,14.6,-17.0)],5),.1,'altin')
# komodin üstü: hedef
with at((29.5,16.85,-12.5)):
    kitap((-3.6,0,1.6),20,4.4,.9,6,'kitap2','kt_ans',None); lathe([(0,0),(1.0,0),(1.05,.1),(1.1,2.6),(1.0,2.6),(.95,.2),(0,.2)],'camtas',c=(3.6,0,3.0),n=36); ccyl((3.6,1.3,3.0),1.08,1.3,'tile'); 
    ok_kagit((-.2,.02,3.6),(-90,0,0),0,1.6)
# --------------------------------------------------------------- oyun verisi
kisim('Toz Ormanı',(-15,5,0),(7,6,13)); kisim('Kayıp Eşyalar Şehri',(3,6,-1),(9.5,6,9)); kisim('Süpürgenin İni',(16,5,3),(5,6,9)); kisim('Yaylar',(13,14,-14),(9,8,5)); kisim('Komodin',(29.5,20,-12.5),(8,4,7))

cpoint((-15.3,4.9,-1),(1.9,1.4,1.9),(-15.8,3.95,-1.2),(-14.7,3.95,-.8),pi/2)
cpoint((-6.6,6.4,-3.4),(4.8,1.6,3.2),(-6.2,5.15,-3.8),(-6.2,5.15,-2.6),pi/2)
cpoint((2.4,7,-.2),(3,1.6,4),(2.2,5.65,.8),(3.2,5.65,1.6),pi/2)
cpoint((12.2,7.6,-3.6),(3.8,1.6,3.8),(11.8,6.4,-3.4),(12.8,6.4,-3.0),3.037)
cpoint((12.6,9.6,-11.2),(3.4,1.6,2.2),(12,8.3,-11.2),(13.2,8.3,-11.2),1.623)
K.extra['pickups']=[('terliğin içi',(-31.7,2.1,12.9)),('küplerin arkası',(-14.3,.7,-12.6)),('süpürgenin yolu',(9,.7,11.5)),('kalorifer dibi',(17,.7,-16.4)),('bavulun arkası',(8,.7,-14.9))]
rota=[('dogus',(-37,.45,8),''),('kitap',(-29.2,1.55,3),'zipla',(-34,.45,4.2)),('kup1',(-18.6,2.6,2.2),'sapan',(-24.6,1.3,4.6) if 0 else (-22.2,0,1.6)),('kup2',(-15.3,3.9,-1),'zipla',(-18.2,2.6,1.6)),('kutu',(-7.6,5.12,-3.0),'sapan',(-14.4,3.9,-1.2)),('kitaplar',(2.4,5.62,1.4),'zipla',(-2.0,5.12,-2.2)),('kalem',(7.6,6.95,-3.9),'zipla',(4.0,5.62,-.2)) if 0 else ('kurabiye',(11.4,6.37,-2.6),'sapan',(4.6,5.62,1.0)),('battaniye',(12.6,8.3,-10.6),'sapan',(12.2,6.37,-6.6)),('komodin',(27,16.85,-12),'hava',(12.6,8.3,-12.6))]
bitir(K,rota=rota,intro=dict(p=[-44,16,30],look=[-4,6,0]),spawns=[dict(p=[-37,.4,7.2],yaw=pi/2),dict(p=[-37,.4,8.8],yaw=pi/2)],goal=dict(c=[29.5,18.4,-12.5],h=[6.4,1.6,5.8]),killY=-8,bounds=dict(min=[KX0,-2,KZ0],max=[KX1,KY,KZ1]),
 sun=dict(yon=[.10,.30,.95],renk='#ffb884',guc=7.0,hedef=[0,6,4],uzak=80,yari=46),ortam=(0,6,2),dunya=('#ffe2c8',.9),
 lambalar=[dict(tip='SPOT',p=(-4.9,1.0,-8.4),yon=(.86,-.12,-.42),renk='#ffd9a0',guc=9000,spot_size=1.3,spot_blend=.6,shadow_soft_size=.4),dict(tip='POINT',p=(32.7,27.5,-15.1),yon=None,renk='#ffc37a',guc=5200,shadow_soft_size=1.2),dict(tip='AREA',p=(17.5,30,49),yon=(0,-.12,1),renk='#ffd0a4',guc=60000,size=26),dict(tip='AREA',p=(0,11.2,-2),yon=(0,1,0),renk='#ffd9b4',guc=3600,shape='RECTANGLE',size=38,size_y=22),dict(tip='AREA',p=(-2,3,-19),yon=(0,.1,1),renk='#9db4ff',guc=1700,shape='RECTANGLE',size=40,size_y=6),dict(tip='POINT',p=(18.6,3.6,8.4),yon=None,renk='#7dffb0',guc=260,shadow_soft_size=.3)],
 isiklar=[dict(p=[-6.5,2.2,-7.4],renk='#ffd9a0',guc=26,uzak=16),dict(p=[13.5,9.0,-15],renk='#ff9a5a',guc=30,uzak=15),dict(p=[31.5,24,-11],renk='#ffc37a',guc=160,uzak=30),dict(p=[2,8.5,3],renk='#ffd2a8',guc=110,uzak=34),dict(p=[-14,9,7],renk='#ffd2a8',guc=60,uzak=26)],
 env=dict(background='#ffc08a',fog=['#d9a57c',50,260],exposure=1.12,yogunluk=1.15,dolayli=1.15),spekular=2.0)
