import sys; sys.path.insert(0,'/root/w/src')
import kit; from kit import *
K=yeni('camasir-ipi')
import esya; from esya import *
from ortak import malzeme_seti, bitir
malzeme_seti()
SEV=28.0
# --------------------------------------------------------------- duvar
def duvar(x,ry,w,y0,y1,holes,m,derin=1.4,zc=0):
    """delikli cephe. holes: (merkez lx, alt y, en, boy)"""
    with at((x,0,zc),(0,ry,0)):
        xs=sorted({-w/2,w/2,*[h[0]-h[2]/2 for h in holes],*[h[0]+h[2]/2 for h in holes]}); ys=sorted({y0,y1,*[h[1] for h in holes],*[h[1]+h[3] for h in holes]})
        vs=[];fs=[]
        def q(*p): i=len(vs); vs.extend(p); fs.append(tuple(range(i,i+4)))
        ic=lambda x,y:any(h[0]-h[2]/2<x<h[0]+h[2]/2 and h[1]<y<h[1]+h[3] for h in holes)
        for a,b in zip(ys,ys[1:]):
            run=None
            for c,d in zip(xs,xs[1:]):
                if ic((c+d)/2,(a+b)/2):
                    if run: q((run[0],a,0),(run[1],a,0),(run[1],b,0),(run[0],b,0)); run=None
                else: run=(run[0],d) if run else (c,d)
            if run: q((run[0],a,0),(run[1],a,0),(run[1],b,0),(run[0],b,0))
        def yan4(cx,y,ww,hh,z0,z):   # pencere boşluğunun yanları, yüzleri içeri bakar
            a,b,c,d=cx-ww/2,cx+ww/2,y,y+hh
            q((a,c,z),(a,d,z),(a,d,z0),(a,c,z0)); q((b,d,z),(b,c,z),(b,c,z0),(b,d,z0)); (hh==15 and ww==13 and y==33) or q((b,c,z),(a,c,z),(a,c,z0),(b,c,z0)); q((a,d,z),(b,d,z),(b,d,z0),(a,d,z0))
        acik=lambda h:h[1]==33 and h[2]==13   # yatak odası penceresi: arkası gerçek oda
        for h in holes: yan4(*h,0,-1.95 if acik(h) else -derin)
        me=bpy.data.meshes.new('d'); me.from_pydata(vs,[],fs); emit(me,m,smooth=False)
        vs=[];fs=[]   # her pencerenin arkası kapalı, karanlık bir göz: içinden şehir görünmez
        for h in holes:
            if acik(h): continue
            yan4(*h,-derin,-3.0); cx,y,ww,hh=h; q((cx-ww/2,y,-3.0),(cx+ww/2,y,-3.0),(cx+ww/2,y+hh,-3.0),(cx-ww/2,y+hh,-3.0))
        me=bpy.data.meshes.new('d'); me.from_pydata(vs,[],fs); emit(me,'ic_goz',smooth=False)
def klima(p,ry,s=1,m='boya_krem',borulu=True):
    with at(p,(0,ry,0),s):
        rbox((0,0,0),(6.4,4.4,3.2),m,b=.25,seg=3)
        with at((-1,0,1.62),(90,0,0)):
            lathe([(1.75,0),(1.9,.02),(1.9,.16),(1.7,.16),(1.6,-.1)],'plastik_gri',n=30); cyl((0,-.25,0),1.6,.1,'siyah',b=0)
            for i in range(3): tube([(1.8*math.cos(a),.1,1.8*math.sin(a)) if 0 else ((.5+.45*i)*math.cos(a),.1,(.5+.45*i)*math.sin(a)) for a in np.linspace(0,2*pi,18)[:-1]],.04,'plastik_gri',n=3,closed=True)
            for i in range(8): a=i*pi/4; tube([(.2*math.cos(a),.12,.2*math.sin(a)),(1.78*math.cos(a),.12,1.78*math.sin(a))],.04,'plastik_gri',n=3)
        for i in range(9): rbox((2.2,-1.5+i*.38,1.62),(1.3,.14,.12),'plastik_gri',b=.03,seg=1)
        for x in (-2.3,2.3): rbox((x,-2.4,-.2),(.3,.4,3.6),'celik_mat',b=.05); rbox((x,-3.2,-1.7),(.3,1.8,.25),'celik_mat',b=.05)
        if borulu: tube(smoothpath([(3.1,-1,-1),(3.9,-1.2,-1),(4.1,-3,-1.2),(4,-7,-1.5),(4.1,-12,-1.5)],5),.2,'boru_bej',n=8)
def canak(p,ry,s=1,egim=-30,col=0):
    with at(p,(0,ry,0),s):
        tube(smoothpath([(0,-1.6,-1.6),(0,-1.5,-.4),(0,0,-.2)],5),.16,'celik_mat'); rbox((0,-1.6,-1.75),(1,1.2,.2),'celik_mat',b=.05)
        with at((0,.2,0),(90+egim,0,0)): 
            lathe([(0,0),(1,.12),(1.9,.45),(2.6,.95),(2.68,1.0),(2.6,1.04),(1.9,.55),(1,.22),(0,.1)],'canak',n=36)
            tube([(0,.1,2.2),(0,2.6,.2)],.07,'celik_mat'); cyl((0,2.7,0),.3,.7,'plastik_gri'); col and (ccyl((0,.55,0),2.65,.5,'metal'),ccyl((0,2.7,0),.32,.36,'metal'))
# --------------------------------------------------------------- bizim apartman (x=-16, +x'e bakar)
def yan(z): return -z
H1=[(yan(4.5),12,7,11),(yan(-4.6),0.4,8.4,21.6),(yan(-36),33,13,15)]
pen1=[]
for kat in range(-3,3):
    for z in (-54,-36,-20,4.5,24,42,56):
        y=kat*SEV+5
        if (kat==1 and z==-36) or (kat==0 and z in (4.5,)) : continue
        if kat in(0,) and z==-20: continue
        pen1.append((yan(z),y,10,14)); 
duvar(-16,90,124,-3*SEV,2.0*SEV,H1+[p for p in pen1 if p[1]+p[3]<2.0*SEV],'siva1') if not setattr(K,'lmk',.55) else 0
K.lmk=.3
i=0
for (lx,y,w,h) in pen1:
    if y+h>=2.0*SEV: continue
    i+=1
    with at((-16,y,-lx),(0,90,0)):
        with at((0,0,-.7)): pencere(w,h,perde=['tul','perde1','perde2',None][i%4],seed=i,ic='ic_oda',panjur=None)
        if i%5==2: klima((0,-4.2,2.0),0,.8)
        if i%7==3:
            rbox((0,.5,1.4),(6,1.1,1.5),'pismis',b=.12); 
            for k in range(3): sardunya((-2+2*k,1,1.4),['cicek1','cicek2','cicek3'][k],1.6,i*7+k,6)
K.lmk=1
# çamaşır odası penceresi + balkon kapısı + yatak odası penceresi
with at((-16,12,4.5),(0,90,0)):
    with at((0,0,-.7)): 
        t=.45
        for x in (-3.28,3.28): rbox((x,5.5,-.1),(t,11,.7),'boya_beyaz',b=.07)
        for y in (.22,10.78): rbox((0,y,-.1),(7,t,.7),'boya_beyaz',b=.07)
        decal((0,5.5,-1.6),6.8,10.8,'ic_oda')
        with at((-3.1,5.5,.3),(0,-105,0)): 
            for x in (.2,2.9): rbox((x,0,0),(.4,10,.35),'boya_beyaz',b=.06)
            for y in (-4.8,0,4.8): rbox((1.55,y,0),(3,.4,.35),'boya_beyaz',b=.06)
            decal((1.55,0,0),2.8,9.6,'cam')
    rbox((0,-.18,.45),(8.2,.36,1.6),'mermer',b=.08)
