from dsp import *
from perc import kasik,tambur,dum
import json
OUT={}; LOOPS={}
def norm(x,pk): return x*(pk/np.abs(x).max())
def fade(x,a=.002,b=.02):
    n,m=int(a*SR),int(b*SR); x=x.copy(); w=np.ones(len(x)); w[:n]=np.linspace(0,1,n); w[-m:]*=np.linspace(1,0,m)
    return x*(w if x.ndim==1 else w[:,None])
def one(name,vars,pk=.7):
    OUT[name]=[fade(norm(v,pk)) for v in vars]
def swoosh(d,f0,f1,seed,peak=.35,q=.6):
    """noise through a moving band, built by crossfading fixed bands"""
    t=T(d); n=noise(d,seed); u=t/d; fc=np.log(f0)+(np.log(f1)-np.log(f0))*u; c=np.linspace(np.log(min(f0,f1))-.3,np.log(max(f0,f1))+.3,9); w=c[1]-c[0]+1e-9
    y=sum(bp(n,np.exp(k)*(1-q/2),np.exp(k)*(1+q/2))*np.exp(-((fc-k)/w)**2) for k in c)
    return y*np.where(u<peak,(u/peak)**1.6,((1-u)/(1-peak))**1.8)
def cloth(d,seed,cut=1800,dec=.03):
    t=T(d); return lp(hp(noise(d,seed),180),cut)*env(t,.003,dec)
def blop(f,d=.09,up=.9): t=T(d); return osc(f*(1+up*(t/d)**1.5))*np.sin(np.pi*np.minimum(1,t/d))**.6
def mix(d,*p):
    o=np.zeros(int(d*SR))
    for x,at,g in p: add(o,x,at,g)
    return o
def bubbles(d,rate,seed,f=(350,1400)):
    r=np.random.default_rng(seed); o=np.zeros(int(d*SR))
    for _ in range(int(rate*d)): add(o,blop(np.exp(r.uniform(*np.log(f))),r.uniform(.02,.07),r.uniform(.3,1.2)),r.uniform(0,d*.95),r.uniform(.1,.6))
    return o
def boing(f,d,bend,seed,wob=9):
    t=T(d); fr=f*(1+bend*np.exp(-t/.09)+.10*np.sin(2*np.pi*wob*t)*np.exp(-t/.18))
    y=sum(osc(fr*k)*a*np.exp(-t/(d*.32/k**.5)) for k,a in [(1,1),(2.01,.5),(3.03,.3),(4.9,.14)])
    return sat(y*np.minimum(1,t/.002),1.5)
def voice(p,form,d,seed,breath=.12):
    """tiny woollen creature: p = pitch points, form = list of (f1,f2) points"""
    t=T(d); u=np.linspace(0,1,len(t)); f=np.interp(u,np.linspace(0,1,len(p)),p)*(1+.018*np.sin(2*np.pi*11*t))
    ph=2*np.pi*np.cumsum(f)/SR; g=sum(np.sin(k*ph)/k**1.1 for k in range(1,18)); g=g+breath*noise(d,seed)*2
    y=np.zeros_like(t); m=len(form)
    for i,(a,b) in enumerate(form):
        w=np.clip(1-np.abs(u*(m-1)-i),0,1) if m>1 else 1
        y+=w*(bp(g,a*.85,a*1.17,1)+.7*bp(g,b*.88,b*1.13,1)+.12*bp(g,3300,4300,1))
    return lp(y,6500)*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.05)
