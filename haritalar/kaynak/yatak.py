import sys; sys.path.insert(0,'/root/w/src')
import kit; from kit import *
K=yeni('yatak-alti')
import esya; from esya import *
from ortak import malzeme_seti, bitir
import oda; from oda import *
malzeme_seti(); malz2(); mat('et_nafta','#ffffff','et_nafta',fit=1,rough=.7,pof=1); mat('fermuar','#d9b25a',None,rough=.35,metal=.8)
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
kup((-18.6,0,2.2),12,2.6,0); kup((-15.3,0,-1.0),-18,3.9,1); kup((-14.9,0,4.2),33,2.0,2) if 0 else None; kup((-17.6,0,-4.9),50,2.2,3)
for i,(x,z,r) in enumerate(((-20.4,-5,1.5),(-17.8,11.6,2.1),(-20.8,8.6,1.2),(-13.4,11.6,1.3),(-20.6,-2.2,1.0),(-9.2,9.6,1.2),(-18.9,-1.6,.6),(-4.8,11.6,1.9),(.4,10.6,1.1),(4.6,11.6,1.7),(18.8,11.6,2.2),(20.2,7.2,1.2),(12.6,11.2,1.5),(9.0,6.6,.9),(-11.0,12.6,.9),(17.6,3.6,.9),(-12.2,-17.9,1.3),(-4.4,-18.2,1.0),(3.2,-18.3,1.3))):
    toz((x,r*.8,z),r,i,['toz','toz_pembe'][i%3==1],int(60+50*r)); 
    if r>.5: ccyl((x,r*.8,z),r*.97,.02,'cloth',type='capsule')
for i in range(10):   # toz ağaçları: latalardan sarkan ağ ve toz iplikleri
    x,z=rr.uniform(-20,-13.4),rr.choice([rr.uniform(-6,-3.6),rr.uniform(9,12.4)]); L=rr.uniform(3,8); tube(smoothpath([(x,11.5,z),(x+rr.uniform(-.6,.6),11.5-L*.5,z+rr.uniform(-.6,.6)),(x+rr.uniform(-.4,.4),11.5-L,z)],5),lambda t:.05+.12*abs(math.sin(t*17)),'toz',n=5); toz((x,11.3-L,z),rr.uniform(.35,.8),i+50,'toz',26)
for s in ((-19.6,11.4,-6.6,1),(-19.6,11.4,12,-1),(19.8,11.4,12.2,-1)):   # örümcek ağı köşeler
    c=V(s[:3]); A=V((6*(1 if s[0]<0 else -1),0,0)); B=V((0,-6,0)); 
    for i in range(6): q=i/5; tube([c,c+A*(1-q)+B*q],.02,'toz_tel',n=3,cap=False)
    for k in range(1,6): tube([c+(A*(1-q/8)+B*q/8)*(k/6)*(1-.08*math.sin(q*pi*1.0)) for q in range(9)],.015,'toz_tel',n=3,cap=False)