with at((-16,.4,-4.6),(0,90,0)):
    with at((0,0,-.6)):
        for x in (-3.95,3.95): rbox((x,10.8,0),(.5,21.6,.8),'boya_beyaz',b=.08)
        rbox((0,21.35,0),(8.4,.5,.8),'boya_beyaz',b=.08)
        for x in (-3.2,3.2): rbox((x,10.6,-.05),(1.0,20.9,.5),'boya_beyaz',b=.1)
        for y,h in ((1.6,3.2),(20.4,1.2),(8,.8)): rbox((0,y,-.05),(6,h,.5),'boya_beyaz',b=.1)
        rbox((0,1.6,.15),(4.4,1.8,.2),'boya_beyaz',b=.12)
        decal((0,12,-.05),5.6,17,'cam'); decal((0,12,-.8),5.8,18,'ic_oda'); panel(lambda t:-2.7,lambda t:2.7,20,3.4,'tul',nu=22,nv=6,z=-.5,amp=.16,hem=0)
        cyl((2.9,10.2,.4),.3,.2,'pirinc',r=(90,0,0)); tube([(2.9,10.2,.5),(2.9,10.2,.85),(1.9,10.2,.85)],.13,'pirinc')
cbox((-17,0,0),(1,90,62),'tile') if 0 else None
# duvar çarpışmaları (yatak odası penceresi açık)
cbox((-17.5,-5,0),(1.5,38,62),'tile'); cbox((-17.5,40,14),(1.5,8,43.4),'tile'); cbox((-17.5,40,-52.5),(1.5,8,9.9),'tile')
# --- Balkon
rbox((-8,-.8,0),(17,1.6,19.4),'beton',b=.12)
rbox((-8,-.02,0),(16.2,.12,18.4),'terrazo',b=.02); cbox((-8,-.75,0),(8.4,.75,9.6),'tile')
rbox((-15.8,.7,0),(.25,1.2,18.4),'terrazo',b=.05,col='tile')
def korkuluk(a,b,h=8.7):
    a,b=V(a),V(b); L=(b-a).length; n=int(L/1.05); d=(b-a)/L; ry=math.degrees(math.atan2(-d.z,d.x)); c=(a+b)/2
    with at(c,(0,ry,0)):
        rbox((0,h,0),(L+.5,.45,1.0),'boya_yesil',b=.14,seg=3); rbox((0,.55,0),(L,.25,.35),'boya_yesil',b=.05); rbox((0,h-1.7,0),(L,.22,.3),'boya_yesil',b=.05)
        for i in range(n+1): 
          with kaba():
            x=-L/2+L*i/n; tube([(x,.5,0),(x,h-.1,0)],.13 if i%6 else .24,'boya_yesil',n=6,cap=False)
        for i in range(n):
            x=-L/2+L*(i+.5)/n
            with kaba(): tube([(x+.42*math.cos(t),h-.95+.42*math.sin(t),0) for t in np.linspace(0,2*pi,19)[:-1]],.07,'boya_yesil',n=5,closed=True)
        cbox((0,h/2+.1,0),(L/2+.2,h/2+.12,.42),'metal')
korkuluk((0,0,9),(0,0,-9)); korkuluk((-15.6,0,9),(0,0,9)); korkuluk((-15.6,0,-9),(0,0,-9))
RY=8.93
# --- eşyalar: tırmanış z- köşesine
with at((-8.2,0,4.4)):   # mavi leğen
    lathe([(0,.12),(2.2,.12),(2.55,.3),(3.0,1.35),(3.22,1.42),(3.25,1.54),(3.1,1.58),(2.92,1.5),(2.45,.4),(2.1,.25),(0,.25)],'plastik_mavi',n=44)
    cyl((0,1.08,0),2.82,.02,'su',b=0,n=40); 
    for a in (0,180):
        with at((0,1.5,0),(0,a,0)): tube(smoothpath([(3.1,0,-.8),(3.7,.05,-.55),(3.7,.05,.55),(3.1,0,.8)],4),.12,'plastik_mavi')
    zone('wet',(0,.8,0),(2.3,.6,2.3),id='legen',rate=1.6)
    ccyl((0,.31,0),2.4,.31,'plastic'); kabuk(lambda u,v:((2.42+.72*v)*math.cos(u*2*pi),.3+1.26*v,(2.42+.72*v)*math.sin(u*2*pi)),18,1,.26,'plastic',-1); [cbox((s*3.45,1.5,0),(.36,.14,.8),'plastic') for s in (-1,1)]
    r_=random.Random(2)
    for i in range(34): a=r_.random()*6.28; d=r_.uniform(1.2,2.45); ball((d*math.cos(a),1.1,d*math.sin(a)),r_.uniform(.12,.38),'kopuk',n=8,sq=(1,.6,1))
ses('legen',(-8.2,1,4.4))
with at((-12.4,.62,-1.6),(0,20,0)):   # devrik deterjan kutusu
    rbox((0,0,0),(5,1.2,3.5),'karton_mavi',b=.06,col='cardboard')
    ydecal((0,.612,0),3.4,4.9,'kopuruk',90)
    with at((0,0,1.762)): decal((0,0,0),4.8,1.1,'karton_mavi')
for i in range(26): a=R.random()*6.28; d=R.random()**.5*1.4; ball((-9.0+d*math.cos(a),.1,-2.6+d*.8*math.sin(a)),R.uniform(.05,.13),'kopuk',n=6)
with at((-12.4,0,-6.2)):   # tahta kasa
    for y in (.45,1.3,2.15):
        for z in (-1.75,1.75): rbox((0,y,z),(4.4,.62,.16),'kasa',b=.04)
        for x in (-2.2,2.2): rbox((x,y,0),(.16,.62,3.4),'kasa',b=.04)
    for x in (-2,2):
        for z in (-1.55,1.55): rbox((x,1.25,z),(.35,2.5,.35),'kasa',b=.04)
    for i in range(6): rbox((0,2.52,-1.5+i*.6),(4.4,.12,.5),'kasa',b=.03)
    cbox((0,1.29,0),(2.25,1.29,1.85),'wood')
    with at((0,1.3,1.84)): decal((0,0,0),3.4,.55,'yazi_kasa')
teneke((-8.3,0,-7.1),2.5,3.7,'teneke_sari','et_yag',None); 
teneke((-5.0,0,-7.0),2.7,4.8,'teneke_mavi','et_peynir',None)
teneke((-14.2,0,7.3),2.6,3.6,'teneke_kirmizi','et_salca','cicek1',3); teneke((-1.9,0,7.2),2.6,3.6,'teneke_sari','et_yag','cicek2',5); teneke((-1.8,0,2.4),2.2,3.2,'teneke_mavi','et_peynir','cicek3',8)
with at((-1.75,0,-5.2)):   # tabure
    rbox((0,5.7,0),(3.3,.4,4.2),'ahsap',b=.12); 
    for x in (-1.3,1.3):
        for z in (-1.7,1.7): rbox((x,2.8,z),(.4,5.6,.4),'ahsap',b=.07,r=(z*2,0,-x*2.4))
    rbox((0,2,0),(2.6,.3,.3),'ahsap',b=.05,col='wood')
    cbox((0,5.7,0),(1.65,.2,2.1),'wood'); [cbox((x,2.75,z),(.2,2.7,.2),'wood') for x in (-1.3,1.3) for z in (-1.7,1.7)]
with at((-1.75,5.95,-5.2)): ok_kagit((0,.0,0),(-90,0,0),0,1.4)
grab((-.1,7.6,-5.2),'handle',(-1,0,0)); mandal((-.55,7.4,-5.2),'mandal1',(0,90,0),1.2,g=False)   # ilk sapan
with at((-6.2,0,8.0),(4,0,-6)): 
    tube([(0,1.6,0),(0,16,0)],.17,'ahsap'); prism([(-1.4,0),(1.4,0),(.8,1.8),(-.8,1.8)],.7,'saman',(0,.1,0)); cbox((0,.9,0),(1.15,.95,.35),'cloth'); ccyl((0,8,0),.18,8,'wood',type='capsule')
