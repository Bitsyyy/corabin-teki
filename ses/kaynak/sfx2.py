import sfx; from sfx import *
R=np.random.default_rng
# soft rubber-band stretch from button to button, very frequent
one('ui_move',[mix(.14,(boing(330+35*i,.12,-.22,i,16),0,.8),(lp(noise(.05,i),1500)*np.exp(-T(.05)/.01),0,.15)) for i in range(4)],.16)
OUT['ui_move']=[lp(x,2600) for x in OUT['ui_move']]
one('ui_select',[mix(.4,(boing(290,.16,.5,1,16),0,.7),(kasik(1),0,.35),(bell(hz(81),.3),.02,.5),(bell(hz(86),.35),.08,.5))],.45)
one('tente',[mix(.6,(boing(98+8*i,.5,.5,i,7),0,1),(cloth(.3,i+210,1300,.06),0,1.3)) for i in range(2)],.65)
def creak(f0,f1,d,seed):
    r=R(seed); o=np.zeros(int(d*SR)); at=0; k=T(.05)
    while at<d-.05:
        u=at/d; f=f0+(f1-f0)*np.sin(np.pi*u); add(o,sum(np.sin(2*np.pi*q*k)*np.exp(-k/.007)*a for q,a in [(f*7,1),(f*11.3,.6),(f*17.1,.35)]),at,np.sin(np.pi*u)**.5*r.uniform(.6,1)); at+=1/f*r.uniform(.93,1.07)
    return o