# zıplatan toz yumağı
toz((-3.4,.42,1.55),1.3,77,'toz_pembe',170); ccyl((-3.4,.65,1.55),1.15,.64,'cloth'); zone('bounce',(-3.4,1.78,1.55),(1.0,.2,1.0),id='tozyay'); kitap((-5.5,0,1.75),14,1.7,.72,1.4,'kitap4')   # basamak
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
for i,(x,z,r) in enumerate(((4.6,4.9,1.4),(5.5,5.9,.8),(3.5,5.8,.7))): ball((x,.02,z),r,'su',n=20,sq=(1,.04,1))
zone('wet',(4.6,.3,5.2),(1.7,.4,1.4),id='birikinti',rate=.6)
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
with at((-3.2,0,5.35),(0,184,0)):
    rbox((0,1.9,0),(6,2.6,2.7),'boya_kirmizi',b=.4,seg=4); rbox((0,3.4,0),(5.6,.5,2.5),'boya_beyaz',b=.22,seg=3); 
    for i in range(4): [rbox((-2.1+i*1.35,2.4,s*1.36),(1.0,.9,.08),'cam_koyu',b=.03) for s in (-1,1)]
    for x in (-1.9,1.9): [cyl((x,.72,s*1.25),.72,.5,'lastik_koyu',r=(90,0,0),b=.14) for s in (-1,1)]; [cyl((x,.72,s*1.52),.36,.06,'altin',r=(90,0,0),b=.02) for s in (-1,1)]
    rbox((3.02,2.4,0),(.1,.9,2.0),'cam_koyu',b=.03); [lathe([(0,0),(.34,.02),(.4,.12),(.36,.2),(.3,.14)],'altin',c=(3.0,1.35,s*.85),r=(0,0,-90),n=22) for s in (-1,1)]
    tube([(2.95,1.15,0),(3.45,1.15,0),(3.45,1.75,0),(3.95,1.75,0)],.09,'celik',n=8); cyl((3.78,1.75,0),.17,.62,'karton_kir',r=(0,0,90),b=.06); K.grabs.append(dict(id='krank',p=list(K.xf[-1]@V((3.72,1.75,0))),r=.7,n=list((K.xf[-1].to_3x3()@V((1,0,0))).normalized()),kind='handle',kol='far',acik='fener',kalici=True,sure=1.1,kapanma=.6))
    tube([(-3,1.9,0),(-3.7,1.9,0)],.12,'altin'); [tube([(-3.7+.0*a,1.9+s*.55+.4*math.sin(a),.4*math.cos(a)) for a in np.linspace(0,2*pi,14)[:-1]],.12,'altin',n=6,closed=True) for s in (-1,1)]
    cbox((0,1.78,0),(2.95,1.42,1.33),'metal'); cbox((0,3.35,0),(2.75,.3,1.2),'metal'); [ccyl((x,.72,s*1.4),.72,.22,'metal',r=(90,0,0)) for x in (-1.9,1.9) for s in (-1,1)]; cbox((-3.6,1.9,0),(.55,.35,1.0),'metal')
misket((10.6,.8,6.4),.8,'misket1'); misket((1.6,.62,8.6),.62,'misket2'); misket((-12.4,.7,1.3),.7,'misket2'); ses('misket',(10.6,.8,6.4)); [ccyl(p,r,.01,'metal',type='capsule') for p,r in (((10.6,.8,6.4),.8),((1.6,.62,8.6),.62),((-12.4,.7,1.3),.7))]
dugme((.8,.03,5.6),.9,'boya_yesil'); dugme((-9.4,.03,2.2),.7,'kalem_sari'); dugme((13,.03,3.4),.8,'boya_kirmizi'); 
ydecal((17.3,.1,5.0),3.4,4.8,'kart',35)
for x,z in ((11.4,3.6),(-7.4,8.6)): cyl((x,.12,z),1.1,.2,'altin',b=.05,n=48,col='metal')
# --------------------------------------------------------------- Süpürgenin İni
with dugum('supurge',(14.6,0,-12.9),(0,180,0)):
    lathe([(0,.35),(3.0,.35),(3.25,.5),(3.3,.9),(3.3,1.6),(3.15,1.9),(2.9,2.0),(0,2.05)],'supur_beyaz',n=56); lathe([(3.31,.75),(3.42,.8),(3.42,1.35),(3.31,1.4)],'supur_koyu',n=56)
    disk((0,2.062,0),2.95,'supurx',-90)
    cyl((1.55,2.2,0),.95,.45,'supur_koyu',b=.12,n=32); ball((2.4,2.3,0),.12,'isik_kirmizi',n=8)
    for s in (-1,1): 
        ball((3.05,1.55,s*.9),.42,'beyaz',n=18); ball((3.38,1.55,s*.86),.19,'siyah',n=12); rbox((3.1,2.03,s*.95),(.35,.2,1.1),'supur_koyu',b=.06,r=(s*24,0,0)); cyl((0,.45,s*2.4),.45,.5,'lastik_koyu',r=(90,0,0))
        for a in range(5): b=a*1.257; tube([(2.6,.25,s*2.3),(2.6+1.3*math.cos(b),.1,s*2.3+1.3*math.sin(b))],.045,'supur_koyu',n=4)
    ccyl((0,1.2,0),3.3,.84,'plastic'); ccyl((1.55,2.2,0),.95,.22,'plastic'); zone('hazard',(0,.45,0),(3.0,.3,3.0),id='supur',rate=1); ses('supurge',(0,1,0))