with at((-12.7,0,3.3)):   # hasır çamaşır sepeti
    for i in range(12): 
      with kaba():
        rr=2.0+.06*i; tube([((rr+.1*math.sin(a*14+i*pi))*math.cos(a),.25+i*.32,(rr+.1*math.sin(a*14+i*pi))*math.sin(a)) for a in np.linspace(0,2*pi,57)[:-1]],.17,'hasir',n=9,closed=True)
    ccyl((0,1.97,0),2.84,1.97,'wood'); yigin([(2.2,3.8),(1.95,4.2),(1.5,4.55),(1.0,4.72)],'cloth',adim=.2); yigin([(1.25,4.4),(1.0,4.7),(.6,4.85)],'cloth',(.6,0,.5),adim=.15); ball((0,3.7,0),(2.3,1.0,2.3),'havlu_mercan',n=34,nz=.12,freq=2,seed=4); ball((.6,4.3,.5),(1.3,.55,1.4),'havlu_beyaz',n=28,nz=.15,freq=2,seed=9); corap((-1.8,4.4,1.2),'jarse_sari','jarse_petrol',.8,(0,60,20))
kisim('Bizim Balkon',(-8,6,0),(9,9,10))
# --------------------------------------------------------------- ipler
def yL1(x): return 9.75-1.1*4*((x)/60)*(1-x/60)+.9*(x/60)
def yL2(x): return 29.4-1.3*4*((x+16)/70)*(1-(x+16)/70)+3.6*((54-x)/70)
def ip(z0,g,x0,x1,yf,taban,bos=None):
    for s in (-1,1):
        z=z0+s*g; n=60; tube([(x0+(x1-x0)*i/n,yf(x0+(x1-x0)*i/n),z) for i in range(n+1)],.085,'ip',n=6)
        k=int((x1-x0)/7)
        for i in range(k):
            a=x0+(x1-x0)*i/k; b=x0+(x1-x0)*(i+1)/k
            if bos and b>bos[0] and a<bos[1]: continue
            p=((a+b)/2,yf((a+b)/2),z); grab(p,'rope',(0,1,0),.7,(a,yf(a),z),(b,yf(b),z))
def makara(p,ry=0):
    with at(p,(0,ry,0)):
        for s in (-1,1): cyl((0,0,s*.16),.62,.08,'celik',r=(90,0,0))
        lathe([(.12,-.12),(.55,-.12),(.42,0),(.55,.12),(.12,.12)],'plastik_kirmizi',r=(90,0,0),n=24); cyl((0,0,0),.12,.6,'celik',r=(90,0,0)); rbox((.0,.55,0),(.24,1.0,.5),'celik',b=.05); ccyl((0,0,0),.6,.22,'metal',r=(90,0,0)); cbox((0,.6,0),(.13,.45,.25),'metal')
G=1.6
ip(0,G,.4,58.6,yL1,0,(28.4,41.4)); 
for z in (-G,G): makara((.3,yL1(0)+.15,z)); makara((58.7,yL1(59)+.15,z)); rbox((-.0,9.35,z),(.3,1.3,.3),'celik_mat',b=.05); rbox((58.35,yL1(59)-.1,z),(1.1,.9,.5),'celik_mat',b=.06,col='metal')
mandal((1.1,yL1(1)+.1,0+G),'mandal1'); mandal((1.1,yL1(1)+.1,-G),'mandal2')
ortu(2.9,8.2,0,0,G,'havlu_cizgi',3.4,2.6,seed=1,dy=yL1)
ortu(10.8,15.4,0,0,G,'kot',4.6,3.4,seed=2,dy=yL1,shape=lambda t,s:(.15*t,.15*t),hemm='kot_dikis')
for x,mm in ((2.9,'mandal1'),(8.2,'mandal2'),(10.8,'mandal3'),(15.4,'mandal1')):
    for z in (-G,G): mandal((x+(.3 if x in(2.9,10.8) else -.3),yL1(x)+.1,z),mm,(0,0,R.uniform(-8,8)),kati=True)
# boşlukta asılı çoraplar + ortadaki mandallar (sapan 1)
for x,z,a,b in ((16.8,G,'jarse_petrol','jarse_sari'),(19.3,-G,'jarse_mercan','jarse_beyaz'),(21.0,G,'jarse_beyaz','jarse_petrol')): 
    corap((x,yL1(x)-.1,z),a,b,1.25,(0,25,0)); mandal((x,yL1(x)+.1,z),'mandal2')
ortu(22.6,28.6,0,0,G,'basma',6.2,5.0,seed=3,dy=yL1,nu=30); 
for x in (22.9,25.6,28.3): [mandal((x,yL1(x)+.1,z),'mandal3',(0,0,R.uniform(-8,8)),kati=True) for z in (-G,G)]
# makara kolu: biri asılır, sepet ortağını karşıya taşır
MX0,MX1=30.75,39.0
with dugum('makarakol',(27.7,yL1(27.7),0)):
    tube(smoothpath([(0,-.02,-G),(0,1.5,-1.1),(0,2.15,0),(0,1.5,1.1),(0,-.02,G)],7),.09,'celik_mat'); tube([(0,2.15,0),(0,1.55,0)],.05,'ip',n=5)
    tube([(0,1.5,-.45),(0,1.5,.45)],.13,'boya_kirmizi'); makara((0,2.35,0)); g_=grab((0,1.5,0),'handle',(-1,0,0)); g_.update(kol='makara',kal=True,sure=2.8,kapanma=3.2)
zone('agirlik',(0,-60,0),(.1,.1,.1),id='_') if 0 else None
# mandal sepeti
with dugum('msepet',(MX0,yL1(MX0)-.55,0)):
    rbox((0,-.9,0),(3.0,.2,2.9),'plastik_kirmizi',b=.08)
    for z in (-1.5,1.5):
        for i in range(6): rbox((-1.4+i*.56,-.1,z),(.24,1.6,.16),'plastik_kirmizi',b=.04)
        rbox((0,.72,z),(3.3,.22,.3),'plastik_kirmizi',b=.07,col='plastic')
    for x in (-1.5,1.5):
        for i in range(6): rbox((x,-.1,-1.4+i*.56),(.16,1.6,.24),'plastik_kirmizi',b=.04)
        rbox((x,.72,0),(.3,.22,3.3),'plastik_kirmizi',b=.07,col='plastic')
    r_=random.Random(8)
    for i in range(60): mandal((r_.uniform(-1.1,1.1),r_.uniform(.0,.62),r_.uniform(-1.1,1.1)),r_.choice(['mandal1','mandal2','mandal3']),(r_.uniform(60,120),r_.uniform(0,360),r_.uniform(-20,20)),.95,g=False)
    cbox((0,-.18,0),(1.6,.8,1.6),'plastic')
    for x in (-1.4,1.4):
        for z in (-1.5,1.5): tube([(x,.7,z),(x,1.3,z*1.06)],.06,'celik')
# boşluk 2 + rüzgâr
gomlek(37.6,yL1(37.6)-.1,-G,4.0,5.4,'forma',seed=2,hemm='jarse_beyaz') if 0 else None
ortu(41.2,47.8,0,0,G,'pike',4.8,4.0,seed=6,dy=yL1); ortu(50.6,56.0,0,0,G,'pitikare',3.6,3.2,seed=7,dy=yL1)
for x in (41.5,47.5,50.9,55.7): [mandal((x,yL1(x)+.1,z),['mandal2','mandal3'][int(x)%2],(0,0,R.uniform(-8,8)),kati=True) for z in (-G,G)]
zone('wind',(39,yL1(39)+2.5,0),(3.8,3,4.5),id='esinti',force=[0,0,3]); ses('bez',(25,8,0)); ses('bez',(45,8,0)); ses('makara',(58,11,0))
zone('dry',(25.6,yL1(25)+1.6,0),(3,1.6,1.8),id='gunes1',rate=.35)
# yan ipler: dekor çamaşırlar
def dekorip(z,y,x0,x1,items,sark=1.5):
  with kaba():
    f=lambda x:y-sark*4*((x-x0)/(x1-x0))*(1-(x-x0)/(x1-x0)); n=40; tube([(x0+(x1-x0)*i/n,f(x0+(x1-x0)*i/n),z) for i in range(n+1)],.08,'ip',n=5)
    x=x0+3
    for i,(t,m,w,h) in enumerate(items):
        x+=w/2; Y=f(x)
        with at((0,0,z)):
            if t=='s': panel(lambda t:x-w/2,lambda t:x+w/2,Y,Y-h,m,seed=i+z,amp=.3,nu=int(w*2.4),nv=12)
            if t=='g': gomlek(x,Y,0,w,h,m,seed=i+z,hemm='jarse_beyaz' if m!='forma' else 'jarse_sari',kolm='forma_kol' if m=='forma' else None)
            if t=='p': pantolon(x,Y,0,w,h,m,seed=i+z,hemm='kot_dikis' if m=='kot' else None)
            if t=='c': corap((x,Y,0),m,'jarse_beyaz',1.3,(0,20*i,0))
            for s in ((-.4,.4) if t!='c' else (0,)): mandal((x+s*w,Y+.1,0),['mandal1','mandal2','mandal3'][i%3],g=False)
        x+=w/2+1.4
