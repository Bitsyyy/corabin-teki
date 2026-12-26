"""Yakın çekim yüzey ayrıntıları: döşenebilir gri yükseklik haritaları (tamamı kendi üretimimiz).
sablon.js bunları açılışta normal + değer dokusuna çevirir ve nesnenin konumundan üç yönlü kaplar; UV gerekmez.
Ayrıca UV'li hazırlanan dokular: karo (mozaik), hasır, halat -> tex/"""
import numpy as np, math, random, sys
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter as G
from scipy.spatial import cKDTree
N=1024; D='/root/w/detay/'; T='/root/w/tex/'; rs=np.random.default_rng(7)
fx=np.fft.fftfreq(N)[None,:]; fy=np.fft.fftfreq(N)[:,None]; FR=np.hypot(fx,fy); FR[0,0]=1
def bant(l0,l1,n=None,sx=1,sy=1):
    """dalga boyu l0..l1 piksel arası gürültü, std=1"""
    f=np.hypot(fx*sx,fy*sy); f[0,0]=1; m=np.exp(-((np.log(1/f)-np.log(math.sqrt(l0*l1)))/(np.log(l1/l0)/2+.15))**2); m[0,0]=0
    a=np.fft.ifft2(np.fft.fft2(rs.normal(size=(N,N)))*m).real; return a/a.std()
def cizgi(n,l0,l1,w=1,egri=0,aci=None,s=2,ton=(90,255)):
    """rastgele ince çizgiler / lifler, kenardan sarar -> 0..1"""
    r=random.Random(n+l1); im=Image.new('L',(N*s,N*s)); d=ImageDraw.Draw(im)
    for _ in range(n):
        x,y=r.random()*N,r.random()*N; L=r.uniform(l0,l1); a=(r.gauss(*aci) if aci else r.random()*6.283); c=r.randint(*ton); k=r.gauss(0,egri); p=[]
        for q in range(7): p.append((x,y)); x+=math.cos(a)*L/6; y+=math.sin(a)*L/6; a+=k
        for ox in (-N,0,N):
            for oy in (-N,0,N):
                if any(-9<X+ox<N+9 and -9<Y+oy<N+9 for X,Y in p): d.line([((X+ox)*s,(Y+oy)*s) for X,Y in p],fill=c,width=max(1,round(w*s)))
    return np.asarray(im.resize((N,N),Image.BOX),float)/255
def voro(n,k=2,ser=1):
    p=np.random.default_rng(ser).random((n,2))*N; q=np.concatenate([p+[a,b] for a in(-N,0,N) for b in(-N,0,N)]); yy,xx=np.mgrid[0:N,0:N]
    d,i=cKDTree(q).query(np.stack([xx.ravel(),yy.ravel()],1),k=k,workers=-1); return d.reshape(N,N,k),(i%n).reshape(N,N,k)
def yaz(ad,h,k=3.2):
    h=h-h.mean(); h=h/h.std(); Image.fromarray(((np.tanh(h/k)*.5+.5)*255+.5).clip(0,255).astype('u1')).save(D+ad+'.webp',quality=88,method=6)