one('yay',[mix(1.,(creak(70+14*i,150+20*i,.42,i+220),0,1),(boing(185+20*i,.5,.1,i,17),.2,.4),*[(np.sin(2*np.pi*q*T(.6))*np.exp(-T(.6)/.15),.2,.07) for q in (1130+40*i,1810,2590)]) for i in R3],.55)
one('cekmece_kay',[mix(1.1,(bp(noise(1.,230+i),180,900)*np.sin(np.pi*T(1.)**.7)**.7*(1+.4*np.sin(2*np.pi*23*T(1.))),0,1.2),(creak(38,60,.9,i+231),.05,.3)) for i in range(2)],.5)
def wood(f,s): t=T(.4); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t/d) for k,a,d in [(1,1,.06),(1.72,.6,.045),(2.9,.35,.03),(4.6,.2,.015)])+.5*lp(noise(.4,s),1500)*np.exp(-t/.012)
one('cekmece_kapan',[mix(.6,(wood(118+9*i,i),0,1),(wood(170,i+5),.055,.35),(dum(i,62),0,.6)) for i in range(2)],.75)
def beep(f,d): t=T(d); return (np.sin(2*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.02)
one('robot_bip',[mix(.5,(beep(1046,.09),0,.6),(beep(1568,.14),.13,.6)),mix(.5,(beep(1568,.09),0,.6),(beep(1175,.09),.12,.6),(beep(784,.2),.24,.6))],.3)
one('robot_carp',[mix(.4,(wood(210+30*i,i+240),0,.8),(lp(noise(.2,i),900)*np.exp(-T(.2)/.03),0,.6)) for i in range(2)],.6)
# partner / code / error for menu
one('error',[mix(.4,(boing(150,.16,-.15,1,10),0,1),(boing(120,.22,-.2,2,9),.14,1))],.4)
one('peg',[mix(.16,(kasik(20+i),0,1),(kasik(30+i),.03,.7),(blop(700,.04,.3),0,.2)) for i in R3],.5)
# object loops
D=9.5; t=T(D)
o=.05*bp(noise(D,250),300,1200); r=R(251); at=.2
while at<D-.6:
    d=r.uniform(.12,.3); u=T(d)/d; add(o,lp(hp(noise(d,int(at*999)),160),r.uniform(900,2600))*np.sin(np.pi*u)**2,at,r.uniform(.4,1.3)); at+=r.uniform(.12,.6)
loop('bez',o,.45)
o=np.zeros(len(t))
for k in range(5): 
    tt=T(.35); f=1500+260*np.sin(np.pi*tt/.35)+60*np.sin(2*np.pi*31*tt); add(o,(osc(f)+.4*osc(f*2.01))*np.sin(np.pi*tt/.35)**.7*(.7+.3*np.sin(2*np.pi*47*tt)),k*1.8+.3,.5); add(o,creak(50,80,.4,260+k),k*1.8+.75,.35)
loop('makara',o,.25)
h=sum(np.sin(2*np.pi*50*k*t+k)*a for k,a in [(1,.3),(2,.6),(3,.2),(4,.25),(6,.1)])
o=.35*h+.7*lp(noise(D,261),700)
for k in range(5): add(o,mix(.2,(blop(1000+90*k,.05,1.1),0,1)),k*1.8+.4,.5)
loop('klima',o,.35)
o=np.zeros(len(t)); br=1.58
for k in range(6):
    for j,(f,g) in enumerate([(25.5,1),(23.5,.7)]):
        d=.72; tt=T(d); p=(np.sin(2*np.pi*f*tt)>.55)*1.; add(o,bp(lp(noise(d,262+k*2+j),900)*(p+.12),70,650)*np.sin(np.pi*tt/d)**.5,k*br+j*.79,g)
loop('kedi',lp(o,800),.4)
o=np.zeros(len(t))
for k in range(5): add(o,creak(30+4*k,55,.9,270+k),k*1.8+.2,.9); add(o,lp(creak(22,34,.6,280+k),900),k*1.8+1.1,.8)
loop('sepet',o,.35)
f=212*(1+.006*slow(D,290,1.5)); ph=2*np.pi*np.cumsum(f)/SR; br_=(1+.35*np.sin(2*np.pi*7.3*t))
loop('robot',.28*sum(np.sin(k*ph+k)/k for k in range(1,9))+.12*np.sin(9.5*ph)+.55*bp(noise(D,291),500,2400)+.4*hp(noise(D,292),2500)*br_*.5,.5)
o=.12*hp(noise(D,293),2500)*(1+.5*slow(D,294,2))+.5*bubbles(D,14,295,(300,900)); loop('termofor',o,.3)
o=.8*lp(noise(D,296),480)*(1+.3*slow(D,297))+.08*bp(noise(D,298),1500,3000)
for k in range(4): tt=T(.5); add(o,sum(np.sin(2*np.pi*q*tt)*np.exp(-tt/.12)*a for q,a in [(870,.5),(1490,.4),(2310,.2)]),k*2.2+.7+.3*(k%2),.35)
loop('kalorifer',o,.4)
roll=1+.35*np.sin(2*np.pi*(2.2*t+.4*np.sin(t))); loop('misket',(.7*bp(noise(D,299),500,1400)+.25*bp(noise(D,300),2500,4500))*roll+.15*np.sin(2*np.pi*95*t)*roll,.35)
o=.02*noise(D,301); r=R(302)
for k in range(13): add(o,mix(.2,(blop(r.uniform(800,1500),.05,1.1),0,1),(blop(r.uniform(1500,2200),.03,.6),.06,.3)),k*.7+r.uniform(0,.2),r.uniform(.4,1))
loop('vazo',reverb(o,.5,.3).mean(1)[:len(t)],.3)
o=np.zeros(int(8*SR)); tk=T(.06)
for k in range(16): add(o,sum(np.sin(2*np.pi*q*(1 if k%2 else .84)*tk)*np.exp(-tk/s)*a for q,a,s in [(2400,1,.006),(3900,.6,.004),(900,.5,.01)]),k*.5+.02,1)
LOOPS['saat']=norm(o,.3)
o=np.zeros(len(t)); r=R(303); at=.1
while at<D-.7:
    base=r.uniform(3000,4300)
    for j in range(r.integers(2,6)): d=r.uniform(.05,.09); tt=T(d); add(o,osc(base*(1+r.choice([-.25,.25])*tt/d))*np.sin(np.pi*tt/d),at,r.uniform(.3,1)); at+=r.uniform(.09,.16)
    at+=r.uniform(.3,1.2)
loop('kuslar',reverb(o,.9,.35).mean(1)[:len(t)],.22)
# music box quoting the theme in D major, 12 s
bx=[81,None,81,83,81,None,79,78,76,None,78,None,74,None,None,None,78,None,78,79,81,None,79,78,76,None,73,None,74,None,None,None]
D4=len(bx)*.32; o=np.zeros(int((D4+2)*SR))
for i,m in enumerate(bx):
    if m: add(o,bell(hz(m),1.6),i*.32+(.012 if i%3 else 0),.6)
    if i%4==0: add(o,bell(hz([62,69,64,69,62,67,57,62][i//4]),1.6),i*.32,.35)
b=o[:int(D4*SR)].copy(); tl=o[int(D4*SR):]; b[:len(tl)]+=tl; LOOPS['muzik_kutusu']=norm(b,.35)
os.makedirs('wav',exist_ok=True); man={'sfx':{},'loops':{}}
for k,v in OUT.items():
    man['sfx'][k]=[]
    for i,x in enumerate(v): fn=f'{k}_{i+1}' if len(v)>1 else k; sf.write(f'wav/{fn}.wav',x,SR); man['sfx'][k].append(fn)
for k,x in LOOPS.items(): sf.write(f'wav/loop_{k}.wav',x,SR); man['loops'][k]=f'loop_{k}'; 
json.dump(man,open('sfx.json','w'))
bad=[k for k,v in OUT.items() for x in v if np.isnan(x).any() or np.abs(x).max()>.95 or np.abs(x).max()<.05]
print(len(OUT),len(LOOPS),'bad',bad)
for k,x in LOOPS.items():
    j=np.abs(x[0]-x[-1]).max(); s=np.abs(np.diff(x,axis=0)).max(); r1=[20*np.log10(np.sqrt((c**2).mean())+1e-9) for c in np.array_split(x,8)]
    print(f'{k:16s} seam {j:.3f} maxstep {s:.3f} rms8 {min(r1):.0f}..{max(r1):.0f}')