dekorip(12.5,15,-15.5,62,[('s','basma2',9,8),('g','forma',4.4,5.6),('c','jarse_mercan',1,1),('c','jarse_petrol',1,1),('p','kot',3.6,8),('s','pike_beyaz',8,7),('g','jarse_petrol',4.2,5.2),('s','havlu_mercan',5,6)],2.2)
dekorip(-16,3,-15.5,62,[('s','pitikare',7,6),('p','leopar',3.4,6.4),('g','jarse_beyaz',4.2,5.2),('s','basma3',10,9),('c','jarse_sari',1,1),('c','jarse_mercan',1,1),('g','jarse_mercan',4.2,5),('s','havlu_sari',5,6)],2.4)
dekorip(26,-14,-15.5,62,[('s','pike_beyaz',10,9),('s','basma',9,8),('g','jarse_sari',4,5),('p','jarse_petrol',3.6,7),('s','havlu_cizgi',6,7),('s','pike',9,8)],2.4)
dekorip(-26,44,-15.5,62,[('s','havlu_cizgi',6,6),('g','jarse_mercan',4,5),('s','basma',10,8),('p','puantiye',4,6),('s','pitikare',8,6)],2.0)
kisim('İplerin Üstü',(28,11,0),(27,8,8))
# --------------------------------------------------------------- karşı apartman (x=62, -x'e bakar): lx=z
pen2=[]
for kat in range(-3,3):
    for z in (-56,-36,-17,0,20,38,55): pen2.append((z,kat*SEV+(10.36 if kat==0 and z==0 else 5),10,14))
pen2=[p for p in pen2 if not(p[1]>28 and p[0]==-36 and p[1]<40)]; pen2=[(z,y,w,h) for z,y,w,h in pen2 if y+h<2.45*SEV and not (0<y<28 and z in(-17,-36))]
H2=pen2+[(-36,26.4,8,19)]
K.lmk=.55
duvar(62,-90,124,-3*SEV,2.45*SEV,H2,'siva2')
for i,(z,y,w,h) in enumerate(pen2):
    K.lmk=.8 if z==0 and 10<y<11 else .3
    with at((62,y,z),(0,-90,0)):
        ana=z==0 and abs(y-10.36)<.1
        with at((0,0,-.7)): pencere(w,h,perde=['perde2','tul','perde1','tul'][i%4],seed=i+40,ic='ic_oda',pervaz=not ana)
        if not ana and i%4==1: klima((0,-4.2,2.0),0,.8)
        if not ana and i%6==2: canak((5.8,-2,2.2),30,1)
        if not ana and i%5==0:
            rbox((0,.5,1.4),(6,1.1,1.5),'pismis',b=.12); [sardunya((-2+2*k,1,1.4),['cicek3','cicek1','cicek2'][k],1.6,i*9+k,6) for k in range(3)]
K.lmk=1
cbox((63.5,-5,0),(1.5,75,62),'tile')
# geniş mermer pervaz + kedi
rbox((59.9,9.95,0),(4.6,.6,12.4),'mermer',b=.14,seg=3,col='tile')
for z in (-4.5,0,4.5): prism([(0,0),(1.6,0),(0,-2.2)],.5,'boya_beyaz',(61.9,9.65,z),(0,180,0),b=.06)
KZ=-4.2
with at((60.75,10.25,KZ)):    # tekir: gövde sabit, kafa ve pati ayrı oynar
    ball((0,1.0,0),(1.3,1.05,1.7),'kedi',n=36); ball((.05,.75,1.05),(1.2,.8,.95),'kedi',n=26); ball((-.2,1.25,-.95),(.95,1.0,.9),'kedi',n=26)
    for q_ in (-.35,.45): ball((-1.0,.2,q_+1.0),(.5,.2,.28),'kedi_beyaz',n=14)
    elips((0,1.0,0),(1.3,1.02,1.7)); elips((.05,.75,1.05),(1.2,.78,.95)); elips((-.2,1.25,-.95),(.95,1.0,.9)); ses('kedi',(0,1,0))
with dugum('kedikafa',(60.35,12.1,KZ-1.1)):   # -x'e bakar; gözler ayrı
    with at((0,0,0),(0,-90,0)):
        ball((0,0,0),(.92,.8,.82),'kedi',n=32); ball((0,-.2,.62),(.42,.3,.34),'kedi_beyaz',n=18); ball((0,-.06,.93),(.1,.07,.06),'burun',n=8)
        for s_ in (-1,1):
            with at((s_*.52,.62,-.05),(0,0,-s_*18)): lathe([(.34,0),(.22,.26),(.03,.6)],'kedi',n=10,sharp=180); lathe([(.2,.05),(.12,.25),(.02,.46)],'burun',c=(0,0,.12),n=8,sharp=180)
            for k in range(3): tube([(s_*.3,-.18-.05*k,.8),(s_*1.15,-.1-.14*k,.85)],.012,'beyaz',n=3)
with dugum('kedigoz',(60.35,12.1,KZ-1.1)):
    with at((0,0,0),(0,-90,0)):
        for s_ in (-1,1): ball((s_*.33,.12,.66),(.17,.19,.14),'limon',n=14); ball((s_*.33,.12,.79),(.06,.15,.05),'siyah',n=10)
with dugum('pati',(59.7,10.75,KZ-.9)):
    tube(smoothpath([(.7,.25,0),(.1,.15,0),(-.55,-.1,0)],5),lambda t:.3-.04*t,'kedi',n=12); ball((-.75,-.12,0),(.36,.28,.34),'kedi_beyaz',n=16)
# yumak: ipinden tutup sallayan kediyi oyalar. Biri gelişte, biri klima yanında
px,pz=60.2,.7
tube([(61.9,14.6,pz),(px,14.6,pz)],.1,'celik_mat'); tube([(px,14.6,pz),(px,12.0,pz)],.05,'ip',n=5); tube([(px-.4,11.95,pz),(px+.4,11.95,pz)],.12,'boya_kirmizi')
g_=grab((px,11.95,pz),'handle',(0,0,-1)); g_.update(kol='yumak',kal=True,sure=.25,kapanma=.6)
with dugum('yumak',(59.7,14.4,-1.1)):
    ball((0,-1.6,0),.62,'jarse_mercan',n=22); [tube([(.64*math.cos(b),-1.6+.64*math.sin(b)*math.cos(e_),.64*math.sin(b)*math.sin(e_)) for b in np.linspace(0,2*pi,25)[:-1]],.05,'jarse_mercan',n=5,closed=True) for e_ in (0,.6,1.2,1.8,2.4)]; tube([(0,.55,0),(0,-1.0,0)],.04,'jarse_mercan',n=4)
with dugum('kuyruk',(59.2,10.7,KZ+2.0)):
    tube(smoothpath([(0,0,0),(-1.0,-.3,.5),(-1.35,-1.6,.7),(-1.1,-2.9,.6),(-.6,-3.3,.5)],6),lambda t:.24-.05*t,'kedi',n=12); ball((-.55,-3.3,.5),.23,'kedi_beyaz',n=10)