def hepsi():
    yy,xx=np.mgrid[0:N,0:N].astype(float)
    # sert yüzeyler
    yaz('plastik',bant(5,11)*.45+bant(60,240)*.22-cizgi(150,60,420,1,.05)*2.6-cizgi(500,12,60,1)*1.6,4.5)
    yaz('boya',bant(14,34)*.6+bant(4,8)*.35+bant(120,420)*.22-cizgi(60,40,240,1.4,.06)*2.4-3.2*np.clip(bant(16,60)-3.0,0,.5),4.5)
    yaz('metal',bant(3,6)*.3+bant(80,320)*.25-cizgi(2600,30,220,.8,.01)*1.5+cizgi(1800,20,160,.8,.01)*1.2,4)
    yaz('seramik',bant(90,300)*.45+bant(3,6)*.3-2.6*np.clip(bant(5,9)-3.0,0,.7)-cizgi(26,60,260,.8,.03)*1.3,4)
    yaz('kaucuk',bant(5,10)*.9+bant(60,220)*.4-cizgi(120,20,130,1,.1)*1.5,4)
    d,_=voro(900); yaz('deri',np.minimum((d[...,1]-d[...,0])/9,1)*1.6+bant(5,12)*.35+bant(90,300)*.35,3.5)
    # kağıtlar
    lif=cizgi(5200,14,60,1,.12); yaz('kagit',lif*2.2-cizgi(3000,10,46,1,.12)*1.6+bant(3,6)*.5+bant(60,240)*.2,3.6)
    yaz('karton',lif*1.8-cizgi(2600,10,50,1.2,.12)*2+bant(3,7)*.7+np.sin(xx/N*2*np.pi*40)*.75+bant(90,320)*.5,3.6)
    # taş, sıva, toprak
    yaz('siva',bant(4,8)*.8+bant(14,40)*.8+bant(80,260)*.6-3*np.clip(bant(9,16)-2.4,0,.8),3.5)
    yaz('tas',bant(3,6)*.9+bant(10,22)*.5+bant(80,300)*.5-2.5*np.clip(bant(6,12)-2.6,0,.8),3.8)
    # kumaşlar
    def ince(n,g=.35): a=np.interp(np.arange(N)/N*n,np.arange(n),1+rs.normal(0,g*.35,n)); return a
    n=64; X=xx/N*n; Y=yy/N*n; wob=bant(60,200)*.05; X=X+wob; Y=Y+wob.T; ta=ince(n)[None,:]; tb=ince(n)[:,None]
    pa=np.abs(np.sin(np.pi*X))**.7; pb=np.abs(np.sin(np.pi*Y))**.7; ust=np.sin(np.pi*Y)*np.where(np.floor(X)%2>0,1,-1); alt=np.sin(np.pi*X)*np.where(np.floor(Y)%2>0,1,-1)
    A=pa*(.62+.38*ust)*ta; B=pb*(.62-.38*alt)*tb; yaz('bez',np.maximum(A,B)*4+bant(2.5,5)*.35+bant(80,300)*.25+cizgi(500,10,40,1,.2)*1.0,3.2)
    n=32; X=xx/N*n; Y=yy/N*n*1.25; u=X%1; s=Y+np.abs(u-.5)*1.5; leg=np.abs(np.sin(2*np.pi*u))**.6; yaz('orgu',leg*(.55+.45*np.abs(np.sin(np.pi*s))**.6)*4+cizgi(3000,8,30,1,.2)*.9+bant(2.5,5)*.3,3.2)
    yaz('havlu',np.abs(bant(9,17))*1.5+bant(4,7)*.5+cizgi(5000,8,20,2,.5)*2.2+bant(90,300)*.3,3.2)
    yaz('tuy',cizgi(15000,24,80,1.3,.05,(0,.35),ton=(60,255))*3.2-cizgi(9000,24,80,1.2,.05,(0,.4))*2.4+bant(40,120)*.5,3.2)
    # yaprak damarı
    d,_=voro(260,2,3); e,_=voro(3600,2,4); yaz('yaprak',np.minimum((d[...,1]-d[...,0])/16,1)*1.3+np.minimum((e[...,1]-e[...,0])/6,1)*.7+bant(60,200)*.4,3.5)
    tex()