with at((18.7,0,-12.9),(0,-90,0)):   # şarj istasyonu
    rbox((0,2.2,-1),(4,4.4,1),'supur_koyu',b=.25,seg=3); rbox((0,.12,.8),(4,.24,3),'supur_koyu',b=.08); rbox((0,3.3,-.46),(1.6,.24,.08),'isik_led',b=.03); cbox((0,2.2,-1),(2,2.2,.5),'plastic')
    for i in range(3): corap((-1.2+1.2*i,.9,-.1),['jarse_sari','jarse_petrol','jarse_mercan'][i],'jarse_beyaz',.55,(0,90,60)) 
# bavul
with at((-19.3,0,-13.9),(0,90,0)):
    rbox((0,2.6,0),(11.6,5.0,5.4),'deri',b=.32,seg=5)
    for y in (2.6,): tube([(sx*5.82,y,sz*2.72) for sx,sz in ((-1,-1),(1,-1),(1,1),(-1,1))],.12,'altin',n=6,closed=True)
    for x in (-3.4,3.4): rbox((x,2.6,0),(1.0,5.1,5.5),'deri_acik',b=.1); rbox((x,3.4,2.8),(1.3,1.1,.2),'altin',b=.06)
    for sx in (-1,1):
        for sz in (-1,1): ball((sx*5.42,5.0-.32,sz*2.33),.46,'altin',n=12,sq=(1,.8,1))
    tube(smoothpath([(-1.4,2.6,2.8),(-1.3,2.6,3.6),(1.3,2.6,3.6),(1.4,2.6,2.8)],5),.24,'deri_acik'); cbox((0,2.6,0),(5.8,2.55,2.75),'cardboard')
with at((-19.2,5.1,-13.0),(0,94,0)):   # üstünde katlı battaniye
    for i,mm in enumerate(('orgu2','battaniye','orgu4')): rbox((0,.55+i*1.05,0),(7.4-.2*i,1.1,4.8-.1*i),mm,b=.32,seg=5)
    [cbox((0,.55+i*1.05,0),(3.64-.1*i,.55,2.34-.05*i),'cloth') for i in range(3)]
# fener: makaranın üstünde terazi gibi durur, kayışına asılan çorap onu çevirir (yönü ana/kaynak/fener.js verir)
FP=(-14.7,0,5.9); makarak(FP,1.15,1.75,'orgu3')
with dugum('fener',(FP[0],2.42,FP[2])):
    with at((0,0,0),(0,180,0),.86):
        lathe([(0,-3.0),(.6,-3.0),(.66,-2.9),(.66,1),(1.0,1.8),(1.1,1.9),(1.1,2.5),(.98,2.5),(.92,2.2),(.3,1.7),(0,1.7)],'boya_kirmizi',r=(0,0,90),n=30); cyl((-2.3,0,0),.93,.05,'cam',r=(0,0,90),b=0)
        for x in (-.2,.25,.7,1.9,2.2): lathe([(.67,-.07),(.73,-.05),(.73,.05),(.67,.07)],'siyah',c=(x,0,0),r=(0,0,90),n=26)
        rbox((-.6,.68,0),(.9,.2,.4),'siyah',b=.06); ccyl((.75,0,0),.66,2.15,'plastic',r=(0,0,90)); ccyl((-1.9,0,0),1.05,.5,'plastic',r=(0,0,90))
        tube(smoothpath([(1.55,-.62,.1),(1.5,-1.1,.16),(1.6,-1.45,0),(1.7,-1.1,-.16),(1.65,-.62,-.1)],6),.075,'orgu1',n=8,flat=1.6); rbox((1.6,-.66,0),(.4,.12,.5),'altin',b=.04)
    K.grabs.append(dict(id='kayis',p=list(K.xf[-1]@V((-1.38,-.95,0))),r=.7,n=[0,0,0],kind='hook',kol='fener',sure=.35,kapanma=.5))