with at((60.8,10.25,4.6)): lathe([(0,0),(.9,0),(1.2,1.5),(1.32,1.55),(1.32,1.9),(1.12,1.9),(1.05,1.6),(0,1.55)],'pismis',n=26); sardunya((0,1.5,0),'cicek1',1.9,21,9); yigin([(.95,0),(1.24,1.5),(1.36,1.55),(1.36,1.92)],'tile',adim=.38); ccyl((0,2.1,0),.62,.5,'cloth',type='capsule')
ok_kagit((61.86,13.2,-5.9),(0,-90,0),180,1.6); tube([(61.9,14.95,-1.1),(59.6,14.95,-1.1)],.09,"celik_mat"); tube([(61.9,13.9,-1.1),(60.9,14.95,-1.1)],.06,"celik_mat")
# klima: çıkılır
klima((59.7,10.6,-11.4),-90,1.15,'boya_krem'); cbox((59.7,10.6,-11.4),(1.85,2.55,3.7),'metal'); ses('klima',(59,11,-11))
grab((59.0,11.9,-7.55),'handle',(0,0,1)).update(kol='yumak',kal=True,sure=.25,kapanma=.6); tube([(58.2,11.5,-7.7),(58.2,11.9,-7.4),(59.8,11.9,-7.4),(59.8,11.5,-7.7)],.1,'boya_kirmizi')
grab((60.6,14.6,-13.4),'hook',(0,1,0)); tube(smoothpath([(61.9,14.2,-13.4),(60.9,14.2,-13.4),(60.3,14.5,-13.4),(60.6,15,-13.4)],5),.13,'boya_kirmizi')
zone('dry',(55.2,10.6,-12.3),(2.3,1.8,2),id='fan',rate=1.2); zone('wind',(55.2,10.6,-12.3),(2.3,1.8,2),id='fanhava',force=[-6,3,0])
tube(smoothpath([(62,20,-9.2),(61.3,20.2,-9.2),(60.8,20.0,-9.2),(60.7,19.3,-9.2)],5),.18,'boru_bej'); zone('wet',(60.7,15.8,-9.2),(.7,3.4,.8),id='damla',rate=.8); K.extra['damla']=[60.7,19.2,-9.2,13.15]
# küçük uçurtma: damlayan boru ıslatır, klimanın üstünden tenteye
zone('ucurtma',(57.6,17.2,-15.3),(3.6,5.2,4.7),id='ucurtma1',tavan=20.6,yon=[0,-1],it=1.2); zone('wind',(57.6,17.2,-15.3),(3.6,5.2,4.7),id='ucurtma1r',force=[0,0,0],gevsek=.08)
# tente
with at((61.9,18.6,-21)):
    tl=7.4; dr=7.6; dd=3.0
    def tf(u,v): return (-v*dr,-v*dd-.12*math.sin(v*pi)*1+.05*math.sin(u*31)*v,(u-.5)*tl)
    grid(tf,40,12,'tente',uvk=(2.6,1),hem=0,flip=True)
    def vf(u,v): return (-dr-.05-.12*math.sin(u*40)*v,-dd-v*(1.0+.3*abs(math.sin(u*pi*9))),(u-.5)*tl)
    grid(vf,72,4,'tente',uvk=(2.6,.2),hem=0)
    for z in (-tl/2,tl/2): tube([(0,0,z),(-dr,-dd,z)],.12,'celik_mat'); tube([(0,-3.4,z),(-dr*.75,-dd*.78-.1,z)],.1,'celik_mat')
    tube([(-dr,-dd,-tl/2),(-dr,-dd,tl/2)],.13,'celik_mat'); rbox((-.2,.15,0),(.7,.6,tl+.6),'boya_beyaz',b=.1)
    an=math.degrees(math.atan2(dd,dr)); cbox((-dr/2,-dd/2-.24,0),(math.hypot(dr,dd)/2+.1,.2,tl/2+.13),'cloth',r=(0,0,an),bounce=.2)
    zone('bounce',(-dr/2,-dd/2+.35,0),(math.hypot(dr,dd)/2,.35,tl/2),id='tente',r=None) if 0 else None
rbox((61.3,18.85,-21),(1.7,.3,7.8),'mermer',b=.08,col='tile')   # tente üstü denizlik
rbox((60.4,22.42,-25.6),(3.2,.35,4.2),'mermer',b=.1,col='tile'); [(prism([(0,0),(2.4,0),(0,-2)],.3,'boya_yesil',(61.9,22.22,z),(0,180,0),b=.05),cbox((61.2,21.8,z),(.8,.45,.15),'metal')) for z in (-24,-27.2)]   # çiçek rafı
teneke((61.25,22.6,-27),1.3,1.7,'teneke_kirmizi','et_salca','cicek1',71)
grab((60.8,24.6,-26.4),'hook',(-1,0,0)); tube(smoothpath([(61.9,24.4,-26.4),(61.1,24.4,-26.4),(60.6,24.6,-26.4),(60.8,25,-26.4)],5),.13,'boya_kirmizi')
canak((58.8,15.4,-29.5),-90,1.0,col=1)
# üst balkon: z -44..-28, y=26
rbox((57.9,25.2,-36),(8.4,1.6,16.4),'beton',b=.12); rbox((57.9,25.98,-36),(8.0,.1,16),'terrazo',b=.02); cbox((57.9,25.25,-36),(4.2,.78,8.2),'tile')
def kork2(a,b,h=6):
    global RY; korkuluk(a,b,h)
with at((0,26,0)): korkuluk((62,0,-44),(54,0,-44),6.2); korkuluk((54,0,-44),(54,0,-39.3),6.2); korkuluk((54,0,-32.7),(54,0,-28.2),6.2)
with at((62,26.4,-36),(0,-90,0)):
    with at((0,0,-.6)):
        for x in (-3.8,3.8): rbox((x,9.5,0),(.5,19,.8),'boya_mavi',b=.08)
        rbox((0,18.8,0),(8,.5,.8),'boya_mavi',b=.08); rbox((0,2.4,-.05),(7.2,4.6,.5),'boya_mavi',b=.12); decal((0,11.5,-.05),7,14,'cam'); decal((0,11,-.8),7.4,15,'ic_oda')
        panel(lambda t:-3.4,lambda t:3.4,18,5,'tul',nu=22,nv=6,z=-.5,amp=.16,hem=0)
# kurutmalık patlıcan-biber dizileri
def dizi(x,y0,y1,z,m,n,rr):
  with kaba():
    tube([(x,y0,z),(x,y1,z)],.05,'ip',n=5); L=(y0-y1); ccyl((x,(y0+y1)/2,z),.5,L/2,'cloth',type='capsule')
    for i in range(n):
        y=y0-.5-(L-.8)*i/n
        for s in (-1,1): 
            with at((x,y,z),(0,i*67,s*62)): lathe([(.02,-1.05*rr*2),(.3*rr*2,-.8*rr*2),(.36*rr*2,-.4*rr*2),(.2*rr*2,-.05),(.04,0)],m,n=14,sharp=180)
for z,m in ((-28.6,'biber'),(-30.4,'patlican'),(-32.1,'biber')): dizi(60.9,38,30.5 if z!=-28.6 else 21.5,z,m,12 if z!=-28.6 else 20,.36)
tube([(60.9,38,-28),(60.9,38,-33)],.1,'ahsap'); rbox((61.5,38,-28.3),(1.4,.3,.3),'ahsap'); rbox((61.5,38,-32.7),(1.4,.3,.3),'ahsap')
grab((60.9,25,-28.6),'rope',(-1,0,0),.7,(60.9,30,-28.6),(60.9,22,-28.6))
with at((59.6,26,-41.6)):   # kova
    lathe([(0,.1),(1.35,.1),(1.75,2.6),(1.88,2.65),(1.88,2.8),(1.7,2.8),(1.3,.3),(0,.25)],'celik',n=30); cyl((0,2.1,0),1.6,.02,'su',b=0); zone('wet',(0,1.9,0),(1.1,.7,1.1),id='kova',rate=1.6); ccyl((0,.8,0),1.6,.8,'metal')
    for i in range(8): cbox((1.75*math.cos(i*pi/4),1.7,1.75*math.sin(i*pi/4)),(.1,1.1,.72),'metal',r=(0,-i*45,0))