def bell(f,d,v=1): t=T(d); return v*sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t/(d*q)) for k,a,q in [(1,1,.3),(3.93,.3,.1),(9.2,.1,.04)])
R3=range(3)
one('jump',[mix(.3,(swoosh(.22,400,1500,i),0,.8),(cloth(.1,i+5),0,.6),(boing(190+12*i,.2,.5,i,14),.0,.28)) for i in R3],.45)
one('land_soft',[mix(.22,(cloth(.2,i+10,1100,.03),0,1.2),(dum(i,85)*1,0,.35)) for i in R3],.45)
one('land_hard',[mix(.45,(cloth(.4,i+20,1600,.05),0,1.6),(dum(i,66),0,1.),(boing(120,.3,.4,i,11),.02,.2)) for i in R3],.75)
one('land_wet',[mix(.6,(cloth(.4,i+30,900,.07),0,1.8),(dum(i,60),0,.9),(swoosh(.25,1800,500,i+4,.08),.01,1.1),(bubbles(.4,45,i+31),.05,.5)) for i in R3],.75)
one('step_dry',[mix(.12,(cloth(.1,i+40,2300-200*i,.014),0,1),(dum(i,110),0,.12)) for i in range(5)],.22)
one('step_wet',[mix(.25,(cloth(.12,i+50,1100,.03),0,1),(swoosh(.12,900,2200,i+50,.3),.02,.7),(blop(420+60*i,.06),.05,.35)) for i in range(5)],.35)
one('grab',[mix(.2,(cloth(.1,i+60,3800,.012),0,1.2),(kasik(i),0,.5),(boing(260+20*i,.15,-.2,i,18),.01,.35)) for i in R3],.5)
one('release',[mix(.2,(cloth(.12,i+70,3000,.02),0,.8),(blop(500+40*i,.07,.8),.005,.7)) for i in R3],.4)
one('launch_dry',[mix(.95,(boing(150+10*i,.6,1.3,i,10),0,.8),(swoosh(.8,350,3200,i+80,.18),.02,1.6),(cloth(.1,i,3000,.02),0,.9)) for i in R3],.8)
one('launch_wet',[mix(.95,(boing(82+5*i,.7,.9,i,6),0,1.),(swoosh(.7,250,900,i+90,.15),.02,1.6),(bubbles(.6,60,i+91),.08,.7),(cloth(.2,i+92,800,.06),0,1.2)) for i in R3],.8)
one('twang',[boing(210+25*i,.55,.35,i,13) for i in R3],.5)
one('get_wet',[mix(1.,(swoosh(.5,2600,350,i+100,.1),0,1.8),(bubbles(.9,70,i+101),.05,.8),(blop(210,.2,-.5),.02,.7)) for i in range(2)],.7)
one('get_dry',[mix(1.,(swoosh(.7,500,5200,i+110,.6),0,1.2),*[(bell(hz(74+k),.5),.28+.07*j,.22) for j,k in enumerate((0,4,7,12))],(cloth(.1,i,2600,.03),.3,1)) for i in range(2)],.55)
one('splash',[mix(1.3,(swoosh(.9,3500,600,i+120,.06),0,2),(dum(i,58),0,.8),(bubbles(1.2,90,i+121,(250,1800)),.08,.9)) for i in range(2)],.8)
one('drip',[mix(.2,(blop(900+260*i,.05,1.1),0,1),(blop(1500+200*i,.03,.6),.055,.3)) for i in range(4)],.3)
def notes(ms,gap,d=.8,fn=bell,tail=.9): return mix(gap*len(ms)+tail,*[(fn(hz(m),d),gap*i,.6) for i,m in enumerate(ms)])
# melodic cues all quote the theme's A-A-B-A cell in D
one('checkpoint',[reverb(notes([81,81,83,86],.10),.9,.25)],.6)
one('unlock',[reverb(notes([74,78,81,83,86,90],.075),1.4,.3)],.6)
one('fall_out',[mix(1.1,(osc(np.geomspace(900,140,int(.95*SR)))*np.linspace(1,.2,int(.95*SR))*(1+.25*np.sin(2*np.pi*9*T(.95))),0,.6),(cloth(.12,130,900,.04),.96,2),(dum(1,62),.96,.9))],.55)
one('respawn',[mix(.8,(swoosh(.45,300,2500,140,.8),0,1),(blop(430,.12,1),.42,1),(notes([74,81],.08,.4),.45,.5))],.55)
one('vacuum_suck',[mix(1.1,(swoosh(1.,300,2600,150+i,.8,.35),0,2),(osc(np.geomspace(160,620,int(1.*SR)))*np.linspace(0,1,int(1.*SR))**2,0,.25)) for i in range(2)],.7)
one('vacuum_caught',[mix(1.3,(swoosh(.35,500,4000,160,.9,.35),0,2),(blop(170,.16,1.4),.33,1.6),(cloth(.1,3,2500,.03),.34,2),*[(cloth(.06,170+k,1300,.015)+dum(k,120)[:int(.06*SR)]*.4,.5+.09*k,.9-.13*k) for k in range(6)])],.8)
V={'sock_happy':[([420,640,560],[(500,1200),(850,1500)],.24),([480,520,760],[(400,2000),(700,1700)],.28),([560,720,560,820],[(450,1100),(800,1600),(450,1900)],.36)],
 'sock_scared':[([760,980,900,700],[(700,1500),(850,1400)],.45),([620,1050,1000],[(500,1000),(800,1500)],.38),([900,820,950,760,600],[(400,2200),(700,1600)],.5)],
 'sock_effort':[([300,340,290],[(400,900),(500,1100)],.32),([270,360,380],[(350,1900),(450,1500)],.38),([330,300,350,280],[(450,1000)],.42)]}