# --------------------------------------------------------------- hurçlar: yatağın altını ikiye bölen kışlık torbaları
def hurc(x,y,w,h,mk,ic,seed):
    q=random.Random(seed)
    with at((x,y,-8.2)):
        rbox((0,h/2,0),(w-.12,h-.06,1.9),mk,b=.5,seg=5); cbox((0,h/2,0),(w/2,h/2,.98),'cloth')
        for sz in (-1,1):
            z=sz*.9; tube([(sx*(w/2-.42),yy,z) for sx,yy in ((-1,.4),(1,.4),(1,h-.42),(-1,h-.42))],.09,'orgu4',n=8,closed=True)
            pw,ph=w*.5,h*.46; rbox((-w*.12,h*.5,sz*.93),(pw+.5,ph+.5,.16),'orgu4',b=.07)
            n=4
            for k in range(n): rbox((-w*.12,h*.5-ph/2+ph*(k+.5)/n,sz*.99),(pw,ph/n-.05,.2),ic[(k+seed)%len(ic)],b=.09,seg=3)
            with at((w*.32,h*.62,sz*.965),(0,0 if sz>0 else 180,0)): decal((0,0,0),w*.2,w*.13,'et_nafta')
            tube([(-w/2+.8,h-.95,sz*.96),(w/2-.8,h-.95,sz*.96)],.07,'fermuar',n=6); rbox((w/2-1.1,h-1.2,sz*1.02),(.16,.42,.08),'fermuar',b=.03)
            tube(smoothpath([(w*.2,h*.36,sz*.95),(w*.22,h*.2,sz*1.12),(w*.32,h*.14,sz*1.2),(w*.42,h*.2,sz*1.12),(w*.44,h*.36,sz*.95)],5),.13,'orgu1',n=8,flat=.5)
hi=(('orgu2','battaniye','orgu3','pike_beyaz'),('basma','orgu1','orgu4','orgu2'),('orgu3','basma2','battaniye','orgu1'))
for k,(x,w) in enumerate(((-16.8,9.4),(-7.2,9.6),(2.4,9.4))):
    hurc(x,0,w,5.7,('kitap4','perde1','kitap2')[k],hi[k],k); hurc(x+(-.15,.1,0)[k],5.7,w,5.72,('perde1','kitap2','kitap4')[k],hi[(k+1)%3],k+3)
# --------------------------------------------------------------- Yaylar
def tutyay(x,y,z,m='celik_mat',id=None):   # asılınacak yay: ucunda kanca
    yaysar((x,11.75,z),.62,11.75-y-.55,m,4,.12); tube(smoothpath([(x+.45,y+.62,z),(x+.1,y+.5,z),(x,y+.2,z),(x+.18,y-.05,z),(x,y-.2,z),(x-.16,y-.05,z)],5),.085,'altin',n=8); g=grab((x,y,z),'hook',(0,0,0)); return g