with at((56.4,26,-41)): rbox((0,.7,0),(3,1.4,3),'kasa',b=.06,col='wood'); 
with at((55.6,26,-36),(0,0,0)): rbox((0,.55,0),(2.6,1.1,6.0),'ahsap',b=.1,col='wood'); ok_kagit((0,1.13,0),(-90,0,0),180,1.5); 
rbox((55.6,27.7,-36),(1.7,1.2,3.4),'ahsap',b=.1,col='wood')
kisim('Karşı Apartman',(58,18,-18),(5,13,27))
# --------------------------------------------------------------- dönüş ipi (z=-36)
Z=-36
ip(Z,G,-12,54.2,yL2,0)
for z in (Z-G,Z+G): makara((54.4,yL2(54)+.15,z)); makara((-12.2,yL2(-12)+.15,z)); rbox((54.6,yL2(54)-1.2,z),(.35,3.4,.35),'boya_mavi',b=.06,col='wood'); rbox((-14,32.9,z),(4.2,.3,.3),'celik_mat',b=.05)
ses('makara',(40,29,Z))
UCAN=[]
def ortu2(a,b,m,f,bk,sd,mm='mandal1',**k):
    xm=(a+b)/2; ad='ucan%d'%len(UCAN); UCAN.append([ad,xm,yL2(xm),b])
    with dugum(ad,(xm,yL2(xm),Z)):
        ortu(a-xm,b-xm,0,0,G,m,f,bk,seed=sd,dy=lambda x:yL2(x+xm)-yL2(xm),**k)
        for x in (a+.3,b-.3): [mandal((x-xm,yL2(x)-yL2(xm)+.1,z),mm,(0,0,R.uniform(-8,8)),kati=True) for z in (-G,G)]
ortu2(46.4,51.6,'havlu_sari',3.4,3,11,'mandal3')
with dugum('arabali',(39.5,yL2(39.5),Z)):   # makarada gezen örtü
    ortu(-2.4,2.4,0,0,G,'basma3',4.2,3.4,seed=12)
    for x in (-2.1,2.1): [mandal((x,.1,z),'mandal2',kati=True) for z in (-G,G)]
ortu2(27.6,32.8,'battaniye',3.2,2.8,13,'mandal1',amp=.12)
for x,z in ((25.6,Z-G),(22.6,Z+G)): mandal((x,yL2(x)+.1,z),'mandal3')
corap((24.1,yL2(24.1)-.1,Z+G),'jarse_mercan','jarse_sari',1.25,(0,30,0)); mandal((24.1,yL2(24.1)+.1,Z+G),'mandal1')
ortu2(15.6,20.8,'jarse_petrol',4.4,3.6,14,'mandal2'); 
ortu2(7.4,12.9,'puantiye',3.6,3.0,15,'mandal3')
for x,z in ((5.8,Z-G),): mandal((x,yL2(x)+.1,z),'mandal1')
ortu2(-2.6,4.7,'pike_beyaz',5.0,4.0,16,'mandal2')
zone('wind',(23,yL2(23)+3,Z),(12.5,4,5.5),id='bora',force=[0,0,0]); zone('wind',(5,yL2(5)+3,Z),(5.6,4,5.5),id='bora2',force=[0,0,0]); ses('bez',(30,29,Z)); ses('bez',(9,30,Z))
# sepet asansörü: üst kattan sarkan hasır sepet
SEP=(-6.2,25.2,-31.5)
with dugum('sepet',SEP):
    for i in range(6):
      with kaba(): rr=1.75+.05*i; tube([((rr+.09*math.sin(a*12+i*pi))*math.cos(a),-1.7+i*.3,(rr+.09*math.sin(a*12+i*pi))*math.sin(a)) for a in np.linspace(0,2*pi,49)[:-1]],.16,'hasir',n=9,closed=True)
    cyl((0,-.32,0),1.72,.24,'bez_beyaz',b=.1); cyl((0,-1.7,0),1.7,.2,'hasir'); tube(smoothpath([(-1.95,-.2,0),(-1.6,1.9,0),(0,2.9,0),(1.6,1.9,0),(1.95,-.2,0)],6),.14,'hasir'); 
    tube([(0,2.9,0),(0,36,0)],.09,'ip',n=5); 
    for i,(x,z) in enumerate(((-.9,.9),(1,.8),(.9,-1))): (ball((x*1.2,.05,z*1.15),.32,['limon','cicek1','biber'][i],n=20),ccyl((x*1.2,.05,z*1.15),.32,.01,'cloth',type='capsule'))
    ccyl((0,-1.0,0),1.9,.8,'cloth'); grab((0,1.9,0),'handle',(1,0,0)); ses('sepet',(0,2,0))
# son durak: bizim cephedeki klima. Ucuna su damlar, üstünden yatak odası penceresine uçulur
KL=(-13.6,20.6,-25.4); klima(KL,90,1.5,'boya_krem'); cbox(KL,(2.4,3.33,4.83),'metal'); ses('klima',KL)
tube(smoothpath([(-15.9,31,-21.9),(-14.6,31,-21.9),(-13.6,30.7,-21.9),(-13.5,29.6,-21.9)],5),.18,'boru_bej'); zone('wet',(-13.5,25.4,-21.9),(.9,3.0,.8),id='damla2',rate=.8); K.extra['damla2']=[-13.5,29.5,-21.9,23.95]
zone('ucurtma',(-9.6,31.5,-30.5),(6.6,8.2,10.5),id='ucurtma2',tavan=34.6,yon=[-1,0],it=1.0); zone('wind',(-9.6,31.5,-30.5),(6.6,8.2,10.5),id='ucurtma2r',force=[0,0,0],gevsek=.08)
K.extra['ucan']=UCAN; K.extra['sepet']=list(SEP); K.extra['makara']=[MX0,MX1]
K.extra['oyun']=dict(kedi=dict(c=[59.4,10.25,KZ],enz=2.2,uyan=9.0),firtina=dict(bas=54,son=-2.6,y=27,z=Z,ucan=[[u[1],u[3],u[0]] for u in UCAN]+[[39.5,42,'arabali']]))
kisim('Rüzgârlı Dönüş',(20,32,Z),(36,8,9))
# --- yatak odası penceresi (hedef)
with at((-16,33,Z),(0,90,0)):
    with at((0,0,-.7)):
        for x in (-6.28,6.28): rbox((x,7.5,-.1),(.45,15,.7),'boya_beyaz',b=.07,col='wood')
        for y in (14.78,): rbox((0,y,-.1),(13,.45,.7),'boya_beyaz',b=.07)
        for s in (-1,1):
            with at((s*6.1,7.4,.35),(0,s*-0+ (112 if s>0 else -112)+ (180 if s>0 else 0),0) if 0 else (0,(-166 if s<0 else 346),0)):
                for x in (.2,5.6): rbox((x,0,0),(.45,14,.4),'boya_beyaz',b=.07)
                for y in (-6.8,1.5,6.8): rbox((2.9,y,0),(5.6,.45,.4),'boya_beyaz',b=.07)
                decal((2.9,0,0),5.3,13.6,'cam'); cbox((2.9,0,0),(2.9,7,.2),'wood')
    rbox((0,-.35,1.6),(16,.7,7.0),'mermer',b=.15,seg=3,col='tile')
    for s in (-1,1): panel(lambda t:s*5.0-1.5+.5*t,lambda t:s*5.0+1.5-.4*t*(s>0),14.2,.3,'perde_ucus',nu=18,nv=22,seed=s,z=-2.2,amp=.4,puff=.2)
    tube([(-7.5,14.3,-2.2),(7.5,14.3,-2.2)],.16,'pirinc')
    with at((6.75,0,2.9)): lathe([(0,0),(.9,0),(1.2,1.5),(1.32,1.55),(1.32,1.9),(1.12,1.9),(1.05,1.6),(0,1.55)],'pismis',n=26); sardunya((0,1.5,0),'cicek3',2,33,10); yigin([(.95,0),(1.24,1.5),(1.36,1.55),(1.36,1.92)],'tile',adim=.38); ccyl((0,2.1,0),.62,.5,'cloth',type='capsule')
    # iç oda
    O='duvar_ic'; rbox((0,7,-32),(46,34,.4),O,b=0); rbox((-23,7,-17),(.4,34,30),O,b=0); rbox((23,7,-17),(.4,34,30),O,b=0); rbox((0,24,-17),(46,.4,30),'boya_beyaz',b=0); rbox((0,-9.8,-17),(46,.4,30),'parke',b=0)
    for a in (-1,1): rbox((a*14.7,7,-2.0),(16.6,34,.3),O,b=0)
    rbox((0,-5,-2.0),(13,9.4,.3),O,b=0); rbox((0,19.7,-2),(13,8.6,.3),O,b=0)
    rbox((-3,-2.2,-20),(18,3.2,22),'yatak_bez',b=1.1,seg=5); rbox((-3,-.6,-17.4),(18.6,1.2,17.4),'basma2',b=.55,seg=4); rbox((-3,3.5,-31),(19,12,.8),'ahsap',b=.35)
    for x in (-7.5,1.6): ball((x,.3,-27.5),(3.9,1.1,2.3),'pike_beyaz',n=26,nz=.12)
    with at((13,-9.6,-29)):
        rbox((0,5,0),(6,10,5),'ahsap',b=.15); [rbox((0,2+y*3,2.6),(5.4,2.6,.2),'ahsap',b=.1) for y in range(3)]; lathe([(1.2,10),(1.2,10.2),(.3,10.5),(.35,12.4)],'pirinc'); lathe([(2.0,12.2),(1.2,15.2)],'abajur',n=30,sharp=180)
    rbox((0,-.5,-5.6),(18,1,7.6),'ahsap',b=.15,col='wood')   # pencere önü sekisi: içeri giren boşluğa basmaz
    cbox((-3,-1.6,-20),(9.1,1.6,11),'cloth'); [elips((x,.3,-27.5),(3.9,1.1,2.3)) for x in (-7.5,1.6)]