for n,vs in V.items(): one(n,[mix(d+.05,(voice(p,f,d,i),0,1),(cloth(d,i,2200,.08),0,.06)) for i,(p,f,d) in enumerate(vs)],.5)
one('ui_move',[mix(.09,(kasik(3),0,1),(blop(620,.05,.2),0,.4))],.28)
one('ui_select',[mix(.4,(kasik(1),0,.7),(bell(hz(81),.3),0,.6),(bell(hz(86),.35),.06,.6))],.45)
one('ui_back',[mix(.35,(bell(hz(81),.25),0,.5),(bell(hz(74),.3),.06,.6))],.4)
one('ui_open',[mix(.5,(swoosh(.3,400,2400,180,.5),0,.9),(cloth(.1,9,2500,.03),.22,.8))],.4)
one('countdown',[mix(.3,(kasik(5),0,1),(bell(hz(74),.28),0,.6)),mix(.8,(bell(hz(86),.8),0,.7),(bell(hz(90),.8),0,.4),(kasik(6),0,1))],.5)
# loops -----------------------------------------------------------------
def loop(name,x,pk,xf=.5):
    k=int(xf*SR); a=np.linspace(0,1,k); a=a if x.ndim==1 else a[:,None]
    y=x[:-k].copy(); y[:k]=y[:k]*np.sqrt(a)+x[-k:]*np.sqrt(1-a); LOOPS[name]=norm(y,pk)
def slow(d,seed,f=.5): y=lp(noise(d+8,seed),f)[8*SR:]; return y/np.abs(y).max()
D=6.5; t=T(D)
r=np.random.default_rng(3); st=np.zeros(len(t)); at=0
while at<D-.1:   # stick-slip creak
    add(st,(np.sin(2*np.pi*620*T(.03))+.6*np.sin(2*np.pi*1130*T(.03))+.5*np.sin(2*np.pi*240*T(.03)))*np.exp(-T(.03)/.006),at,r.uniform(.4,1)); at+=r.uniform(.016,.03)
loop('elastic_stretch',st+.12*bp(noise(D,4),300,1400)+.25*osc(150*(1+.02*slow(D,5)))+.12*osc(301*(1+.02*slow(D,5))),.4)
n=noise(D,6); loop('dryer',lp(n,900)*1.1+.5*bp(n,1500,3200)*(1+.3*slow(D,7))+.25*osc(np.full(len(t),118.))+.12*osc(np.full(len(t),236.))+.05*osc(np.full(len(t),1180.)),.5)
f=104*(1+.012*slow(D,8,1.2)); ph=2*np.pi*np.cumsum(f)/SR
motor=sum(np.sin(k*ph+k*k)/k**.8 for k in range(1,15)); whine=np.sin(17*ph)+.5*np.sin(23*ph)+.3*np.sin(34*ph)
n=noise(D,9); loop('vacuum',sat(.35*motor+.16*whine+.5*bp(n,350,1100)+.35*bp(n,2200,5200)*(1+.3*slow(D,10,2)),1.2),.6)
D2=8.; w=np.zeros(int((D2+.5)*SR)); per=1.
n=noise(D2+.5,11); tt=T(D2+.5); w+=.35*lp(n,160)*2+.18*np.sin(2*np.pi*50*tt)+.1*np.sin(2*np.pi*100*tt)
for i in range(9):
    add(w,tambur(i),i*per+.1,.55); add(w,swoosh(.7,500,1300,190+i%8,.5),i*per+.25,.5); add(w,bubbles(.8,22,200+i%8),i*per+.15,.35)
loop('washer',w,.5)
D3=10.5; n1,n2=noise(D3,12),noise(D3,13); g1,g2=.6+.4*slow(D3,14,.35),.5+.5*slow(D3,15,.5)
def wd(n,a,b): return bp(n,180,520)*a*1.2+bp(n,600,1100)*b*.7+.06*hp(n,3000)*b
loop('wind',np.stack([wd(n1,g1,g2),wd(.6*n2+.4*n1,g2,g1)],1),.45,1.)
n=noise(D,16); loop('water',.4*bp(n,700,3800)*(1+.2*slow(D,17,3))+.9*bubbles(D,75,18,(300,1600)),.45)
n=noise(D3,19); hum=.12*np.sin(2*np.pi*50*T(D3))+.06*np.sin(2*np.pi*150*T(D3))
loop('room',np.stack([lp(n,260)+hum,lp(noise(D3,20),260)+hum],1),.16,1.)
if __name__=='__main__':
    man={'sfx':{},'loops':{}}; os.makedirs('wav',exist_ok=True)
    for k,v in OUT.items():
        man['sfx'][k]=[]
        for i,x in enumerate(v): fn=f'{k}_{i+1}' if len(v)>1 else k; sf.write(f'wav/{fn}.wav',x,SR); man['sfx'][k].append(fn)
    for k,x in LOOPS.items(): sf.write(f'wav/loop_{k}.wav',x,SR); man['loops'][k]=f'loop_{k}'
    json.dump(man,open('sfx.json','w'))
    for k,v in list(OUT.items())+[('~'+k,[x]) for k,x in LOOPS.items()]:
        x=v[0]; m=x if x.ndim==1 else x.mean(1); S=np.abs(np.fft.rfft(m)); fq=np.fft.rfftfreq(len(m),1/SR)
        print(f"{k:16s} n={len(v)} {len(x)/SR:5.2f}s peak {np.abs(x).max():.2f} rms {20*np.log10(np.sqrt((x**2).mean())+1e-9):6.1f} centroid {(S*fq).sum()/S.sum():6.0f} nan {np.isnan(x).any()}")
