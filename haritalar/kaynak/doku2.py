from doku import *
def kapak(ad,z,z2,t,alt,yaz,sem=None,W=520,H=720):
    im,d=yeni(W,H,z); d.rectangle((26,26,W-26,H-26),outline=z2,width=8); y=130
    for i,s in enumerate(t): orta(d,W/2,y+i*84,s,fi(min(78,int(560/len(s)*1.25))),z2)
    y0=y+len(t)*84+90
    if sem=='corap':
        for dx,a in ((-90,1),(90,-1)): d.line([(W/2+dx,y0-80),(W/2+dx,y0+50),(W/2+dx+a*50,y0+90)],fill=z2,width=54,joint='curve'); d.rectangle((W/2+dx-30,y0-96,W/2+dx+30,y0-66),fill=yaz)
    if sem=='balta': d.line([(W/2-90,y0+90),(W/2+70,y0-80)],fill=z2,width=20); d.pieslice((W/2-10,y0-130,W/2+140,y0+20),200,20,fill=yaz)
    if sem=='goz': 
        for dx in (-70,70): d.ellipse((W/2+dx-56,y0-56,W/2+dx+56,y0+56),fill='#fff6e0'); d.ellipse((W/2+dx-14,y0-20,W/2+dx+26,y0+20),fill='#1b1a1c')
    orta(d,W/2,H-110,alt,fi(32),yaz); im.save(D+ad+'.png')
def sirt(ad,z,z2,t):
    im,d=yeni(900,130,z); d.rectangle((0,16,900,26),fill=z2); d.rectangle((0,104,900,114),fill=z2); orta(d,450,65,t,fi(min(62,int(900/len(t)*1.35))),z2); im.save(D+ad+'.png')