for x,z,h in ((3.4,6.6,2.6),(8.6,3.4,2.2),(15.8,3.2,2.4),(-8.6,6.2,2.0),(-6,-1.4,1.6)): yaysar((x,11.8,z),.8,h)
# tenekeden kuzeye, sonra geçidin üstünden batıya. her adımın iki tutamağı var: ortak da asılacak yer bulsun
for x,y,z in ((12.6,8.8,-8.3),(10.2,8.7,-8.9),(9.3,8.9,-11.2),(7.4,8.8,-12.9),(6.2,8.9,-10.9),(-5.9,8.7,-11.0),(-6.4,8.9,-13.0),(-8.7,8.8,-12.0),(-14.0,8.9,-11.2),(-14.4,8.9,-13.2)): tutyay(x,y,z)
for a,b in (((4.6,9.1,-12.8),(.4,8.8,-11.6)),((4.0,9.3,-10.6),(.2,8.9,-10.6))):   # iki lata arasına gerilmiş don lastiği
    tube(hangrope(a,b,.12,14),.1,'orgu1' if a[2]<-12 else 'orgu3',n=8); [tube([(p[0],11.6,p[2]),p],.05,'orgu4',n=6) for p in (a,b)]; [ball(p,.2,'altin',n=10) for p in (a,b)]; grab(tuple((V(a)+V(b))/2),'rope',(0,0,0),a=a,b=b)
# atkıdan hamak: orta durak
HX,HY,HZ=-3.0,6.55,-11.7
def hamak(u,v):
    a=(u-.5)*2; b=(v-.5)*2; kk=abs(a)**2.6; return (HX+a*(2.35+.1*kk),HY+4.8*max(0,abs(a)-.62)**1.5*2.35+.16*b*b,HZ+b*1.75*(1-.5*kk))
grid(hamak,40,12,'battaniye',uvk=(1.6,1.0),hem=.1,hemm='orgu1'); 
for sx in (-1,1):
    with at((HX+sx*2.45,0,HZ)): tube([(0,9.0,0),(0,11.6,0)],lambda t:.42-.16*t,'battaniye',n=12,flat=1.6); [tube([(sx*.1,9.3+.1*k,-.5+.25*k),(sx*.35,8.2-.1*(k%2),-.6+.3*k)],.06,'orgu1',n=5) for k in range(5)]
cbox((HX,HY-.1,HZ),(1.5,.12,1.6),'cloth'); [cbox((HX+sx*1.8,HY+.32,HZ),(.42,.12,1.3),'cloth',r=(0,0,sx*48)) for sx in (-1,1)]
with dugum('yayli',(-11.4,7.4,-12.2)):   # sallanan yay + düğme platform
    yaysar((0,4.3,0),.3,3.9,'celik',9,.1); dugme((0,-.1,0),2.3,'boya_kirmizi')
# toz ormanı ve şehir: sarkan iplerin ucunda düğüm
for x,y,z,mm in ((-20.2,5.6,4.6,'orgu1'),(-17.2,6.6,-2.6,'orgu3'),(-19.4,4.6,.2,'orgu2'),(-8.4,8.9,-2.2,'orgu1'),(-1.9,8.9,-1.0,'orgu3'),(15.6,9.0,-.4,'orgu2'),(8.9,9.2,-1.4,'orgu1')):
    tube(smoothpath([(x,11.6,z),(x+.12,(11.6+y)/2,z-.1),(x,y,z)],6),.075,mm,n=8); ball((x,y,z),.24,mm,n=14,nz=.25,freq=3); [tube([(x,y-.1,z),(x+.16*math.cos(a),y-.62,z+.16*math.sin(a))],.03,mm,n=4) for a in (0,2.1,4.2)]; grab((x,y,z),'peg',(0,0,0))
