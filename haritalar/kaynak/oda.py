"""Yatak odası: 3. ve 4. bölümün ortak dünyası. Zemin y=0. Yatak x -22..22, z -14..14. Pencere +z duvarında (z=50), dolap +x duvarında."""
from kit import *
import kit
from esya import *
KX0,KX1,KZ0,KZ1,KY=-52,58,-20,50,62
def malz2():
    m=mat; k=dict(kumas=1)
    m('duvark','#ffffff','duvarkagidi',.075,.92,ntex='painted_plaster_wall',nor=.4,kay=0); m('lambri','#f1e6d2','oak_veneer_01',.12,.5,nor=.6); K_=kit.K.mats
    m('parke2','#ffffff','wood_floor',.045,.36,nor=.8,kay=0); m('ceviz','#f0d2b0','oak_veneer_01',.13,.42,nor=.7); m('ceviz_koyu','#c79a72','oak_veneer_01',.13,.45,nor=.7); m('ic_ahsap','#e9cfa2','plywood',.12,.8)
    m('kilim','#ffffff','kilim',.06,.95,ntex='rough_linen',nor=1.2,kay=0); m('hali_puskul','#f1dfb8','rough_linen',.5,.95,cift=1)
    m('yatak_kilif','#efe3cf','gingham_check',.5,.9,ntex='waffle_pique_cotton'); K_['yatak_kilif'].update(tex='waffle_pique_cotton')
    m('toz','#c9c0b4','curly_teddy_natural',.35,1,nor=1.8,kir=.3); m('toz_tel','#d6cdbf',None,rough=1,cift=1,kir=0); m('hav','#fff4e2',None,rough=1,cift=1,kir=0); m('toz_pembe','#d3b3a8','curly_teddy_natural',.35,1,nor=1.8,kir=.3)
    for a in ('kt_ceza','ks_ceza','kt_ans','ks_ans','kt_kara','ks_kara','ks_su','kup_c','kup_o','kup_r','kup_a','kup_p','kurabiye','adimsan','supurx','kart','tablo','saat','dantel'): m(a,'#ffffff',a,fit=1,rough=.5,pof=1)
    m('kurabiye_yan','#ffffff','kurabiye_yan',.05,.35,metal=.3,fit=1,tu=3); m('kitap1','#7a2f3a','rough_linen',.4,.7); m('kitap2','#2f6f78','rough_linen',.4,.7); m('kitap3','#e2a93b','rough_linen',.4,.7); m('kitap4','#4d7c57','rough_linen',.4,.7); m('sayfa','#f0e4c8','oak_veneer_01',.35,.95); K_['sayfa']['don']=1
    m('karton','#b98a5a','plywood',.25,.9,nor=.4); m('karton_kir','#c8443a',None,rough=.6); m('lastik','#e2725b',None,rough=.45); m('lastik_koyu','#2a2a2d',None,rough=.7); m('deri','#8a4f2c',None,rough=.45); m('deri_acik','#d9a868',None,rough=.5)
    m('kup_ahsap','#ecd3a3','oak_veneer_01',.2,.6); m('kalem_sari','#efb22e',None,rough=.35); m('kalem_pembe','#e88a8f',None,rough=.7); m('kursun','#3a3a40',None,rough=.4); m('supur_beyaz','#f1efe8',None,rough=.25,kir=.35); m('supur_koyu','#2c2f36',None,rough=.35)
    m('altin','#e0b252',None,rough=.25,metal=.9); m('misket1','#5fc0b2',None,rough=.05,alpha=.75); m('misket2','#e88a4a',None,rough=.05,alpha=.75); m('terlik','#e8867a','curly_teddy_natural',.4,1,nor=1.6,cift=1); m('terlik2','#fbf0e0','curly_teddy_natural',.45,1,nor=1.8)
    m('isik_sicak','#ffd08a',None,emis=2.2,isik=14); m('isik_led','#7dffb0',None,emis=2.4,isik=8); m('isik_kirmizi','#ff5a3c',None,emis=2.4,isik=6); m('radyator','#f3eee2',None,rough=.35); m('gunbatimi','#ffc07a','gunbatimi',fit=1,emis=1.15,isik=.0,golge=0,fog=0)
    m('orgu1','#c8443a','knitted_fleece',.35,.95,nor=1.6,**k); m('orgu2','#2f6f78','knitted_fleece',.35,.95,nor=1.6,**k); m('orgu3','#e2a93b','knitted_fleece',.35,.95,nor=1.6,**k); m('orgu4','#f1e6d2','knitted_fleece',.35,.95,nor=1.6,**k); m('kadife','#7a2f4a','velour_velvet',.3,.85,nor=1,**k)
    m('gece','#ffffff','gece',fit=1,emis=1.0,isik=.0,golge=0,fog=0,saydam_pisir=1); K_['gunbatimi']['saydam_pisir']=1; m('camtas','#cfe6ea',None,rough=.05,alpha=.35,golge=0); m('ayna','#dfe8ea',None,rough=.04,metal=1,kir=.15); m('siyah_ic','#120f10',None,rough=1,kir=0)