def hepsi2():
    kapak('kt_ceza','#7a2f3a','#f1d9a0',['ÇORAP','VE CEZA'],'Teksiyoruf Tekinski','#f0b84a','balta'); sirt('ks_ceza','#7a2f3a','#f1d9a0','ÇORAP VE CEZA')
    kapak('kt_ans','#2f6f78','#f6e7c4',['KAYIP','TEKLER','ANSİKLOPEDİSİ'],'Cilt 1 (2. cilt kayıp)','#f0b84a','corap'); sirt('ks_ans','#2f6f78','#f6e7c4','KAYIP TEKLER ANSİKLOPEDİSİ 1')
    kapak('kt_kara','#e2a93b','#5a2a1c',['YATAK','ALTINDAN','NOTLAR'],'Ayak kokulu baskı','#7a2f1c','goz'); sirt('ks_kara','#e2a93b','#5a2a1c','YATAK ALTINDAN NOTLAR')
    sirt('ks_su','#4d7c57','#f6e7c4','BİR TEK ÇORABIN HATIRALARI')
    for h,c in zip('ÇORAP',('#d8432f','#2f7f8a','#e2a93b','#5f8f4f','#8c5bb0')):
        im,d=yeni(256,256,'#ecd3a3'); d.rounded_rectangle((14,14,242,242),26,outline=c,width=14); orta(d,128,126,h,fi(170),c); im.save(D+'kup_%s.png'%{'Ç':'c','O':'o','R':'r','A':'a','P':'p'}[h])
    # kurabiye kutusu kapağı
    im,d=yeni(1024,1024,'#1f4a8c'); d.ellipse((20,20,1004,1004),fill='#24559e'); 
    for r_ in (480,452): d.ellipse((512-r_,512-r_,512+r_,512+r_),outline='#e9c46a',width=8)
    for i in range(24): a=i*math.pi/12; x,y=512+math.cos(a)*405,512+math.sin(a)*405; cicek(d,x,y,26,'#e9c46a','#24559e',5,a)
    orta(d,512,300,'HAKİKİ',fi(64),'#f6e7c4'); orta(d,512,400,'KURABİYE',fi(118),'#ffffff'); orta(d,512,500,'(içinde iğne iplik var)',fi(50),'#e9c46a')
    for i,x in enumerate((370,512,654)): d.ellipse((x-62,570,x+62,694),fill='#d79a4c'); d.ellipse((x-30,602,x+30,662),outline='#b87a35',width=10) if i!=1 else [d.ellipse((x+a-8,632+b-8,x+a+8,632+b+8),fill='#5a2f1c') for a,b in ((-26,-18),(16,-30),(28,12),(-8,20))]
    orta(d,512,780,'Net 454 g düğme',fi(50),'#f6e7c4'); im.save(D+'kurabiye.png')
    im,d=yeni(1024,160,'#24559e'); d.rectangle((0,8,1024,18),fill='#e9c46a'); d.rectangle((0,142,1024,152),fill='#e9c46a')
    for i in range(8): x=64+i*128; cicek(d,x,80,30,'#e9c46a','#24559e'); d.line((x+40,80,x+88,80),fill='#e9c46a',width=6)
    im.save(D+'kurabiye_yan.png')
    im,d=yeni(640,300,'#f4efe2'); d.rectangle((0,0,640,84),fill='#d8432f'); orta(d,320,42,'ADIMSAN AYAKKABI',fi(52),'#fff'); orta(d,320,150,'No: 43   Renk: Belki siyah',fi(36),'#33302c'); orta(d,320,200,'Teki kutuda, öteki sahada',fi(34),'#33302c'); [d.rectangle((60+i*9,232,60+i*9+(i*7%5)+2,284),fill='#222') for i in range(58)]; im.save(D+'adimsan.png')
    im,d=yeni(1024,1024,'#2c2f36'); d.ellipse((8,8,1016,1016),fill='#eceae4'); d.ellipse((50,50,974,974),fill='#f6f4ee'); d.ellipse((330,120,694,484),fill='#2c2f36'); d.ellipse((370,160,654,444),fill='#3b4049'); d.ellipse((470,260,554,344),fill='#ff5a3c')
    orta(d,512,620,'SÜPÜR-X',fi(120),'#2c2f36'); orta(d,512,710,'3000',fi(70),'#e2725b'); orta(d,512,800,'"Her çorap bir gün emilir."',fi(40),'#6d6f74'); im.save(D+'supurx.png')
    # kilim
    im,d=yeni(1024,1024,'#a8342e'); C=['#f1dfb8','#1f3f56','#e2a93b','#2f6f58']
    for j in range(4):
        for i in range(4):
            x,y=i*256+128,j*256+128
            for k,(r_,c) in enumerate(((120,C[(i+j)%4]),(96,'#a8342e'),(76,C[(i+j+1)%4]),(48,C[(i+j+2)%4]),(22,'#a8342e'))):
                p=[]; st=6
                for q in range(4):
                    for s in range(st): u=s/st; v=(s+1)/st; f=[(u,1-u),(1-u,-u),(-u,-(1-u)),(-(1-u),u)][q]; g=[(v,1-u),(1-u,-v),(-v,-(1-u)),(-(1-u),v)][q]; p+=[(x+f[0]*r_,y+f[1]*r_),(x+g[0]*r_,y+g[1]*r_)]
                d.polygon(p,fill=c)
    a=np.asarray(im.kucuk()).astype(float); yy,xx=np.mgrid[0:2048,0:2048].astype(float); rs=np.random.default_rng(3)
    ar=np.abs(np.sin(np.pi*xx/16))**.5; at=np.abs(np.sin(np.pi*(yy/8+(np.floor(xx/16)%2)*.5)))**.6; abr=rs.normal(0,.05,(256,1)).repeat(8,0); a*=((.74+.26*at)*(.86+.14*ar)*(1+abr)*(1+rs.normal(0,.03,(2048,2048))))[...,None]; Image.fromarray(a.clip(0,255).astype('u1')).save(D+'kilim.png')
    # duvar kağıdı
    im,d=yeni(512,512,'#e9cfae'); 
    for i in range(0,512,64): d.rectangle((i,0,i+31,512),fill='#e3c4a0')
    for x,y in ((144,128),(400,384)):
        for k in range(3): a=k*2.09-1.57; d.ellipse((x+math.cos(a)*34-13,y+math.sin(a)*34-13,x+math.cos(a)*34+13,y+math.sin(a)*34+13),fill='#8fa888')
        cicek(d,x,y,28,'#c9705a','#f3dc9f')
    for x,y in ((400,128),(144,384)):
        d.line([(x,y+34),(x-4,y),(x+3,y-30)],fill='#8fa888',width=3,joint='curve')
        for k,(dx,dy) in enumerate(((-15,14),(13,4),(-12,-10),(10,-20))): d.ellipse((x+dx-9,y+dy-5,x+dx+9,y+dy+5),fill='#8fa888')
        cicek(d,x+3,y-34,13,'#d99a72','#f3dc9f')
    for i in range(0,512,64): d.line((i,0,i,512),fill='#d9b892',width=1.2); d.line((i+32,0,i+32,512),fill='#d9b892',width=1.2)
    im.save(D+'duvarkagidi.png')
    im,d=yeni(400,560,'#fbf6ea'); d.rounded_rectangle((6,6,394,554),30,outline='#333',width=5); orta(d,60,70,'Ç',fi(80),'#c8332f'); orta(d,340,490,'Ç',fi(80),'#c8332f'); d.line([(200,150),(200,330),(270,390)],fill='#c8332f',width=86,joint='curve'); d.rectangle((150,130,250,170),fill='#1f3f56'); im.save(D+'kart.png')
    # tablo: iki çorap portresi
    im,d=yeni(640,800,'#6f8f7a'); d.ellipse((60,80,580,760),fill='#8fae92')
    for x,c,s in ((230,'#d8655a',1),(420,'#e2a93b',-1)):
        d.line([(x,210),(x,520),(x+s*70,600)],fill=c,width=130,joint='curve'); d.rounded_rectangle((x-76,170,x+76,240),20,fill='#f6efe2')
        for e in (-28,28): d.ellipse((x+e-22,300,x+e+22,344),fill='#fff'); d.ellipse((x+e-9,314,x+e+9,334),fill='#222')
        d.arc((x-34,340,x+34,392),20,160,fill='#5a2a1c',width=8)
    im.save(D+'tablo.png')
    im,d=yeni(512,512,'#f6f0df'); d.ellipse((6,6,506,506),fill='#f6f0df',outline='#c9b27a',width=8)
    for i in range(12): a=i*math.pi/6-math.pi/2; orta(d,256+math.cos(a)*196,256+math.sin(a)*196,str(i or 12),fi(58),'#3a2a22')
    orta(d,256,340,'TİKTAK & OĞLU',fi(26),'#a8342e'); im.save(D+'saat.png')
