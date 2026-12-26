"""Corabin Teki score. One theme ("Cift"): the left sock calls, the right sock answers; they only play together at the end."""
import sys; from dsp import *; from perc import KIT
CH={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'maj7':(0,4,7,11),'dim':(0,3,6),'5':(0,7,12)}
def chord(c):
    r=c[0]+(c[1] if len(c)>1 and c[1] in '#b' else ''); return midi(r+'3'),CH[c[len(r):]]
def mel(s,U):
    """'A4:2 R:1 | ...' -> (pos,dur,midi); every bar must hold U units"""
    o=[]; p=0
    for b in s.split('|'):
        q=0
        for w in b.split():
            n,d=w.split(':'); d=float(d)
            if n!='R': o.append((p+q,d,midi(n)))
            q+=d
        assert abs(q-U)<1e-6,(b,q,U); p+=U
    return o,p
class Track:
    def __init__(s,name,unit,U,bars,swing=0):
        s.n,s.u,s.U,s.bars,s.sw=name,unit,U,bars,swing; s.len=bars*U*unit; s.tail=3.; s.parts=[]; s.pc=np.zeros((int((s.len+s.tail)*SR),2)); s.r=np.random.default_rng(len(name)*7+bars)
    def t(s,p):
        f=p%2
        return (p+(s.sw*(f if f<=1 else 2-f)))*s.u
    def ins(s,prog,ev,vol,pn,vel=84,leg=.93,rev=.2,hum=.007,lo=None,shape=True,orn=False):
        ns=[]
        for i,(p,d,m) in enumerate(ev):
            v=vel+(8 if p%s.U==0 else 0)+(s.r.integers(-6,7) if shape else 0); st=s.t(p)+s.r.normal(0,hum)
            if orn and d>=2 and i%3==0: ns+=[(st-.055,.05,m+1,v-22)]
            ns.append((st,max(.05,(s.t(p+d)-s.t(p))*leg),m,v))
        s.parts.append((prog,ns,vol,pn,rev,lo))
    def saz(s,ev,vol,pn,trem=False):
        b=np.zeros((len(s.pc),2))
        for i,(p,d,m) in enumerate(ev):
            n=int(d*2) if trem and d>=1 else 1
            for k in range(n): add(b,pan(saz(hz(m),min(1.6,d*s.u+.5),.9 if k==0 else .5+.1*(k%2),i*7+k),pn),s.t(p)+k*s.u/2+s.r.normal(0,.004),vol)
        s.pc+=reverb(b,.9,.12)[:len(b)]
    def drums(s,pats,bars,vol=1.,div=1,room=.08):
        """pats: {pan: 'D.T.'} each char is 1/div of a unit; upper-case dots rest"""
        b=np.zeros((len(s.pc),2))
        for bar in bars:
            for (pn,g),pt in pats.items():
                pt=pt.replace(' ',''); assert len(pt)==s.U*div,(pt,len(pt))
                for i,c in enumerate(pt):
                    if c in KIT: add(b,pan(KIT[c](int(s.r.integers(0,5))),pn),s.t(bar*s.U+i/div)+s.r.normal(0,.003),vol*g*(1 if i==0 else s.r.uniform(.78,.95)))
        s.pc+=reverb(b,.5,room)[:len(b)]
    def render(s,suffix='',target=-19.):
        from concurrent.futures import ThreadPoolExecutor
        tot=s.len+s.tail
        with ThreadPoolExecutor(4) as ex: rs=list(ex.map(lambda a:fluid(a[1][0],a[1][1],tot,f'{s.n}{suffix}{a[0]}'),enumerate(s.parts)))
        out=s.pc.copy()
        for x,(pr,ns,vol,pn,rev,lo) in zip(rs,s.parts):
            m=x.mean(1); act=np.sqrt((m**2).mean()+1e-12)*np.sqrt(tot/max(1,sum(n[1] for n in ns)*.8)) if ns else 1
            y=pan(m,pn)+.25*(x-m[:,None]); y*=vol*.1/max(act,1e-6)
            y=hp(y,lo or 90,1); out+=pad(reverb(y,1.5,rev),len(out))
        n=int(s.len*SR); y=out[:n].copy(); tl=out[n:]; y[:len(tl)]+=tl    # tail wraps onto the start: seamless loop
        return y
