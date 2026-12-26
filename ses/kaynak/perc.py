from dsp import *
def dum(s=0,f=78):
    t=T(.45); fr=f*(1+1.1*np.exp(-t/.018)); return sat(osc(fr)*env(t,.001,.13)+.25*lp(noise(.45,s),700)*env(t,.001,.012),1.4)
def tek(s=0,f=1):
    t=T(.16); y=sum(a*np.sin(2*np.pi*q*f*t+p)*np.exp(-t/d) for q,a,d,p in [(920,.5,.02,0),(1730,.45,.03,1),(2760,.35,.022,2),(4100,.2,.012,0)])
    return .8*(y+.5*bp(noise(.16,s),2000,8000)*np.exp(-t/.01))
def ka(s=0): return .55*tek(s+50,.82)
def davul(s=0):
    t=T(.7); return sat(osc(74*(1+.9*np.exp(-t/.03)))*env(t,.002,.13)+.6*bp(noise(.7,s),200,1100)*np.exp(-t/.03),1.6)
def cubuk(s=0):
    t=T(.08); return hp(noise(.08,s),1800)*np.exp(-t/.012)*.4+.3*np.sin(2*np.pi*430*t)*np.exp(-t/.02)
def kasik(s=0):
    r=np.random.default_rng(s); t=T(.09); f=2050*(1+.05*r.uniform(-1,1))
    y=np.sin(2*np.pi*f*t)*np.exp(-t/.011)+.6*np.sin(2*np.pi*f*1.52*t)*np.exp(-t/.008); return y*.5
def mandal(s=0):   # clothes peg click
    k=kasik(s)*.7; o=np.zeros(int(.14*SR)); add(o,k,0); add(o,kasik(s+9),.028,.5); return o
def shaker(s=0):
    t=T(.07); return bp(noise(.07,s),5000,12000)*np.minimum(1,t/.02)*np.exp(-t/.018)*.35
def firca(s=0):
    t=T(.2); return bp(noise(.2,s),1500,7000)*np.minimum(1,t/.03)*np.exp(-t/.05)*.25
def tambur(s=0):   # washing machine drum: wet cloth lands in steel
    t=T(.6); y=sum(a*np.sin(2*np.pi*q*t+i)*np.exp(-t/d) for i,(q,a,d) in enumerate([(96,1,.12),(171,.5,.16),(263,.35,.2),(418,.2,.17),(677,.1,.12)]))
    return .6*y+.4*lp(noise(.6,s),500)*env(t,.004,.05)
def snap(s=0):
    t=T(.12); return bp(noise(.12,s),1300,3600)*(np.exp(-t/.012)+.5*np.exp(-np.abs(t-.012)/.004))*.7
def zil(s=0):
    t=T(.18); r=np.random.default_rng(s); return sum(np.sin(2*np.pi*q*t+r.uniform(0,6))*np.exp(-t/.05) for q in (5200,6430,7910,9400,11200))*.09
KIT=dict(D=dum,T=tek,K=ka,V=davul,C=cubuk,S=kasik,M=mandal,h=shaker,b=firca,W=tambur,n=snap,z=zil)