def dantel():
    im,d=yeni(1400,1000,'#f7f0e2'); g='#d9cbb2'; k='#b9a88c'; w='#fffaf0'
    d.rectangle((26,26,1374,974),outline=g,width=5); d.rectangle((150,150,1250,850),outline=g,width=5)
    for i in range(28): 
        for y in (88,912): x=52+i*48; d.ellipse((x-19,y-32,x+19,y+32),fill=w,outline=g,width=4); [d.ellipse((x+a-5,y+b-5,x+a+5,y+b+5),fill=k) for a,b in ((0,-15),(0,0),(0,15))]
    for i in range(15):
        for x in (88,1312): y=164+i*48; d.ellipse((x-32,y-19,x+32,y+19),fill=w,outline=g,width=4); [d.ellipse((x+a-5,y-5,x+a+5,y+5),fill=k) for a in (-15,0,15)]
    for x,y,R in ((700,500,230),(330,330,110),(1070,330,110),(330,670,110),(1070,670,110)):
        for q,n in ((1,16),(.7,12),(.42,8)):
            for i in range(n): a=i*2*math.pi/n; X,Y=x+math.cos(a)*R*q,y+math.sin(a)*R*q; e=R*q*2.6/n; d.ellipse((X-e,Y-e,X+e,Y+e),fill=w,outline=g,width=3.5); d.ellipse((X-e*.32,Y-e*.32,X+e*.32,Y+e*.32),fill=k)
        cicek(d,x,y,R*.24,'#fffaf0','#d9b27a',8)
    for j in range(18):
        for i in range(27): 
            x,y=170+i*40.5,170+j*39
            if all((x-a)**2+(y-b)**2>(r_*1.25)**2 for a,b,r_ in ((700,500,230),(330,330,110),(1070,330,110),(330,670,110),(1070,670,110))): d.ellipse((x-4,y-4,x+4,y+4),fill=k)
    im.save(D+'dantel.png')
