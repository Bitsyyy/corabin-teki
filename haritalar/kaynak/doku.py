"""Desenli dokular (özgün, PIL ile)"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np, math, random, sys
D='/root/w/doku/'; F='/usr/share/fonts/truetype/'
import os
S=4; SS=2   # her baskı S kat büyük çizilir, SS kat küçültülüp kaydedilir (sonuç eski ölçünün 2 katı, kenarlar yumuşak)
class Kalem:
    def __init__(s,d): s.d=d
    def _p(s,p):
        if isinstance(p,(int,float,np.floating,np.integer)): return p*S
        return [s._p(q) for q in p] if isinstance(p,list) else tuple(s._p(q) for q in p)
    def __getattr__(s,ad):
        f=getattr(s.d,ad)
        def g(p,*a,**k):
            for w in ('width','stroke_width'):
                if w in k: k[w]=max(1,round(k[w]*S))
            if ad=='line' and 'width' not in k: k['width']=S
            if ad=='rounded_rectangle': a=(a[0]*S,)+a[1:]
            return f(s._p(p),*a,**k)
        return g
class Resim:
    def __init__(s,im): s.im=im
    def filter(s,f): return s
    def kucuk(s): return s.im.convert('RGB').resize((s.im.size[0]//SS,s.im.size[1]//SS),Image.LANCZOS if s.im.size[0]<6000 else Image.BOX)
    def save(s,p): s.kucuk().save(p)
def fnt(s,b='dejavu/DejaVuSans-Bold.ttf'): return ImageFont.truetype(F+b,s*S)
def fi(s,b='InterDisplay-Black.otf'): 
    p='/usr/share/fonts/opentype/inter/'+b
    return ImageFont.truetype(p if os.path.exists(p) else '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf',s*S)
def yeni(w,h,c): im=Image.new('RGB',(w*S,h*S),c); return Resim(im),Kalem(ImageDraw.Draw(im))
def orta(d,x,y,t,f,c,**k): d.text((x,y),t,font=f,fill=c,anchor='mm',**k)
def _rgb(c): c=c.lstrip('#'); c=''.join(q*2 for q in c) if len(c)==3 else c; return np.array([int(c[i:i+2],16) for i in (0,2,4)],float)
def ton(c,k): a=_rgb(c); a=a+(255-a)*k if k>0 else a*(1+k); return tuple(int(q) for q in a.clip(0,255))
def cicek(d,x,y,r,c,o,n=5,a0=0):
    """baskı çiçeği: koyu kenarlı, damarlı yapraklar ve tohumlu göbek"""
    for i in range(n):
        a=a0+i*2*math.pi/n; ca,sa=math.cos(a),math.sin(a); X,Y=x+ca*r*.62,y+sa*r*.62; q=r*.48
        d.ellipse((X-q,Y-q,X+q,Y+q),fill=ton(c,-.2)); q*=.9; d.ellipse((X-q,Y-q,X+q,Y+q),fill=c)
        d.ellipse((X-ca*r*.06-q*.62,Y-sa*r*.06-q*.62,X-ca*r*.06+q*.62,Y-sa*r*.06+q*.62),fill=ton(c,.22))
        if r>15:
            for e in (-.34,0,.34): d.line((x+math.cos(a+e*.8)*r*.34,y+math.sin(a+e*.8)*r*.34,x+math.cos(a+e)*r*(.86 if e else .98),y+math.sin(a+e)*r*(.86 if e else .98)),fill=ton(c,-.24),width=max(.5,r*.025))
    d.ellipse((x-r*.34,y-r*.34,x+r*.34,y+r*.34),fill=ton(o,-.3)); d.ellipse((x-r*.3,y-r*.3,x+r*.3,y+r*.3),fill=o)
    if r>15:
        for k in range(9): a=k*2.4; q=r*.075*math.sqrt(k)*1.05; d.ellipse((x+math.cos(a)*q-r*.03,y+math.sin(a)*q-r*.03,x+math.cos(a)*q+r*.03,y+math.sin(a)*q+r*.03),fill=ton(o,-.42))
def dongu(d,W,H,x,y,fn):
    for dx in (-W,0,W):
        for dy in (-H,0,H): fn(x+dx,y+dy)
def forma():
    im,d=yeni(1050,1350,'#fdb515'); [d.rectangle((x,0,x+131,1350),fill='#b5121b') for x in range(0,1050,262)]
    orta(d,525,340,'ICARDI',fi(178),'#ffffff',stroke_width=14,stroke_fill='#6d0a10'); orta(d,525,790,'9',fi(620),'#ffffff',stroke_width=26,stroke_fill='#6d0a10'); im.save(D+'forma.png')
def hepsi():
    r=random.Random(3)
    # basma: çiçekli yorgan/örtü
    for ad,zem,cs,yp in (('basma','#f6efe2',['#d8455a','#e8873a','#7d5ba6'],'#5f9a72'),('basma2','#2f6f78',['#f4c9b8','#e2a93b','#f6efe2'],'#8fc0a4'),('basma3','#c23b4b',['#f6efe2','#f3b84b','#ffd7d2'],'#2f6f58')):
        im,d=yeni(1024,1024,zem); pts=[]
        for _ in range(4000):
            x,y=r.randrange(1024),r.randrange(1024); R=r.choice([62,48,34,24])
            if all(min(abs(x-a),1024-abs(x-a))**2+min(abs(y-b),1024-abs(y-b))**2>(R+q+10)**2 for a,b,q in pts): pts.append((x,y,R))
        for x,y,R in pts:
            c=r.choice(cs); a=r.random()*6
            def f(X,Y):
                for s in (0,2.2,4.1):
                    p=[(X+math.cos(a+s)*R*k+math.cos(a+s+1.57)*R*w,Y+math.sin(a+s)*R*k+math.sin(a+s+1.57)*R*w) for k,w in ((.6,.0),(1,.22),(1.45,0),(1,-.22))]; d.polygon(p,fill=yp); d.line((X+math.cos(a+s)*R*.6,Y+math.sin(a+s)*R*.6,X+math.cos(a+s)*R*1.38,Y+math.sin(a+s)*R*1.38),fill=ton(yp,-.3),width=1.4)
                cicek(d,X,Y,R*.85,c,'#f7d774' if c!='#f3b84b' else '#8a3b2a',a0=a)
            dongu(d,1024,1024,x,y,f)
        im.filter(ImageFilter.GaussianBlur(.8)).save(D+ad+'.png')
    im,d=yeni(512,512,'#f7f3ea')
    for i,(c,w) in enumerate([('#2f6f78',64),('#f7f3ea',40),('#e2a93b',24),('#f7f3ea',40),('#e2725b',64),('#f7f3ea',40),('#2f6f78',24),('#f7f3ea',40),('#e2a93b',64),('#f7f3ea',40),('#e2725b',24),('#f7f3ea',48)]):
        y=sum([64,40,24,40,64,40,24,40,64,40,24,48][:i]); d.rectangle((0,y,512,y+w),fill=c)
    im.save(D+'cizgili.png')
    im,d=yeni(512,512,'#f4ead8'); [d.rectangle((0,y,512,y+63),fill='#c8332f') for y in range(0,512,128)]; im.save(D+'tente.png')
    for ad,z,p in (('puantiye','#d6404e','#fff6ea'),('puantiye2','#f3e3ef','#8c5bb0')):
        im,d=yeni(512,512,z)
        for i in range(4):
            for j in range(4):
                x,y=i*128+(64 if j%2 else 0)+32,j*128+64; dongu(d,512,512,x,y,lambda X,Y:d.ellipse((X-34,Y-34,X+34,Y+34),fill=p))
        im.save(D+ad+'.png')
    im,d=yeni(512,512,'#e3b063')
    for _ in range(90):
        x,y=r.randrange(512),r.randrange(512); R=r.randint(18,34); a=r.random()*6
        def f(X,Y):
            d.ellipse((X-R*.6,Y-R*.5,X+R*.6,Y+R*.5),fill='#b9793a')
            for k in range(3): A=a+k*2.1; d.arc((X-R,Y-R*.85,X+R,Y+R*.85),math.degrees(A),math.degrees(A)+85,fill='#3a2417',width=9)
        dongu(d,512,512,x,y,f)
    im.save(D+'leopar.png')
    # gingham kırmızı
    a=np.asarray(Image.open('/root/w/tex/gingham_check_diff.jpg').convert('RGB')).copy(); a=a[...,[1,0,0]]; Image.fromarray(np.ascontiguousarray(a)).save(D+'pitikare.png')
    # yağ tenekeleri
    for ad,z,z2,t1,t2,t3 in (('et_yag','#e6b23a','#2d6b45','HALİS MUHLİS','ZEYTİNYAĞI','Sızma değil, dalma!'),('et_peynir','#cfe0ea','#24508a','HASAN AMCA','BEYAZ PEYNİR','İneğin haberi var'),('et_salca','#d8402e','#f4e3c0','BİBER GAZI','SALÇA','Tencere ağlatan')):
        im,d=yeni(512,640,z); d.rounded_rectangle((24,24,488,616),40,outline=z2,width=10); d.ellipse((76,150,436,510),fill=z2); d.ellipse((92,166,420,494),outline=z,width=6)
        orta(d,256,92,t1,fi(50),z2); orta(d,256,300,t2,fi(54 if len(t2)<8 else 42),z if ad!='et_peynir' else '#ffffff'); orta(d,256,360,'5 KG',fi(40),'#fff6e0' if ad!='et_salca' else '#7b1f12'); orta(d,256,566,t3,fi(32),z2)
        for i in range(5): cicek(d,150+i*53,230-abs(i-2)*-9,18,'#fff6e0' if ad!='et_salca' else '#d8402e','#e2a93b')
        im.save(D+ad+'.png')
    im,d=yeni(640,900,'#2f6f78'); d.polygon([(0,0),(640,0),(640,250),(0,420)],fill='#e2a93b'); 
    for _ in range(150):
        x,y,q=r.randrange(640),r.randrange(420,900),r.randrange(8,44)
        if 60<x<580 and any(a-q<y<b+q for a,b in ((445,495),(615,725),(818,862))): continue
        d.ellipse((x-q,y-q,x+q,y+q),fill='#377f88',outline='#cfeaea',width=3); d.arc((x-q*.7,y-q*.7,x+q*.7,y+q*.7),190,260,fill='#ffffff',width=3)
    im2=Image.new('RGBA',(640*S,240*S)); dd=Kalem(ImageDraw.Draw(im2)); orta(dd,320,120,'KÖPÜRÜK',fi(122),'#ffffff',stroke_width=10,stroke_fill='#c23b2e'); im2=im2.rotate(9,resample=3); im.im.paste(im2,(0,150*S),im2)
    orta(d,320,470,'TOZ DETERJAN',fi(48),'#ffffff'); orta(d,320,640,'Teki kaybolan',fi(44),'#fbe7a8'); orta(d,320,700,'çoraptan sorumlu değiliz',fi(38),'#fbe7a8'); orta(d,320,840,'%99 köpük, %1 umut',fi(36),'#ffffff'); im.save(D+'kopuruk.png')
    # forma
    forma()
    # sarı not + ok
    im,d=yeni(256,256,'#f8dc5a'); d.rectangle((0,0,256,34),fill='#edcb45'); d.line((52,140,190,140),fill='#c23b2e',width=22); d.polygon([(168,84),(232,140),(168,196)],fill='#c23b2e'); im.filter(ImageFilter.GaussianBlur(1)).save(D+'ok.png')
    # pencere içi: karanlık oda, tül ışığı
    im,d=yeni(256,320,'#2c2a30'); a=np.zeros((320,256,3)); yy,xx=np.mgrid[0:320,0:256]; g=np.exp(-((xx-170)**2/9000+(yy-90)**2/7000)); a=np.stack([62+150*g,56+110*g,62+60*g],2); Image.fromarray(a.clip(0,255).astype('u1')).save(D+'ic.png')
    # sıva: açık nötr + is lekesi
    rs=np.random.default_rng(1)
    # kedi kürkü tekir
    n=1024; yy,xx=np.mgrid[0:n,0:n]/n; s=.5+.5*np.sin((yy*7+.12*np.sin(xx*12.566)+.06*np.sin(xx*25.13+yy*6.283*2))*6.283); s=np.clip((s-.55)*4,0,1)[...,None]
    fur=rs.normal(0,1,(n,n)); k=np.exp(-np.linspace(-2,2,33)**2); k/=k.sum(); fur=np.apply_along_axis(lambda v:np.convolve(np.r_[v[-16:],v,v[:16]],k,'valid'),0,fur)[...,None]
    c=(1-s)*np.array([226,152,82])+s*np.array([172,92,40])+fur*34; Image.fromarray(c.clip(0,255).astype('u1')).save(D+'kedi.png')
if __name__=='__main__': hepsi()
def ek():
    a=np.asarray(Image.open('/root/w/tex/gingham_check_diff.jpg').convert('RGB')).astype(float); t=((a[...,0]-25)/210).clip(0,1)[...,None]; c=(1-t)*np.array([196,44,48])+t*np.array([250,244,234]); Image.fromarray(c.astype('u1')).save(D+'pitikare.png')
    r=random.Random(5)
    im,d=yeni(1024,1024,'#ffffff')
    for i in range(6):
        for j in range(6):
            x,y=i*170+30,j*170+24; c=r.choice(['#5b7688','#4a5f70','#6d8797','#e9d9a8','#3f5260']); d.rectangle((x-10,y-10,x+110,y+122),fill='#f3efe6'); d.rectangle((x,y,x+100,y+112),fill=c); d.rectangle((x+46,y,x+54,y+112),fill='#f3efe6'); d.rectangle((x-14,y+118,x+114,y+128),fill='#cfc8ba')
            if r.random()<.35: d.rectangle((x,y,x+r.randint(20,45),y+112),fill=r.choice(['#d8c3b0','#c98f7c','#dfe3da']))
            if r.random()<.25: d.rectangle((x+20,y+122,x+80,y+150),fill='#e6e6e2'); d.ellipse((x+26,y+126,x+48,y+147),fill='#8d9396')
    im.save(D+'apt.png')
    # gökyüzü
    W,H=2048,1024; rs=np.random.default_rng(4); yy,xx=np.mgrid[0:H,0:W]; th=(yy/H)*math.pi; ph=xx/W*2*math.pi
    P=np.stack([np.sin(th)*np.cos(ph),np.cos(th),np.sin(th)*np.sin(ph)],-1); up=P[...,1]
    from scipy.ndimage import map_coordinates
    vol=[rs.random((32,32,32)) for _ in range(6)]; u=np.stack([P[...,0]/(up.clip(.0)+.16),P[...,2]/(up.clip(.0)+.16)],-1); f=0;amp=.5;fr=1.1
    for k in range(6): f=f+amp*map_coordinates(vol[k],[(u[...,0]*fr+k*3).ravel(),(u[...,1]*fr).ravel(),np.full(W*H,k*4.)],order=1,mode='grid-wrap').reshape(H,W); amp*=.5; fr*=2.1
    c=np.clip((f-.53)*5,0,1)*np.clip(up*6,0,1); sh=np.clip((f-.62)*4,0,1)
    t=np.clip(up,0,1)[...,None]**.55; sky=(1-t)*np.array([205,228,238])+t*np.array([58,132,205]); sky=np.where(up[...,None]<0,np.array([205,226,235]),sky)
    cl=(255-38*sh)[...,None]*np.array([1,.985,.96]); o=sky*(1-c[...,None])+cl*c[...,None]; Image.fromarray(o.clip(0,255).astype('u1')).save(D+'gok.png')
if __name__=='__main__': ek()
def ek2():
    a=np.asarray(Image.open('/root/w/tex/wool_boucle_diff.jpg').convert('L')).astype(float); 
    n=1024; yy,xx=np.mgrid[0:n,0:n]/2; c=np.zeros((n,n,3))+np.array([200,60,58]); 
    def b(v,p,w): return ((v%256)>=p)&((v%256)<p+w)
    for v in (xx,yy):
        c=np.where(b(v,30,60)[...,None],c*.5+np.array([32,72,84])*.5,c); c=np.where(b(v,150,16)[...,None],c*.4+np.array([240,196,90])*.6,c); c=np.where(b(v,190,10)[...,None],c*.4+np.array([246,236,214])*.6,c)
    tw=(.93+.07*np.sin((xx+yy)*np.pi/2)+.03*np.sin((xx-yy)*np.pi/4))[...,None]; Image.fromarray((c*tw).clip(0,255).astype('u1')).save(D+'wool_ekose.png')
    im,d=yeni(640,104,'#c9a36a'); orta(d,320,52,'AMASYA ELMASI',fi(64),'#7a2f20'); im.save(D+'yazi_kasa.png')
ek2()

def ek3():
    from scipy.ndimage import gaussian_filter as G
    def y(p,b=60):
        a=np.asarray(Image.open(p).convert('L').resize((1024,1024))).astype(float); a=a-G(a,b,mode='wrap'); return np.clip(.5+a/a.std()*.16,0,1)
    a=y('/root/w/tex/concrete_wall_006_diff.jpg',140); b=y('/root/w/tex/metal_plate_02_rough.jpg'); c=y('/root/w/tex/painted_plaster_wall_rough.jpg',200)
    Image.fromarray((np.stack([a,b,c],2)*255).astype('u1')).resize((512,512),Image.LANCZOS).save(D+'kir.webp',quality=88)
    im=Image.open('/root/w/tex/kloofendal_48d_partly_cloudy_puresky.jpg').convert('RGB').resize((3072,1536),Image.LANCZOS); a=255*(np.asarray(im).astype(float)/255)**.62; L_=a.mean(2,keepdims=True); a=L_+(a-L_)*1.45; a[790:]=a[760:770].mean((0,1)); 
    for i in range(760,790): k=(i-760)/30; a[i]=a[i]*(1-k)+a[790]*k
    Image.fromarray(a.clip(0,255).astype('u1')).save(D+'gok.png')
ek3()