corap((-13.6,11.3,-3.4),'jarse_petrol','jarse_sari',1.1,(0,50,0)); corap((14,11.2,6),'jarse_sari','jarse_mercan',1.1,(0,200,0)); corap((-2,11.2,1.4),'jarse_beyaz','jarse_petrol',1.0,(0,90,0))
for p in ((-13.6,11.3,-3.4),(14,11.2,6),(-2,11.2,1.4)): mandal((p[0],p[1]+.2,p[2]),'mandal2',g=False)
# --------------------------------------------------------------- kalorifer: sıcak hava bacası (yatak ile duvar arası)
with at((13.5,0,-18.4)):
    for i in range(12):
        x=-6.6+i*1.2; rbox((x,7.2,0),(1.02,11.4,1.7),'radyator',b=.42,seg=4)
    for y in (2.2,12.2): tube([(-7.2,y,0),(7.2,y,0)],.42,'radyator',n=12)
    tube(smoothpath([(7.2,2.2,0),(8.6,2.2,0),(8.8,1.6,0),(8.8,0,0)],5),.36,'radyator'); lathe([(.5,0),(.7,.2),(.75,1.4),(.6,1.6)],'plastik_gri',c=(8.0,2.2,0),r=(0,0,90),n=16); cbox((0,7.2,0),(7.2,5.75,.9),'metal'); ccyl((8.5,1.2,0),.65,1.3,'metal'); ses('kalorifer',(0,8,0))
    rbox((0,13.4,.0),(15.6,.4,2.4),'mermer',b=.1,col='tile')
zone('wind',(14.2,14.5,-15.6),(6.9,8.5,1.8),id='sicak',force=[0,29.5,0]); zone('wind',(18.6,20.2,-15.2),(5.6,3.4,2.6),id='sicakust',force=[13,8,4],acik='hapsu'); zone('wind',(14.2,2.9,-15.6),(6.9,2.9,1.8),id='sicakalt',force=[0,29.5,0],acik='hapsu'); zone('dry',(13.5,7.5,-15.8),(6.2,7.5,1.6),id='sicakkuru',rate=1.0)
grab((9.4,14.9,-17.6),'hook',(0,0,1)); grab((22.35,16.5,-15.5),'ledge',(-1,0,0)); grab((22.35,16.5,-17.1),'ledge',(-1,0,0)); tube(smoothpath([(9.4,13.6,-17.6),(9.4,14.6,-17.6),(9.4,14.95,-17.3),(9.4,14.6,-17.0)],5),.1,'altin')
# iğnelik: aşağı düşen tenekeye buradan zıplar
with at((18.6,0,-1.6)):
    lathe([(0,0),(1.5,0),(1.75,.2),(1.7,.5),(1.62,.6)],'ceviz',n=36); ball((0,1.45,0),(1.75,1.25,1.75),'orgu1',n=30,nz=.04); [tube([(1.76*math.sin(t)*math.cos(a),1.45+1.27*math.cos(t),1.76*math.sin(t)*math.sin(a)) for t in np.linspace(.12,2.0,12)],.045,'orgu4',n=6) for a in np.linspace(0,2*pi,9)[:-1]]
    for a,t,mm in ((.4,1.0,'misket1'),(1.9,1.15,'kalem_sari'),(3.3,1.05,'boya_mavi'),(4.6,1.2,'boya_yesil'),(5.5,.95,'karton_kir')):
        d=V((math.sin(t)*math.cos(a),math.cos(t),math.sin(t)*math.sin(a))); b=V((0,1.45,0))+d*1.4; tube([b,b+d*1.0],.03,'celik',n=5); ball(b+d*1.05,.16,mm,n=12)
    ccyl((0,1.3,0),1.6,1.28,'cloth'); zone('bounce',(0,3.0,0),(1.3,.4,1.3),id='igneyay')