def master(y,target):
    import pyloudnorm as pl
    y=hp(np.concatenate([y[-SR:],y]),32)[SR:]; m=pl.Meter(SR)
    for _ in range(3):
        y=y*10**((target-m.integrated_loudness(y))/20); k=.6; a=np.abs(y); y=np.where(a>k,np.sign(y)*(k+(.89-k)*np.tanh((a-k)/(.89-k))),y)
    return y
def shift(ev,b,U,tr=0): return [(p+b*U,d,m+tr) for p,d,m in ev]
def cut(ev,a,b): return [e for e in ev if a<=e[0]<b]
def comp(tr,chs,start,hits,oct=0,inv=True):
    """hits: list of (pos,dur) per bar -> chord notes in close position"""
    o=[]
    for i,c in enumerate(chs):
        half=c.split('/')
        for p,d in hits:
            r,iv=chord(half[min(len(half)-1,int(p/tr.U*len(half)))])
            for k in iv[:4]:
                m=r+k+oct
                while inv and m>69+oct: m-=12
                while inv and m<57+oct: m+=12
                o.append(((start+i)*tr.U+p,d,m))
    return o
def bass(tr,chs,start,hits,base=36):
    o=[]
    for i,c in enumerate(chs):
        half=c.split('/')
        for p,d,k in hits:
            r,iv=chord(half[min(len(half)-1,int(p/tr.U*len(half)))]); r=(r-base)%12+base
            o.append(((start+i)*tr.U+p,d,r+(iv[2] if k==5 else iv[1] if k==3 else 12 if k==8 else 0)))
    return o
def chase(tr,chs,step=.5,davul='V..C..',div=1):
    """vacuum layer: follows the same chords, sits on top of the calm track"""
    c=Track(tr.n,tr.u,tr.U,tr.bars,tr.sw); lo=[];st=[];br=[]
    for b,ch in enumerate(chs):
        for i in np.arange(0,tr.U,step):
            r,iv=chord(ch.split('/')[0] if i<tr.U/2 else ch.split('/')[-1]); r=(r-38)%12+38; k=int(i/step)
            lo.append((b*tr.U+i,step,r+(0 if k%4!=3 else 1)))
            st.append((b*tr.U+i,step,r+24+[0,iv[2],iv[1],iv[2]][k%4]))
        r=(chord(ch.split('/')[0])[0]-50)%12+50
        if b%2==1: br+=[(b*tr.U+tr.U-2,.8,r+1),(b*tr.U+tr.U-1,.9,r)]
        if b%8==7: br+=[(b*tr.U+i*.5,.45,r+12+i) for i in range(4)]
    c.ins(48,lo,.8,-.1,92,.6,.1,lo=110); c.ins(45,st,1.1,.35,88,.7,.15); c.ins(57,br,.9,-.3,96,.7,.25); c.ins(58,[(p,d,m-12) for p,d,m in br],.6,.2,96,.7,.2)
    c.drums({(0,.9):davul},range(tr.bars),.26,div)
    # motor drone that slides with the root
    f=np.concatenate([np.full(int(tr.U*tr.u*SR),hz((chord(h.split('/')[0])[0]-38)%12+38)) for h in chs]); f=pad(f,len(c.pc)); f[f==0]=f[f>0][-1]
    f=sosfiltfilt(butter(1,3,fs=SR,output='sos'),f); ph=2*np.pi*np.cumsum(f*(1+.01*np.sin(2*np.pi*5.3*np.arange(len(f))/SR)))/SR
    m=sum(np.sin(k*ph)/k**.9 for k in range(1,12)); m=hp(lp(m,1800),130)*.045
    n=int(c.len*SR); k=4410; m[:k]*=np.linspace(0,1,k); m[n-k:n]*=np.linspace(1,0,k); m[n:]=0
    c.pc+=np.stack([m,np.roll(m,300)],1); return c
CL,FL,ACC,PIZ,BAS,HARP,MB,CEL,BSN,OB,GT,MAR,STR,WH,PIC,SHA,TUB,HRN,TRB,BCL,VIB,ORG=71,73,21,45,32,46,10,8,70,68,24,12,48,78,72,111,58,60,57,71,11,20