def pencere_gunes(gece=False):
    pass
def duvarlar(gece=False):
    K=kit.K; K.lmk=.55
    X=(KX0+KX1)/2; Z=(KZ0+KZ1)/2; LX=KX1-KX0; LZ=KZ1-KZ0
    rbox((X,-.5,Z),(LX,1,LZ),'parke2',b=0); cbox((X,-1,Z),(LX/2+2,1,LZ/2+2),'wood')
    K.lmk=.3; rbox((X,KY+.5,Z),(LX,1,LZ),'boya_beyaz',b=0)
    def duv(cx,cz,ry,L,delik=None):
        with at((cx,0,cz),(0,ry,0)):
            K.lmk=.5; ps=[(-L/2,L/2,0,KY)]
            if delik: a,b,c,d=delik; ps=[(-L/2,a,0,KY),(b,L/2,0,KY),(a,b,0,c),(a,b,d,KY)]
            for a,b,c,d in ps:
                if c<9.5: 
                    if d>9.5: rbox(((a+b)/2,(9.5+d)/2,-.5),(b-a,d-9.5,1),'duvark',b=0)
                    rbox(((a+b)/2,4.75,-.4),(b-a,9.5,1),'lambri',b=0)
                    n=max(1,round((b-a)/6))
                    for i in range(n): w=(b-a)/n; rbox((a+w*(i+.5),5.4,.12),(w-1.5,5.6,.25),'lambri',b=.12)
                    rbox(((a+b)/2,.8,.25),(b-a,1.6,.5),'lambri',b=.12); rbox(((a+b)/2,9.5,.25),(b-a,.5,.6),'lambri',b=.15)
                else: rbox(((a+b)/2,(c+d)/2,-.5),(b-a,d-c,1),'duvark',b=0)
            rbox((0,KY-.8,.3),(L,1.6,.8),'boya_beyaz',b=.3)
    duv(X,KZ0,0,LX); duv(KX0,Z,90,LZ); duv(KX1,Z,-90,LZ); duv(X,KZ1,180,LX,(-31,-3,15,46)) 
    cbox((X,KY/2,KZ0-1.5),(LX/2+3,KY/2,1.5),'tile'); cbox((KX0-1.5,KY/2,Z),(1.5,KY/2,LZ/2+3),'tile'); cbox((KX1+1.5,KY/2,Z),(1.5,KY/2,LZ/2+3),'tile'); cbox((X,KY/2,KZ1+1.5),(LX/2+3,KY/2,1.5),'tile')
    # pencere: x = 3-(-31..-3) -> 6..34
    K.lmk=.7; wx=X+17; decal((wx,32,KZ1+4),44,44,'gece' if gece else 'gunbatimi',(0,180,0))
    with at((wx,15,KZ1),(0,180,0)):
        for x in (-13.7,13.7,0): rbox((x,15.5,-.4),(.8,31,1.1),'boya_beyaz',b=.12)
        for y in (.4,30.6,20): rbox((0,y,-.4),(28,.8,1.1),'boya_beyaz',b=.12)
        rbox((0,-.4,1.3),(31,.8,4),'mermer',b=.2); decal((0,15.5,-.4),27,30,'cam')
        tube([(-19,33.5,2),(19,33.5,2)],.35,'altin',n=10); [ball((s*19.4,33.5,2),.8,'altin') for s in (-1,1)]
        for s in (-1,1): panel(lambda t:s*14.5-4.5+(1.5*math.sin(t*3) if s<0 else 0),lambda t:s*14.5+4.5-(1.5*math.sin(t*3) if s>0 else 0),33.2,-13.5,'kadife' if gece else 'perde1',nu=44,nv=16,seed=s*3,z=2,amp=.8)
    K.lmk=1