kitap((19.6,0,-4.9),12,2.6,1.3,2.6,'kitap1')
# kovalama yolu: geçitteki engeller
kalem((-11.6,.42,-18.6),(-10.4,.42,-11.4)); kitap((-6.0,0,-11.9),7,2.2,1.1,4.6,'kitap3'); kitap((-1.3,0,-15.6),-12,2.4,1.2,5.6,'kitap2')
with at((2.6,.62,-11.4),(90,24,0)): makarak((0,-1.6,0),.62,3.2,'orgu2')
kalem((5.0,.4,-17.2),(5.7,.4,-11.8),.4); cyl((-8.2,.12,-16.6),1.1,.2,'altin',b=.05,n=48,col='metal')
# komodin üstü: hedef
with at((29.5,16.85,-12.5)):
    kitap((-3.6,0,1.6),20,4.4,.9,6,'kitap2','kt_ans',None); lathe([(0,0),(1.0,0),(1.05,.1),(1.1,2.6),(1.0,2.6),(.95,.2),(0,.2)],'camtas',c=(3.6,0,3.0),n=36); ccyl((3.6,1.3,3.0),1.08,1.3,'tile'); 
    ok_kagit((-.2,.02,3.6),(-90,0,0),0,1.6)
# --------------------------------------------------------------- oyun verisi
kisim('Toz Ormanı',(-17,5,3),(5,6,11)); kisim('Karanlık Geçit',(-4,4,6),(8,5,7)); kisim('Kayıp Eşyalar Şehri',(-1,8,-2),(8,5,5)); kisim('Toz Duvarı',(12,6,-3),(5,6,5)); kisim('Yayların Altı',(-3,9,-11.5),(16,4,3)); kisim('Bavul',(-19.3,10,-13),(3,4,6)); kisim('Süpürgenin İni',(14,6,-14),(8,8,5)); kisim('Komodin',(29.5,20,-12.5),(8,4,7))

def cp(c,h,a,b,yaw,**k): cpoint(c,h,a,b,yaw); K.cp[-1].update(k)   # gerek: bu olay olmadan kayıt yeri açılmaz (ana/kaynak/toz.js)
cp((-15.0,2.4,2.4),(2.6,2.4,4.6),(-14.4,.05,2.7),(-15.7,.05,3.0),pi/2)
cp((-6.2,2.3,4.6),(3.4,2.3,2.8),(-8.2,.05,3.3),(-8.2,.05,4.7),pi/2,gerek='far')
cp((-6.6,6.4,-3.4),(4.8,1.6,3.2),(-6.2,5.15,-3.8),(-6.2,5.15,-2.6),pi/2,gerek='far')
cp((2.4,7,-.2),(3,1.6,4),(2.2,5.65,.8),(3.2,5.65,1.6),pi/2,gerek='far')
cp((12.2,7.6,-3.6),(3.8,1.6,3.8),(11.8,6.4,-3.4),(12.8,6.4,-3.0),-2.9,gerek='duvar')
cp((HX,HY+1.1,HZ),(2.2,1.4,1.7),(HX+.7,HY+.05,HZ),(HX-.5,HY+.05,HZ),-pi/2,gerek='duvar')
cp((-19.2,9.6,-13.0),(2.3,1.6,3.8),(-18.8,8.35,-12.2),(-18.8,8.35,-13.8),pi/2,gerek='duvar')
zone('wind',(6,6,32.6),(17,7,17.4),id='cereyan',force=[0,0,-62])   # yatağın dışından dolanılmaz
K.extra['pickups']=[('terliğin içi',(-31.7,2.1,12.9)),('küplerin arkası',(-20.3,.7,-6.2)),('en karanlık köşe',(9,.7,11.5)),('kalorifer dibi',(17,.7,-16.4)),('bavulun arkası',(-24.2,.7,-16.4))]
K.extra['oyun']=dict(yatak=dict(gerekGoal='hapsu',fener=dict(p=[FP[0],2.42,FP[2]],lens=2.1,yaw=[-.62,.62]),
 far=dict(p=[-6.35,1.35,5.1],yon=[-.985,-.13,-.02]),
 perde=[dict(id='perde',x=-12.4,z=[-7.3,14.3],y=[2.6,11.62]),dict(id='duvar',x=7.2,z=[-7.3,14.3],y=[0,11.62])],
 yuva=[dict(id='orman',c=[-17.5,3.6],h=[4.2,8.0],n=4,az=1),dict(id='gecit',c=[-6.6,5.6],h=[5.2,6.8],n=11,geri=[-14.4,3.0]),dict(id='kuzey',c=[-3.5,-13.4],h=[15.5,4.2],n=12,geri=[9.6,-9.9])],
 top=dict(yol=[[-19.2,10.3,-12.8],[-15.6,9.6,-13.2],[-13.2,2.2,-13.6],[-9.5,2.2,-15.4],[-6.0,2.2,-15.6],[-3.2,2.3,-12.6],[-.4,2.4,-11.8],[2.0,2.4,-14.8],[5.0,2.4,-15.2],[8.5,2.4,-13.4],[13.6,2.0,-12.9]],basla=-15.6,son=[14.2,9.5,-15.7]),
 robot=dict(ev=[14.6,-12.9],uc=[8.8,-12.9])))