def laundry():
    T9=Track('laundry',60/236,9,64); U=9
    A,_=mel('A4:2 A4:1 Bb4:1 A4:2 G4:1 F#4:1 G4:1|A4:2 F#4:2 D4:2 D4:3|F#4:2 F#4:1 G4:1 F#4:2 Eb4:1 D4:1 Eb4:1|F#4:2 Eb4:2 D4:2 D4:3|A4:2 A4:1 Bb4:1 C5:2 Bb4:1 A4:1 G4:1|Bb4:2 A4:2 G4:2 F#4:3|G4:1 A4:1 G4:1 F#4:1 Eb4:1 F#4:1 G4:1 F#4:1 Eb4:1|D4:2 D4:2 D4:5',U)
    B,_=mel('D5:3 C5:1 Bb4:2 A4:1 Bb4:1 C5:1|D5:2 D5:2 D5:2 D5:3|C5:3 Bb4:1 A4:2 G4:1 A4:1 Bb4:1|C5:2 C5:2 C5:2 C5:3|Bb4:3 A4:1 G4:2 F#4:1 G4:1 A4:1|Bb4:2 A4:2 G4:2 F#4:3|Eb4:1 F#4:1 G4:1 A4:1 Bb4:1 C5:1 Bb4:1 A4:1 G4:1|A4:2 A4:2 A4:5',U)
    C,_=mel('D4:1 D4:1 Eb4:1 D4:1 F#4:1 D4:1 G4:1 F#4:1 Eb4:1|D4:1 D4:1 A4:1 D4:1 Bb4:1 D4:1 A4:1 G4:1 F#4:1|G4:1 G4:1 A4:1 G4:1 Bb4:1 G4:1 C5:1 Bb4:1 A4:1|Bb4:1 A4:1 G4:1 F#4:1 G4:1 A4:1 F#4:3',U); C=C+shift(C,4,U)
    cA='D D D/Cm D Cm Gm/D Cm D'.split(); cB='Gm Gm F F Gm Gm/D Cm D'.split(); cC='D D Gm D D D Gm D'.split()
    form=['A','A2','B','A2','C','C2','B','A3']; chs=sum([{'A':cA,'B':cB,'C':cC}[f[0]] for f in form],[])
    cl=[];ac=[];sz=[];mar=[];fl=[]
    for i,f in enumerate(form):
        b=i*8
        if f[0]=='A':
            cl+=shift(cut(A,0,18)+cut(A,36,72),b,U); ac+=shift(cut(A,18,36)+cut(A,54,72),b,U)
            if f!='A': sz+=shift(A,b,U)
            if f=='A3': fl+=shift(A,b,U,12)
        elif f=='B': cl+=shift(cut(B,0,18)+cut(B,54,72),b,U); ac+=shift(cut(B,18,72),b,U,0); fl+=shift(cut(B,36,72),b,U,12); 
        else:
            sz+=shift(C,b,U); mar+=shift([e for e in C if e[0]%2==0],b,U,12)
            if f=='C2': cl+=shift(cut(C,36,72),b,U); ac+=shift(cut(C,0,36),b,U,-12)
    T9.ins(CL,cl,1.05,-.4,88,.9,.2,orn=True); T9.ins(ACC,ac,.85,.4,84,.88,.18,orn=True); T9.ins(PIC,fl,.35,.15,70,.7,.3); T9.ins(MAR,mar,.6,.5,78,.8,.2)
    T9.saz(sz,.34,.15,True)
    T9.ins(PIZ,comp(T9,chs,0,[(2,.6),(4,.6),(6,.6),(8,.6)]),.55,.25,72,.6,.2); T9.ins(BAS,bass(T9,chs,0,[(0,1.8,1),(4,1.6,5),(6,1,1),(8,.9,5)]),1.,0,92,.85,.06,lo=40)
    full=[b for b in range(64) if not 32<=b<36 ]
    T9.drums({(-.15,.75):'D.T.D.TKT',(.3,.35):'S.SSS.SSS'},full,.42); T9.drums({(-.15,.5):'.K.K.K.K.'},range(16,64),.3)
    T9.drums({(-.5,.9):'W........',(.55,.5):'....M..M.'},range(64),.42); T9.drums({(-.15,.8):'D.TKTKTTT'},range(7,64,8),.42)
    return T9,chs,chase(T9,chs,1,'V.CCV.CVC')