rs_=random.Random(31)
for k in range(9):
    z0=Z+rs_.choice([-1,1])*rs_.uniform(8,15); pts=[(-15.85,rs_.uniform(8,20),z0)]
    while pts[-1][1]<rs_.uniform(40,54): a=pts[-1]; pts.append((-15.85,a[1]+3.2,a[2]+rs_.uniform(-1.6,1.6)))
    pp=smoothpath(pts,4); tube(pp,.07,'kabuk',n=4,cap=False)
    for q in pp:
        for _ in range(5): yaprak((-15.7+rs_.uniform(0,.5),q.y+rs_.uniform(-1,1),q.z+rs_.uniform(-1.1,1.1)),(rs_.uniform(-25,25),rs_.uniform(0,360),-90+rs_.uniform(-35,35)),rs_.uniform(.8,1.5),'yaprak')
kisim('Yatak Odası',(-19,38,Z),(3.5,6,7))
# --------------------------------------------------------------- avlu ve şehir
K.lmk=.12
YZ=-3*SEV+.0
rbox((23,YZ-1,0),(190,2,300),'beton',b=0)
rbox((23,YZ+.3,6),(46,.8,64),'cimen',b=.3)
r_=random.Random(12)
for i in range(9):
    x,z=r_.uniform(6,42),r_.uniform(-22,34); h=r_.uniform(14,24); tube(smoothpath([(x,YZ,z),(x+.6,YZ+h*.5,z),(x,YZ+h,z+.5)],3),lambda t:1.1-.5*t,'kabuk',n=7)
    for k in range(7): a=r_.random()*6.28; ball((x+math.cos(a)*4*r_.random()**.5,YZ+h+r_.uniform(-2,4),z+math.sin(a)*4*r_.random()**.5),r_.uniform(3,5),'agac',n=12,nz=.5,freq=2.2,seed=i*9+k)
for i,(c,z) in enumerate((('araba1',-52),('araba2',-40),('araba3',52))):
    with at((24+i*4,YZ,z),(0,80+i*8,0)): rbox((0,2.6,0),(17,3.6,7.4),c,b=1.0,seg=4); rbox((-.6,5.4,0),(9.4,3.2,6.6),'cam_koyu',b=1.1,seg=4,taper=.8); [cyl((x,1.5,z2),1.5,1.1,'siyah',r=(90,0,0),b=.2) for x in (-5,5) for z2 in (-3.4,3.4)]
for ry,x in ((90,-16),(-90,62)):   # çatı saçakları + baca + anten
    s=1 if ry==90 else -1; yt=(2.0 if s>0 else 2.45)*SEV
    rbox((x-s*4,yt+.5,0),(12,1.2,125),'mermer',b=.2); 
    with at((x-s*9,yt+4.4,0),(0,0,s*-24)): rbox((0,0,0),(22,.6,126),'kiremit',b=0)
    for z in (-40,-8,30): rbox((x-s*8,yt+9,z),(4,8,3.4),'tugla',b=.1); cyl((x-s*8,yt+14,z),1.1,2.4,'pismis')
    for z in (-22,14): 
        with at((x-s*3,yt+1,z),(0,ry,0)): canak((0,1.8,1.6),0,1.2)
    for z in (-61,61): tube([(x+s*.6,YZ,z*.93),(x+s*.6,yt,z*.93)],.55,'boru_bej',n=10); 
    for y in range(-2,3): rbox((x+s*.12,y*SEV-1.4,0),(.5,.9,124),'mermer',b=.12,col='tile')
r_=random.Random(44); K.lmk=.09
def blok(cx,cz,w,d,yt,m,mb,yon,det=1):
    """derinlikli uzak apartman: kat silmeleri, balkonlar, çatı donanımı. yon: balkonlu yüz (+1 z, -1 -z)"""
    h=yt-YZ; rbox((cx,YZ+h/2,cz),(w,h,d),m,b=0)
    rbox((cx,yt+.7,cz),(w+1.6,1.4,d+1.6),'mermer',b=.2,seg=1)
    zf=cz+yon*d/2; nk=int(h/11); nb=max(2,int(w/12))
    for k in range(nk):
        y=yt-9-k*11
        if y<YZ+4 or y<-62 and det: break
        rbox((cx,y-3.4,zf+yon*.2),(w+.3,.7,.8),'mermer',b=0)
        for q in range(nb):
            x=cx-w/2+w*(q+.5)/nb
            if (q+k*0)%2==0:
                rbox((x,y-3.2,zf+yon*2),(8,.7,4),'mermer',b=0); rbox((x,y-1.2,zf+yon*3.9),(8,3.2,.3),mb,b=0); rbox((x,y+1.6,zf+yon*.25),(4.6,8.2,.4),'cam_uzak',b=0); rbox((x,y+1.6,zf+yon*.5),(.35,8.2,.2),'boya_beyaz',b=0)
                if r_.random()<.4: rbox((x+r_.uniform(-1.5,1.5),y+.2,zf+yon*3.0),(r_.uniform(2,4),r_.uniform(2.4,3.4),.12),r_.choice(['havlu_mercan','havlu_sari','bez_beyaz','jarse_petrol']),b=0)
                if r_.random()<.35: rbox((x,y+4.6,zf+yon*2.2),(8.2,.3,4.6),r_.choice(['tente','boya_yesil','pismis']),b=0,r=(yon*14,0,0))
            else:
                rbox((x,y+1.2,zf+yon*.12),(5.6,6.4,.5),'boya_beyaz',b=0); rbox((x,y+1.2,zf+yon*.3),(4.8,5.6,.4),'cam_uzak',b=0); rbox((x,y+1.2,zf+yon*.55),(.35,5.6,.15),'boya_beyaz',b=0)
                if r_.random()<.4: rbox((x+3.9,y-.6,zf+yon*1),(2.6,1.9,1.4),'boya_krem',b=.1,seg=1)
    for k in range(3):   # çatı: güneş enerjisi, su deposu, anten
        x=cx+r_.uniform(-.38,.38)*w; z=cz+r_.uniform(-.3,.3)*d; t=r_.random()
        if t<.5: rbox((x,yt+3.4,z),(6.5,.3,5),'cam_koyu',b=0,r=(38,0,0)); cyl((x,yt+6,z-2.6),1.0,6.6,'celik_mat',r=(0,0,90),n=12); [rbox((x+s*2.6,yt+2.8,z-1.8),(.25,5,.25),'celik_mat',b=0) for s in(-1,1)]
        elif t<.8: cyl((x,yt+4,z),2.2,4.4,'plastik_mavi',n=14); rbox((x,yt+1.3,z),(4.4,1.4,4.4),'beton',b=0)
        else: tube([(x,yt,z),(x,yt+9,z)],.15,'celik_mat',n=4); [tube([(x-1.8+.3*q,yt+8.6-q*.8,z),(x+1.8-.3*q,yt+8.6-q*.8,z)],.09,'celik_mat',n=3) for q in range(4)]
    rbox((cx+w*.3,yt+4.2,cz),(5,7,5),mb,b=.1,seg=1)