def yatak(ortulu=True):
    K=kit.K
    for x in (-21.5,21.5):
        for z in (-13.3,13.3):
            h=30 if x>0 else 20; lathe([(0,0),(1.0,0),(1.25,.4),(1.0,1.2),(.7,1.6),(1.15,3),(1.2,9),(.85,10),(1.3,10.6),(1.3,14),(.9,14.6),(1.2,16),(1.2,h-2),(.7,h-1.6),(1.3,h-.4),(1.1,h+.6),(0,h+1.1)],'ceviz_koyu',c=(x,0,z),n=30); ccyl((x,h/2,z),1.2,h/2,'wood'); ccyl((x,h+.5,z),.95,.55,'wood',type='cyl')
    for z in (-13.4,13.4): rbox((0,12.4,z),(42,2.6,1.0),'ceviz',b=.18); cbox((0,12.4,z),(21,1.3,.5),'wood')
    for x,h in ((-21.5,17),(21.5,27)):
        rbox((x,12.4,0),(1.1,2.6,26),'ceviz',b=.18); cbox((x,12.4,0),(.55,1.3,13),'wood'); [cbox((x,(13+hz)/2,z),(.42,(hz-13)/2,.64),'wood') for z in np.arange(-11.97,12.5,1.26) for hz in [h-4+4*math.sqrt(max(0,1-(z/12.6)**2))]]
        prism([(-12.6,13.4)]+[(12.6*math.cos(a)*-1,h-4+(4)*math.sin(a)) for a in np.linspace(0,pi,20)]+[(12.6,13.4)],.8,'ceviz',(x,0,0),(0,90,0),b=.15)
    for i in range(11):   # latalar (biri kırık)
        x=-19.4+i*3.88
        if i==8: rbox((x,11.6,-7.2),(2.2,.45,12.4),'ic_ahsap',b=.08,r=(0,0,4)); rbox((x,10.7,8),(2.2,.45,9),'ic_ahsap',b=.08,r=(-13,0,3)); continue
        rbox((x,11.7,0),(2.2,.45,26.4),'ic_ahsap',b=.08)
    cbox((0,14.62,0),(20.6,3.25,12.9),'cloth')
    rbox((0,14.9,0),(41.4,6,26),'yatak_kilif',b=.6,seg=4); 
    for y in (12.2,17.6): tube([(sx*20.6,y,sz*12.9) for sx,sz in ((-1,-1),(1,-1),(1,1),(-1,1))],.22,'orgu2' if 0 else 'boya_mavi',n=8,closed=True)
    # yorgan: iki yandan sarkar
    def yor(u,v):
        s=(v-.5)*47; x=-21+u*33+.0; e=13.2; 
        if abs(s)<e: z=s; y=18.42+.07*math.sin(x*.5+s*.3)+.16*mn.noise(V((x*.18,s*.18,3)))+.1*math.cos(s/e*pi*.5)
        else: d=abs(s)-e; z=math.copysign(e+.75+.45*min(1,d/3)*math.sin(x*1.05+math.copysign(1,s))+.3*min(1,d/4)*math.sin(x*2.3),s); y=18.3-d
        return (x,y,z)
    grid(yor,90,76,'basma2',uvk=(33*.11,47*.11),hem=.16,hemm='orgu3',flip=True) if ortulu else None
    if ortulu: [cbox((-4.5,13.2,sz*14.15),(16.4,5.1,.4),'cloth') for sz in (-1,1)]
    for sz in (-1,1):   # püskül
        for i in range(66):
            x=-20.7+i*.5; z=sz*(13.95+.45*math.sin(x*1.05+sz)+.3*math.sin(x*2.3)); toplu('hali_puskul',[(x-.09,8.0,z),(x+.09,8.0,z),(x+.13,6.7,z),(x-.13,6.7,z),(x,7.4,z+.1)],[(0,1,2,3),(3,2,1,0)])
    ball((16.3,19.6,-6),(3.6,1.7,5.6),'pike_beyaz',n=30,nz=.12); ball((16.3,19.6,6),(3.6,1.7,5.6),'basma',n=30,nz=.12,seed=3); cbox((-4.5,18.19,0),(16.5,.3,13.3),'cloth'); [elips((16.3,19.6,z),(3.6,1.7,5.6)) for z in (-6,6)]