def nor(h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k; n=np.stack([-dx,dy,np.ones_like(h)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); return Image.fromarray(((n*.5+.5)*255).astype('u1'))
def tex():
    global N,fx,fy
    # mozaik karo: 2x2 karo, 2048, krem çimentoda taş kırıkları
    M_=2048; r=np.random.default_rng(12); yy,xx=np.mgrid[0:M_,0:M_]; P=np.stack([xx.ravel(),yy.ravel()],1).astype(float)
    kum=np.array([214,200,178]); col=np.zeros((M_,M_,3))+kum; h=np.zeros((M_,M_)); rug=np.full((M_,M_),.62)
    ton=np.array([[238,230,214],[196,170,140],[164,104,78],[120,96,84],[222,196,152],[206,186,172],[150,128,112],[184,132,100],[108,110,104]]); ag=np.array([.24,.17,.09,.08,.13,.14,.07,.05,.03])
    for n,dar in ((9000,.20),(2300,.30),(620,.36)):
        p=r.random((n,2))*M_; q=np.concatenate([p+[a,b] for a in(-M_,0,M_) for b in(-M_,0,M_)]); wx=G(r.normal(size=(M_,M_)),7,mode='wrap'); wy=G(r.normal(size=(M_,M_)),7,mode='wrap'); wx*=5/wx.std(); wy*=5/wy.std()
        dd,i=cKDTree(q).query(P+np.stack([wx.ravel(),wy.ravel()],1),k=2,workers=-1); i=(i[:,0]%n).reshape(M_,M_); f=((dd[:,1]-dd[:,0])).reshape(M_,M_); ort=M_/math.sqrt(n); var=r.random(n)<(.62 if n>3000 else .5); m=np.clip((f-ort*dar)/2.2,0,1)*var[i]
        c=ton[r.choice(9,n,p=ag)]*(1+r.normal(0,.05,(n,1))); col=col*(1-m[...,None])+c[i]*m[...,None]; rug=rug*(1-m)+.3*m
    g=G(r.normal(size=(M_,M_)),1.1,mode='wrap'); col*=1+(g/g.std()*.022)[...,None]
    k=np.minimum(np.abs((xx%1024)-0),1024-(xx%1024)); k=np.minimum(k,np.minimum(yy%1024,1024-(yy%1024))); der=np.clip((7-k)/3,0,1); col=col*(1-der[...,None])+np.array([140,126,110])*der[...,None]; rug=rug*(1-der)+.9*der; kt=np.array([[1,.95],[.965,1.03]])[(yy//1024),(xx//1024)]; col*=kt[...,None]
    h=-np.clip((10-k)/7,0,1)*3+g/g.std()*.03; Image.fromarray(col.clip(0,255).astype('u1')).save(T+'karo_diff.jpg',quality=94); nor(h,.5).save(T+'karo_nor_gl.jpg',quality=94); Image.fromarray((rug*255).clip(0,255).astype('u1')).save(T+'karo_rough.jpg',quality=92)
    # hasır teli: boyuna lifler (v boyunca)
    a=bant(3,9,sy=18)*.8+bant(20,60,sy=22)*.7; v=np.tanh(a/2.4); c=np.array([222,186,128])*(1+v[...,None]*.2)*(1+bant(60,300)[...,None]*.05); Image.fromarray(c.clip(0,255).astype('u1')).save(T+'hasir_diff.jpg',quality=93); nor(a,.55).save(T+'hasir_nor_gl.jpg',quality=93); Image.fromarray(((.72-v*.12)*255).astype('u1')).save(T+'hasir_rough.jpg',quality=90)
    # halat: üç bükümlü ip
    yy,xx=np.mgrid[0:N,0:N].astype(float); q=(xx/N*3+yy/N*3)%1; b=np.abs(np.sin(np.pi*q))**.55; q2=(xx/N*18-yy/N*6)%1; lf=np.abs(np.sin(np.pi*q2)); hh=b*8+lf*1.1+bant(4,9)*.35; c=np.array([240,230,208])*(.52+.42*b+.1*lf)[...,None]*(1+bant(3,8)[...,None]*.03); Image.fromarray(c.clip(0,255).astype('u1')).save(T+'halat_diff.jpg',quality=93); nor(hh,1.6).save(T+'halat_nor_gl.jpg',quality=93)
if __name__=='__main__': hepsi()