RN=['uzak1','uzak2','uzak3','uzak4','uzak5']
for s_ in (-1,1):   # yakın sıra (ayrıntılı), sonra kademe kademe uzaklar
    for i,(x,w,yt,dz) in enumerate(((-36,34,-4,0),(2,38,30,6),(42,36,-14,-3),(82,38,18,8))): blok(x,s_*(98+dz),w,30,yt+(7 if s_>0 else 0),RN[(i+(s_>0)*2)%5],RN[(i+3)%5],-s_)
    for k,(z,n) in enumerate(((170,7),(250,9),(350,11))):
        for i in range(n):
            x=23+(i-(n-1)/2)*48+r_.uniform(-9,9); w=r_.uniform(28,44); yt=-30-6*k+r_.uniform(-14,26)+(24 if r_.random()<.2 else 0)+k*8; m=RN[r_.randrange(5)]
            rbox((x,(yt+YZ)/2,s_*(z+r_.uniform(-14,14))),(w,yt-YZ,30),m+'a',b=0); 
            if r_.random()<.55: prism([(-w/2-1,0),(w/2+1,0),(0,9)],32,'kiremit',(x,yt,s_*(z)),b=0)
            else: rbox((x,yt+2,s_*z),(8,5,8),m,b=0)
# tepe, kule ve minareler (uzakta, pusun içinde)
for (cx,cz,rr,h) in ((-60,-560,240,70),(170,-600,280,95),(40,600,300,80),(-150,560,220,60)): ball((cx,YZ,cz),(rr,h,120),'tepe',n=40,nz=.25,freq=3,seed=cx)
for (x,z) in ((-34,-400),(78,420)):
    lathe([(17,0),(17,14),(16,20),(12,27),(6,31),(0,33)],'mermer',c=(x,-38,z),n=24); rbox((x,-52,z),(46,30,46),'uzak1',b=.5); lathe([(.9,33),(.4,38),(0,41)],'pirinc',c=(x,-38,z),n=8)
    for a in (-1,1): lathe([(2.6,-46),(2.4,8),(3.6,10),(3.6,12),(2.1,12.5),(2,30),(3.3,32),(3.3,34),(1.9,34.5),(1.9,42),(0,58)],'mermer',c=(x+a*30,-10,z+20),n=12)
K.lmk=.4
# direkler, elektrik teli, serçeler
for z in (44,-50): tube([(p.x,p.y,p.z) for p in hangrope((-16,38,z),(62,42,z),3)],.14,'siyah',n=5)
for i,x in enumerate((20,22.2,23.6,31)):
    y=38+(x+16)/78*4-3*4*((x+16)/78)*(1-(x+16)/78)
    with at((x,y+.62,-50),(0,20*i-30,0),1.3): ball((0,0,0),(.42,.4,.55),'serce',n=14); ball((0,.42,.35),.27,'serce',n=12); lathe([(.08,0),(0,.22)],'limon',c=(0,.4,.6),r=(90,0,0),n=6); rbox((0,.0,-.75),(.22,.08,.7),'serce',b=.03,r=(-15,0,0))
# --------------------------------------------------------------- oyun verisi
cpoint((0,RY+1,-3),(1.2,2,6.5),(0,RY,-4.4),(0,RY,-3),pi/2)
cpoint((25.6,10.6,0),(3,1.6,1.8),(23.4,yL1(23.4)+.1,0),(24.6,yL1(24.6)+.1,0),pi/2)
cpoint((59.8,11.5,0),(2.2,1.8,2.6),(61.2,10.3,2.9),(61.2,10.3,-1.3),pi)
K.cp[-1]['ister']='makara'
cpoint((61,20.8,-20.2),(1.2,2,4.6),(61.2,19.1,-19.6),(61.2,19.1,-21),pi)
cpoint((58,27.6,-36),(4,2,7.6),(58.4,26.1,-35),(58.4,26.1,-37),-pi/2)
cpoint((30.2,yL2(30)+1.4,Z),(2.6,1.6,1.8),(29.4,yL2(29.4)+.1,Z),(31,yL2(31)+.1,Z),-pi/2)
cpoint((-13.6,24.8,-25.4),(2.4,1.8,4.8),(-13.2,23.95,-27.6),(-13.2,23.95,-26.2),-pi/2)
rota=[ # (ad, konum, geçiş, kalkış, {eş kayması, dy})
 ('dogus',(-6.4,0,-1),''),('kutu',(-12.0,1.22,-1.6),'zipla',(-8.8,0,-1.2)),('kasa',(-12.4,2.58,-6.2),'zipla'),('teneke1',(-8.3,3.7,-7.1),'zipla'),('teneke2',(-5,4.8,-7),'zipla'),('tabure',(-2.2,5.9,-6),'zipla'),('korkuluk',(0,RY,-4.5),'sapan'),
 ('havlu',(4.6,yL1(4.6),0),'zipla',(0.1,RY,0),dict(es=[0,-.9])),('kot',(12.6,yL1(12),0),'zipla',(7.9,yL1(8),0)),('basma',(24.5,yL1(24),0),'sapan',(15.1,yL1(15),0)),('msepet',(MX0,yL1(MX0)-.1,0),'zipla',(28.2,yL1(28),0),dict(durak=1)),('pike',(43.4,yL1(43),0),'makara',(MX0,yL1(MX0)-.1,0)),('pitikare',(52.6,yL1(52),0),'zipla',(47.6,yL1(47),0)),('pervaz',(59.4,10.25,0),'zipla',(55.8,yL1(56),0)),
 ('klima',(59.0,13.15,-9.4),'sapan',(58.6,10.25,-5.0)),('tente',(57.6,17,-19.4),'ucurtma',(58.4,13.15,-12.0)),('denizlik',(61.2,19.0,-20),'zipla',(59.4,17.7,-20),dict(es=[0,.9])),('raf',(60.2,22.6,-24.6),'sapan',(61.1,19.0,-21.4)),('balkon',(58,26.03,-30),'sapan',(60,22.6,-25.4)),('havlu2',(50,yL2(50),Z),'zipla',(54.8,28.3,Z)),('arabali',(40,yL2(40),Z),'zipla',(46.7,yL2(47),Z)),('battaniye',(31.0,yL2(31),Z),'zipla',(36.2,yL2(37),Z)),('petrol',(19.6,yL2(19),Z),'sapan',(27.9,yL2(28),Z)),('puantiye',(11,yL2(11),Z),'zipla',(15.9,yL2(16),Z)),('beyaz',(2.6,yL2(2),Z),'zipla',(7.7,yL2(7),Z)),('sepet2',(-6.2,25.0,-31.5),'atla',(-2.3,yL2(-2),Z),dict(dy=2)),('klima2',(-12.6,23.95,-26.6),'sapan',(-6.6,25.0,-31.0)),('hedef',(-12.4,33,Z),'ucurtma',(-12.6,23.95,-26.0))]
K.extra['pickups']=[('kasanın arkası',(-15.1,.8,-6.2)),('taburenin altı',(-1.75,.7,-5.2)),('kedinin yanı',(60.9,10.95,.4)),('klimanın üstü',(60.7,13.85,-13.4)),('üst balkonun köşesi',(55.3,26.7,-29.6))]
bitir(K,rota=rota,intro=dict(p=[6,24,20],look=[44,14,-22]),se=.000014,spawns=[dict(p=[-6.4,.05,-1.4],yaw=pi/2),dict(p=[-6.4,.05,0.0],yaw=pi/2)],goal=dict(c=[-17.5,34.6,Z],h=[3.2,1.8,5.6]),killY=-16,bounds=dict(min=[-34,-90,-64],max=[66,75,64]),
 sun=dict(yon=[-.36,.72,.59],renk='#fff0d6',guc=4.6,hedef=[22,14,-16],uzak=90,yari=52),gok='gok',gokguc=1.7,ortam=(20,16,-12),
 env=dict(background=None,fog=['#cbe0ea',90,720],exposure=1.0,yogunluk=1.0,dolayli=1.5),ruzgarUst='(dp.y > 22.0 ? 30.0 : 9.6)',spekular=.9)