rota=[('dogus',(-37,.45,8),''),('kitap',(-29.2,1.55,3),'zipla',(-34,.45,4.2)),('kup1',(-18.6,2.6,2.2),'sapan',(-22.2,0,1.6)),('kup2',(-15.3,3.9,-1),'zipla',(-18.2,2.6,1.6)),('kutu',(-6.6,5.12,-1.6),'sapan',(-7.6,0,3.4)),('kitaplar',(2.4,5.62,1.4),'zipla',(-2.0,5.12,-2.2)),('kurabiye',(11.4,6.37,-2.6),'sapan',(4.6,5.62,1.0)),('hamak',(HX,HY,HZ),'ip',(5.6,8.0,-10.9),dict(g=(-.6,8.9,-10.6))) if 0 else ('komodin',(27,16.85,-12),'hava',(14.2,8.3,-12.6)) if 0 else ('igne',(18.6,2.6,-1.6),'zipla',(19.6,1.3,-4.9))]
bitir(K,rota=rota,intro=dict(p=[-44,16,30],look=[-4,6,0]),spawns=[dict(p=[-37,.4,7.2],yaw=pi/2),dict(p=[-37,.4,8.8],yaw=pi/2)],goal=dict(c=[29.5,18.4,-12.5],h=[6.4,1.6,5.8]),killY=-8,bounds=dict(min=[KX0,-2,KZ0],max=[KX1,KY,KZ1]),
 sun=dict(yon=[.10,.30,.95],renk='#ffb884',guc=7.0,hedef=[0,6,4],uzak=80,yari=46),ortam=(0,6,2),dunya=('#ffe2c8',.9),
 lambalar=[dict(tip='POINT',p=(32.7,27.5,-15.1),yon=None,renk='#ffc37a',guc=5200,shadow_soft_size=1.2),dict(tip='AREA',p=(17.5,30,49),yon=(0,-.12,1),renk='#ffd0a4',guc=60000,size=26),dict(tip='AREA',p=(0,11.2,-2),yon=(0,1,0),renk='#ffd9b4',guc=3600,shape='RECTANGLE',size=38,size_y=22),dict(tip='AREA',p=(-2,3,-19),yon=(0,.1,1),renk='#9db4ff',guc=1700,shape='RECTANGLE',size=40,size_y=6),dict(tip='POINT',p=(17.4,3.6,-12.9),yon=None,renk='#7dffb0',guc=420,shadow_soft_size=.3)],
 isiklar=[dict(p=[13.5,9.0,-15],renk='#ff9a5a',guc=30,uzak=15),dict(p=[31.5,24,-11],renk='#ffc37a',guc=160,uzak=30),dict(p=[2,8.5,3],renk='#ffd2a8',guc=110,uzak=34),dict(p=[-14,9,7],renk='#ffd2a8',guc=60,uzak=26)],
 env=dict(background='#ffc08a',fog=['#d9a57c',50,260],exposure=1.12,yogunluk=1.15,dolayli=1.15),spekular=2.0)