def gokler():
    for ad,ust,alt,gece in (('gunbatimi',(112,120,170),(255,176,104),0),('gece',(14,20,48),(58,66,112),1)):
        W,H=1024,1024; yy=np.linspace(0,1,H)[:,None,None]; a=np.array(ust)*(1-yy**1.4)+np.array(alt)*yy**1.4; a=np.repeat(a,W,1); im=Image.fromarray(a.clip(0,255).astype('u1')); d=ImageDraw.Draw(im); r=random.Random(9)
        if gece:
            for _ in range(170): x,y=r.randrange(W),r.randrange(640); q=r.choice([1,1,2,3]); d.ellipse((x-q,y-q,x+q,y+q),fill='#fff6dc')
            gl=Image.new('RGB',(W,H)); dd=ImageDraw.Draw(gl); dd.ellipse((560,120,860,420),fill='#6f7fb0'); gl=gl.filter(ImageFilter.GaussianBlur(60)); im=Image.fromarray(np.clip(np.asarray(im).astype(int)+np.asarray(gl),0,255).astype('u1')); d=ImageDraw.Draw(im); d.ellipse((630,190,790,350),fill='#fdf3d6'); [d.ellipse((x-q,y-q,x+q,y+q),fill='#eadfba') for x,y,q in ((680,240,18),(735,290,24),(740,225,10),(672,300,11))]
        else:
            for y,c in ((420,'#ffd2a0'),(520,'#ffbe86'),(610,'#f79a6a')):
                for _ in range(9): x=r.randrange(W); w=r.randint(90,240); d.ellipse((x-w,y-r.randint(14,40),x+w,y+16),fill=c)
            im=im.filter(ImageFilter.GaussianBlur(9)); d=ImageDraw.Draw(im); d.ellipse((430,560,570,700),fill='#fff0c4')
        for k,(b,c) in enumerate(((730,(150,104,104) if not gece else (34,40,72)),(820,(104,70,82) if not gece else (22,26,50)),(900,(66,48,64) if not gece else (12,15,32)))):
            x=0
            while x<W:
                w=r.randint(50,120); h=b-r.randint(0,110); d.rectangle((x,h,x+w,H),fill=c); 
                if r.random()<.5: d.polygon([(x-4,h),(x+w+4,h),(x+w/2,h-26)],fill=c)
                for wy in range(h+14,H-20,26):
                    for wx in range(x+8,x+w-12,20):
                        if r.random()<(.4 if gece else .16): d.rectangle((wx,wy,wx+9,wy+13),fill=r.choice(['#ffd98a','#ffc46a','#fff0c0']))
                x+=w+r.randint(0,14)
            if k==0: 
                for mx in (250,): d.pieslice((mx-70,650,mx+70,790),180,360,fill=c); d.rectangle((mx-75,718,mx+75,H),fill=c); [d.polygon([(mx+q-6,H),(mx+q-6,600),(mx+q,570),(mx+q+6,600),(mx+q+6,H)],fill=c) for q in (-105,105)]
        im.save(D+ad+'.png')
    for ad,z,t1,t2,c in (('et_parfum','#f4dfe2','AYAK N°5','eau de çorap','#7a2f4a'),('et_nafta','#dfeee6','NAFTALİN','Güve bey giremez','#2f6b52'),('et_pudra','#f6e7c4','PUDRA','ŞEKERİ','#c8643f')):
        im,d=yeni(400,260,z); d.rectangle((12,12,388,248),outline=c,width=6); orta(d,200,105,t1,fi(58),c); orta(d,200,180,t2,fi(34),c); im.save(D+ad+'.png')
    im,d=yeni(1024,220,'#f6efe2'); d.rectangle((8,8,1016,212),outline='#c8332f',width=8); orta(d,512,88,'ÇORAP SARAYI',fi(96),'#c8332f'); orta(d,512,170,'Tekler çift olur, çiftler ev olur',fi(38),'#2f6f78'); im.save(D+'saray.png')
if __name__=='__main__': hepsi2(); gokler(); dantel()