def clothesline():
    U=6; X=Track('clothesline',60/290,U,80)
    A,_=mel('D5:3 D5:2 E5:1|D5:3 B4:3|C#5:3 B4:2 A4:1|G4:6|B4:3 B4:2 C5:1|B4:3 A4:3|G4:2 A4:1 F#4:3|G4:6',U)
    A2,_=mel('D5:3 D5:2 E5:1|G5:3 D5:3|E5:3 D5:2 B4:1|C5:6|B4:2 C5:1 D5:2 B4:1|A4:3 E4:3|F#4:2 G4:1 A4:2 F#4:1|G4:6',U)
    B,_=mel('E5:5 F#5:1|G5:3 E5:3|D5:5 B4:1|D5:6|C5:5 D5:1|E5:3 C5:3|A4:2 B4:1 C5:2 D5:1|D5:6',U)
    W,_=mel('E4:1 F#4:1 G4:1 B4:1 G4:1 F#4:1|E4:1 G4:1 B4:1 E5:1 B4:1 G4:1|C4:1 E4:1 G4:1 C5:1 G4:1 E4:1|D4:1 F#4:1 A4:1 D5:1 A4:1 F#4:1',U); W=W+shift(W,4,U)
    ca='G G A7 G Em7 Am D7 G'.split(); ca2='G Em7 C C G Am D7 G'.split(); cb='C C G G Am Am D7 D7'.split(); cw='Em Em C D Em Em C D'.split()
    form=['A','A2','B','A2','I','A','B','W','W2','A2']; chs=sum([{'A':ca,'A2':ca2,'B':cb,'W':cw,'W2':cw,'I':ca2}[f] for f in form],[])
    fl=[];wh=[];ob=[];hp_=[];st=[]
    for i,f in enumerate(form):
        b=i*8; M={'A':A,'A2':A2,'B':B}.get(f)
        if f=='I': wh+=shift(cut(A2,0,24),b,U,0); 
        elif M: fl+=shift(cut(M,0,24),b,U); wh+=shift(cut(M,24,48) if i not in (6,9) else M,b,U,0 if i!=9 else 0)
        if i in (3,6,9): ob+=[(p,d,m-12) for p,d,m in shift(cut(M,24,48),b,U)]
        if f[0]=='W': hp_+=shift(W,b,U,12); ob+=shift([(0,9,64),(9,3,67),(12,6,64),(18,6,66),(24,9,71),(33,3,69),(36,6,67),(42,6,66)],b,U)
        if f=='W2': fl+=shift([(0,3,83),(3,3,86),(6,6,88),(12,3,84),(15,3,88),(18,6,86),(24,3,83),(27,3,86),(30,6,91),(36,6,88),(42,6,90)],b,U,0)
    for b,c in enumerate(chs):
        r,iv=chord(c); n=[r-12 if r-12>=40 else r]+[r+k for k in iv[:3]]+[r+12]
        X_=[n[0],n[1],n[3],n[4],n[3],n[2]]; st+=[(b*U+i,1.6,m) for i,m in enumerate(X_)]
        if b%4==3: hp_+=[(b*U+i*.5,1.5,r+12*(i//3)+iv[i%3]+12) for i in range(6)]
    X.ins(FL,fl,.95,-.35,84,.96,.32,orn=True); X.ins(WH,wh,.55,.35,74,.95,.32); X.ins(OB,ob,.5,.1,74,.96,.28)
    X.ins(GT,st,.8,.2,76,1.1,.15); X.ins(HARP,hp_,.5,-.4,70,1.2,.3)
    X.ins(STR,comp(X,chs,0,[(0,5.9)]),.5,0,58,1.,.35); X.ins(PIZ,comp(X,chs,0,[(3,.6),(5,.6)]),.35,-.25,66,.6,.2)
    X.ins(BAS,bass(X,chs,0,[(0,2.7,1),(3,2.4,5)]),.8,0,84,.9,.06,lo=40)
    X.drums({(.4,.8):'h.hhhh',(-.45,.45):'..M..M'},range(8,80),.34); X.drums({(-.1,.55):'D..T.K'},range(8,80),.36); X.drums({(-.1,.7):'D.TDTT'},range(56,72),.34)
    return X,chs,chase(X,chs,1,'V.CV.C')

def underbed():
    U=8; X=Track('underbed',60/232,U,52,.16)   # swung eighths
    A,_=mel('D3:1 R:1 F3:1 R:1 A3:1 R:1 G#3:2|A3:1 Bb3:1 A3:1 R:1 F3:1 R:3|D3:1 R:1 F3:1 R:1 A3:1 R:1 C4:2|Bb3:1 A3:1 G3:1 R:1 E3:1 R:3|G3:1 R:1 Bb3:1 R:1 D4:1 R:1 C#4:2|D4:1 C4:1 Bb3:1 R:1 G3:1 R:3|A3:1 G3:1 F3:1 E3:1 Eb3:1 R:1 C#3:1 R:1|D3:1 R:1 D3:1 R:5',U)
    B,_=mel('A5:2 A5:1 Bb5:1 A5:2 G5:1 F5:1|E5:2 F5:1 E5:1 D5:4|F5:2 F5:1 G5:1 F5:2 E5:1 D5:1|C#5:2 D5:1 E5:1 A4:4|D5:2 E5:1 F5:1 G5:2 F5:1 E5:1|F5:2 A5:2 G#5:4|A5:1 G5:1 F5:1 E5:1 Eb5:2 C#5:2|D5:8',U)
    ca='Dm Dm Dm Gm Gm Gm A7 Dm'.split(); cb='Dm Dm Bb A7 Gm Dm/E7 Eb/A7 Dm'.split(); ci='Dm Dm Eb Dm'.split()
    form=[('i',ci),('A',ca),('A2',ca),('B',cb),('i2',ci),('i3',ci),('A3',ca),('B2',cb)]; chs=sum([c for _,c in form],[])
    bs=[];pz=[];ce=[];cl=[];vb=[];b=0
    for f,c in form:
        if f[0]=='A':
            bs+=shift(cut(A,0,32)+cut(A,48,64),b,U); pz+=shift(cut(A,32,64),b,U,12)
            if f!='A': cl+=shift([e for e in A],b,U,12)
            if f=='A3': ce+=shift(cut(A,16,32)+cut(A,48,64),b,U,36)
        elif f[0]=='B': ce+=shift(B,b,U); vb+=shift(cut(B,32,64),b,U,-12); cl+=shift([(8,6,57),(24,6,61),(40,3,62),(44,4,64),(56,8,62)],b,U)
        elif f!='i': ce+=shift([(4,1,86),(5,1,87),(6,2,81),(20,1,87),(21,1,86),(22,2,82),(28,1,81),(29,1,80),(30,2,81)],b,U); bs+=shift([(8,1,38),(10,1,39),(12,2,38),(24,1,45),(26,1,44),(28,2,38)],b,U)
        b+=len(c)
    X.ins(BSN,bs,1.,-.35,90,.7,.22); X.ins(PIZ,pz,.8,.35,88,.6,.25); X.ins(CL,cl,.6,.3,74,.8,.25); X.ins(CEL,ce,.62,.1,76,1.1,.4); X.ins(VIB,vb,.4,-.3,66,1.1,.35)
    X.ins(BAS,bass(X,chs,0,[(0,1.5,1),(2,1.5,5),(4,1.5,1),(6,1.5,5)],33),1.,0,90,.7,.08,lo=38)
    X.ins(PIZ,comp(X,chs,0,[(3,.5),(7,.5)]),.4,.2,66,.6,.25); X.ins(STR,comp(X,chs,0,[(0,7.9)],0),.3,0,48,1.,.45)
    X.drums({(-.4,.6):'S..S..S.',(.4,.5):'..n...n.',(0,.5):'b.bbb.bb'},range(4,52),.38,1,.2); X.drums({(-.5,.5):'M.....M.'},range(0,52,2),.3,1,.3); X.drums({(0,.5):'D....D..'},range(12,52),.36,1,.12)
    return X,chs,chase(X,chs,1,'V.CCV.CV')

def drawer():
    U=8; X=Track('drawer',60/244,U,56)
    A,_=mel('A4:2 A4:1 B4:1 A4:2 G4:1 F#4:1|E4:2 F#4:2 D4:4|F#4:2 F#4:1 G4:1 A4:2 G4:1 F#4:1|E4:2 C#4:2 D4:4|A4:2 A4:1 B4:1 D5:2 C#5:1 B4:1|A4:2 F#4:2 G4:4|G4:1 A4:1 B4:1 A4:1 G4:2 E4:2|D4:2 D4:2 D4:4',U)
    H,_=mel('A4:2 A4:1 Bb4:1 A4:2 G4:1 F#4:1|G4:1 F#4:1 Eb4:2 D4:4|F#4:1 G4:1 A4:1 Bb4:1 A4:2 G4:1 F#4:1|Eb4:2 F#4:2 D4:4|D5:2 C5:1 Bb4:1 A4:2 Bb4:1 C5:1|Bb4:2 A4:2 G4:4|F#4:1 G4:1 A4:1 G4:1 F#4:2 Eb4:2|D4:2 D4:2 D4:4',U)
    B,_=mel('F#5:3 E5:1 D5:4|E5:2 D5:1 C#5:1 B4:4|D5:3 C#5:1 B4:2 A4:2|A4:8|B4:3 C#5:1 D5:4|C#5:2 B4:1 A4:1 F#4:4|G4:2 A4:2 B4:2 C#5:2|D5:8',U)
    ca='D Em/D D A7/D D/G D/G Em/A7 D'.split(); ch='D Cm/D D Cm/D D Gm D/Cm D'.split(); cb='D Bm D/G A G Bm Em/A7 D'.split()
    form=['Q','Q2','B0','H','H2','A','B']; chs=ca+ca+cb+ch+ch+ca+cb
    mb=[];cl=[];ac=[];st=[];tr=[];sz=[];fl=[]
    for i,f in enumerate(form):
        b=i*8
        if f=='Q': mb+=shift(A,b,U,12); cl+=shift([(28,4,62),(56,8,62)],b,U)
        if f=='Q2': cl+=shift(cut(A,0,16)+cut(A,32,48),b,U); ac+=shift(cut(A,16,32)+cut(A,48,64),b,U); mb+=shift(cut(A,16,32)+cut(A,48,64),b,U,12)
        if f=='B0': st+=shift(B,b,U); mb+=shift([e for e in B if e[1]>=2],b,U,12); ac+=shift(cut(B,32,64),b,U,-12)
        if f=='H': cl+=shift(cut(H,0,16)+cut(H,32,64),b,U); ac+=shift(cut(H,16,32)+cut(H,48,64),b,U); sz+=shift(H,b,U)
        if f=='H2': cl+=shift(H,b,U,12); ac+=shift(H,b,U); sz+=shift(H,b,U); st+=shift(cut(H,32,64),b,U,12); tr+=shift([(12,4,50),(28,4,50),(44,4,55),(56,2,50),(58,2,50),(60,4,50)],b,U)
        if f=='A': cl+=shift(A,b,U,12); ac+=shift(A,b,U,3*0); st+=shift(A,b,U,12); sz+=shift(A,b,U); tr+=shift([(p,d,m-12) for p,d,m in A if d>=2],b,U)
        if f=='B': st+=shift(B,b,U); cl+=shift(B,b,U); fl+=shift(B,b,U,12); ac+=shift(B,b,U,-12); tr+=shift([(0,4,57),(4,4,54),(8,4,54),(16,4,57),(20,4,55),(24,8,57),(32,4,55),(36,4,59),(40,8,54),(48,4,55),(52,4,57),(56,8,57)],b,U)
    X.ins(MB,mb,.8,.1,78,1.2,.38); X.ins(CL,cl,.85,-.4,86,.92,.22,orn=True); X.ins(ACC,ac,.85,.4,86,.92,.2); X.ins(STR,st,.9,0,92,1.,.32); X.ins(HRN,tr,.6,-.15,90,.95,.3); X.ins(PIC,fl,.35,.2,74,.9,.3); X.saz(sz,.32,.15,True)
    X.ins(STR,comp(X,chs[:24],0,[(0,7.9)]),.38,0,52,1.,.4); X.ins(GT,comp(X,chs[8:],8,[(2,.8),(3,.5),(6,.8),(7,.5)]),.45,.3,70,.7,.15); X.ins(HARP,bass(X,chs[:16],0,[(0,3,1),(2,3,5),(4,3,8),(6,3,5)],50),.45,-.3,66,1.,.3)
    X.ins(BAS,bass(X,chs[8:],8,[(0,1.8,1),(3,.9,1),(4,1.8,5),(6,1.6,1)]),1.,0,92,.85,.07,lo=40); X.ins(TUB,bass(X,chs[32:],32,[(0,1.4,1),(4,1.4,5)],38),.5,0,86,.8,.12,lo=40)
    X.drums({(.4,.6):'..n...n.',(0,.45):'b.b.b.bb'},range(8,24),.36,1,.15); X.drums({(0,.8):'V..CV.C.'},range(24,56),.42); X.drums({(-.25,.6):'D.TKD.T.',(.4,.35):'S.SS.SS.'},range(24,56),.42); X.drums({(.3,.5):'z.z.z.zz'},range(32,56),.4); X.drums({(-.2,.7):'DTTTDTTT'},(23,31,39,47,55),.42)
    return X,chs,chase(X,chs,1,'V.CVV.CC')

def menu():
    U=8; X=Track('menu',60/200,U,40,.2)
    A,_=mel('A4:3 B4:1 A4:2 G4:1 F#4:1|E4:2 F#4:2 D4:3 R:1|F#4:3 G4:1 A4:2 G4:1 F#4:1|G4:2 F#4:2 E4:3 R:1|A4:3 B4:1 D5:2 C#5:1 B4:1|A4:2 F#4:2 B4:3 R:1|G4:2 A4:1 B4:1 A4:2 C#4:2|D4:6 R:2',U)
    B,_=mel('B4:3 C#5:1 D5:2 B4:2|A4:4 F#4:3 R:1|G4:3 A4:1 B4:2 G4:2|F#4:6 R:2|B4:3 C#5:1 D5:2 E5:2|F#5:3 E5:1 D5:4|E5:2 D5:1 B4:1 G#4:2 B4:2|A4:4 G4:1 F#4:1 E4:2',U)
    ca='Dmaj7 Em7/A7 Dmaj7 Em7/A7 D Bm7/G Em7/A7 D'.split(); cb='G D Em7 D/Bm7 G D/Bm7 E7 A7'.split()
    form=['A','A2','B','A3','B2']; chs=ca+ca+cb+ca+cb; cl=[];ac=[];mb=[];vb=[]
    for i,f in enumerate(form):
        b=i*8; L=lambda M:cut(M,0,16)+cut(M,32,48); R_=lambda M:cut(M,16,32)+cut(M,48,64)
        if f=='A': cl+=shift(L(A),b,U); mb+=shift(R_(A),b,U,12)
        if f=='A2': cl+=shift(L(A),b,U); ac+=shift(R_(A),b,U); mb+=shift([(14,1,86),(15,1,90),(30,1,85),(31,1,88),(62,1,86),(63,1,93)],b,U)
        if f=='B': ac+=shift(cut(B,0,32),b,U); cl+=shift(cut(B,32,64),b,U); vb+=shift([e for e in B if e[1]>=2],b,U,-12)
        if f=='A3': cl+=shift(A,b,U); ac+=shift([(p,d,m-(3 if (m%12) in (2,7,9) else 4)) for p,d,m in A],b,U); mb+=shift(A,b,U,12)
        if f=='B2': mb+=shift(cut(B,0,32),b,U,12); vb+=shift(B,b,U); cl+=shift(cut(B,32,64),b,U)
    X.ins(CL,cl,.95,-.35,78,.95,.25,orn=True); X.ins(ACC,ac,.75,.35,76,.93,.2); X.ins(MB,mb,.6,.15,72,1.2,.35); X.ins(VIB,vb,.4,-.15,62,1.1,.3)
    X.ins(GT,comp(X,chs,0,[(2,1.2),(5,.6),(6,1.2)]),.55,.25,68,.8,.15); X.ins(BAS,bass(X,chs,0,[(0,2.6,1),(3,.8,1),(4,2.6,5),(7,.8,3)]),.95,0,84,.88,.07,lo=40)
    X.ins(PIZ,comp(X,chs[8:],8,[(0,.6),(4,.6)],12),.28,-.3,60,.6,.25)
    X.drums({(.35,.75):'..n...n.',(0,.6):'b.bbb.bb'},range(4,40),.4,1,.12); X.drums({(-.4,.5):'S..S....',(0,.45):'D....D..'},range(8,40),.34)
    return X,chs,None

def stinger(name,prog_parts,unit,bars,U=8,dr=None):
    X=Track(name,unit,U,bars); X.tail=2.5
    for a in prog_parts: X.ins(*a)
    if dr: X.drums(dr,range(bars),.6)
    tot=X.render; from functools import partial
    y=X.pc; 
    for i,(pr,ns,vol,pn,rev,lo) in enumerate(X.parts):
        x=fluid(pr,ns,X.len+X.tail,f'{name}{i}').mean(1); x*=vol*.25/(np.abs(x).max()+1e-9); y=y+pad(reverb(pan(x,pn),1.4,rev),len(y))
    k=int(.6*SR); y[-k:]*=np.linspace(1,0,k)[:,None]; return y*.75/np.abs(y).max()
def stingers():
    w,_=mel('A4:1 A4:.5 B4:.5 A4:1 F#4:1 A4:1 D5:1 F#5:2|E5:1 C#5:1 D5:6',8); lo=[(p,d,m-(3 if m%12 in(2,7,9) else 4)) for p,d,m in w]
    ch=[(8,.8,m) for m in(57,61,64)]+[(9,.8,m) for m in(57,61,67)]+[(10,5,m) for m in(50,57,62,66)]
    sf.write('wav/chapter_win.wav',stinger('win',[(CL,w,1,-.35,94),(ACC,lo,.9,.35,90),(PIZ,[(0,.6,50),(2,.6,57),(4,.6,50),(6,.6,57)],.7,.1),(HRN,ch,.8,0,90),(MB,[(p,d,m+12) for p,d,m in w],.5,.1)],.2,2,8,{(0,1):'D.TKD.TT'}),SR)
    l,_=mel('A4:1 G#4:1 G4:1 F#4:1 F4:2 Eb4:2|D4:1 R:1 D3:2 R:4',8)
    sf.write('wav/lose.wav',stinger('lose',[(BSN,[(p,d,m-12) for p,d,m in l],1,-.3,92),(CL,l,.8,.3,84),(PIZ,[(8,.6,50),(10,1,38)],.8,0)],.2,2),SR)
    f,_=mel('A4:1 A4:.5 A4:.5 A4:1 B4:1 A4:2 F#4:2|G4:1 G4:.5 G4:.5 B4:1 D5:1 C#5:2 E5:2|F#5:1 E5:1 D5:1 F#5:1 A5:4|D5:1 D5:1 D5:6',8)
    c=[(0,4,m) for m in(50,57,62,66)]+[(4,4,m) for m in(50,57,62)]+[(8,4,m) for m in(55,59,62)]+[(12,4,m) for m in(57,61,64)]+[(16,4,m) for m in(54,57,62)]+[(20,4,m) for m in(57,62,66)]+[(24,1,62),(25,1,62)]+[(26,6,m) for m in(50,57,62,66,69)]
    sf.write('wav/final_win.wav',stinger('final',[(CL,f,.9,-.4,96),(ACC,f,.9,.4,94),(STR,[(p,d,m+12) for p,d,m in f],.9,0,100),(HRN,c,1,-.1,96),(TRB,f,.6,.15,90),(MB,[(p,d,m+12) for p,d,m in f],.5,.1),(TUB,[(0,2,38),(4,2,45),(8,2,43),(12,2,45),(16,2,42),(20,2,45),(24,1,38),(25,1,38),(26,5,38)],.8,0,96)],.215,4,8,{(0,1.1):'V..CV.C.',(.3,.6):'z.z.z.zz',(-.2,.7):'D.TKD.TT'}),SR)
if __name__=='__main__':
    w=sys.argv[1]
    if w=='stingers': stingers(); print('stingers ok'); sys.exit()
    X,chs,c=globals()[w](); assert len(chs)==X.bars,(w,len(chs),X.bars)
    y=master(X.render(),-18.5 if w!='menu' else -19); sf.write(f'wav/music_{w}.wav',y,SR); print(w,round(len(y)/SR,1),'s')
    if c is not None:
        z=master(c.render('c'),-20.5); assert len(z)==len(y); sf.write(f'wav/music_{w}_chase.wav',z,SR)