def komodin(x=31,z=-12.5,lamba=True):
    K=kit.K
    with at((x,0,z)):
        rbox((0,9,0),(13,14,11.5),'ceviz',b=.25); rbox((0,16.4,0),(14.2,.9,12.6),'ceviz_koyu',b=.25,seg=3)
        for sx in (-1,1):
            for sz in (-1,1): lathe([(.4,0),(.55,.3),(.8,2.2)],'ceviz_koyu',c=(sx*5.6,0,sz*4.8),n=12)
        for y in (6,12): rbox((0,y,5.85),(11,5,.35),'ceviz_koyu',b=.15); ball((0,y,6.5),.55,'altin'); 
        cbox((0,8.4,0),(6.6,8.4,6.0),'wood'); cbox((0,16.42,0),(7.1,.44,6.3),'wood'); 
        if lamba:
            lathe([(0,16.85),(2.3,16.85),(2.4,17.2),(1.0,17.9),(.6,19),(1.5,21),(1.7,22.4),(.8,24),(.35,25),(.35,27)],'boya_mavi',c=(3.2,0,-2.6),n=28); lathe([(4.1,24.6),(2.5,31)],'abajur',c=(3.2,0,-2.6),n=36,sharp=180); lathe([(2.5,31),(4.1,24.6)],'abajur',c=(3.2,0,-2.6),n=36,sharp=180); yigin([(2.4,16.85),(2.4,17.25),(1.0,17.9),(.6,19),(1.5,21),(1.7,22.4),(.8,24),(.35,25)],'tile',(3.2,0,-2.6),adim=.45); ccyl((3.2,27.8,-2.6),3.4,3.2,'cloth')
SX,SW,SH,SD=50.2,36,42,14   # dolap merkezi x, eni (z), boyu, derinliği
SZ=8
ROW=[(4.0,7.6),(12.0,7.2),(19.6,6.8),(26.8,6.4),(33.6,6.0)]   # (alt y, boy) çekmece katları
def cek_yuz(w,h,kulp=2,m='ceviz_koyu',col=0):
    """çekmece ön yüzü: merkez, +Z dışarı"""
    rbox((0,0,0),(w,h,.8),'ceviz',b=.16); rbox((0,0,.35),(w-1.8,h-1.8,.3),m,b=.14)
    for i in range(kulp):
        x=(i-(kulp-1)/2)*w*.5; col and cbox((x,-.35,1.1),(1.5,.78,.62),'metal')
        for s in (-1,1): lathe([(.55,0),(.5,.2),(.22,.3),(.2,.8)],'altin',c=(x+s*1.25,.2,.45),r=(90,0,0),n=14)
        tube(smoothpath([(x-1.25,.2,1.2),(x-1.15,-.55,1.45),(x,-.95,1.55),(x+1.15,-.55,1.45),(x+1.25,.2,1.2)],9),.2,'altin',n=10)
def dolap(kapali=True,govde=True):
    """ön yüz -x'e bakar"""
    K=kit.K
    with at((SX,0,SZ),(0,-90,0)):
        w,h,d=SW,SH,SD
        for x in (-w/2+.5,w/2-.5): rbox((x,h/2,0),(1,h-3,d),'ceviz',b=.12)
        rbox((0,h/2,-d/2+.2),(w,h-3,.4),'ceviz',b=0); rbox((0,h-.7,.2),(w+2,1.4,d+1.6),'ceviz_koyu',b=.35,seg=4); rbox((0,h-1.8,.1),(w+.9,.8,d+.7),'ceviz',b=.25,seg=3); rbox((0,2.4,0),(w+.8,1.6,d+.6),'ceviz_koyu',b=.3,seg=3)
        for sx in (-1,1):
            for sz in (-1,1): lathe([(.7,0),(1.0,.3),(1.5,1.8)],'ceviz_koyu',c=(sx*(w/2-1.6),0,sz*(d/2-1.6)),n=16)
        for y,hh in ROW: rbox((0,y-.25,0),(w-1.6,.5,d-.4),'ic_ahsap',b=.05)
        if kapali:
            for y,hh in ROW:
                with at((0,y+hh/2,d/2+.1)): cek_yuz(w-1.8,hh-.4)
            cbox((0,h/2,0),(w/2+.4,h/2,d/2+.5),'wood')

def dolap_govde():
    """ön yüzü açık gövde; çekmeceler ayrıca konur. yerel eksen: x en, z öne"""
    dolap(kapali=False)
    w,h,d=SW,SH,SD; rbox((0,h/2,-.2),(.7,h-4,d-.6),'ceviz',b=.08)
