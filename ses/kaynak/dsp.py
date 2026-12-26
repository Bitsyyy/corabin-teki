import numpy as np, subprocess, os, soundfile as sf, mido, hashlib
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve, lfilter
SR=44100
SF2='/usr/share/sounds/sf2/FluidR3_GM.sf2'
def T(d): return np.arange(int(d*SR))/SR
def filt(x,kind,f,o=2):
    return sosfilt(butter(o,np.clip(np.asarray(f,float),15,SR*.47),kind,fs=SR,output='sos'),x,axis=0)
lp=lambda x,f,o=2:filt(x,'low',f,o); hp=lambda x,f,o=2:filt(x,'high',f,o)
def bp(x,a,b,o=2): return filt(x,'band',[a,b],o)
def noise(d,seed=0): return np.random.default_rng(seed).standard_normal(int(d*SR))
def env(t,a,d): return np.minimum(1,t/max(a,1e-4))*np.exp(-np.maximum(0,t-a)/d)
def osc(f,phase=0): return np.sin(2*np.pi*np.cumsum(f)/SR+phase)
def pad(x,n):
    x=x[:n]; return np.concatenate([x,np.zeros((n-len(x),)+x.shape[1:])])
def pan(m,p):
    a=(p+1)*np.pi/4; return np.stack([m*np.cos(a),m*np.sin(a)],1)*1.2
def add(buf,x,at,g=1.):
    i=int(at*SR)
    i=max(0,i)   # an early hit starts on the loop point, never cut mid-wave
    n=min(len(x),len(buf)-i)
    if n>0: buf[i:i+n]+=x[:n]*g
def reverb(x,rt=1.2,wet=.2,seed=5,bright=6000,pre=.012):
    t=T(rt*1.3); r=np.random.default_rng(seed)
    ir=r.standard_normal((len(t),2))*np.exp(-6.9*t/rt)[:,None]
    ir=hp(lp(ir,bright,1),220,1); ir/=np.sqrt((ir**2).sum(0)); ir=np.concatenate([np.zeros((int(pre*SR),2)),ir])
    if x.ndim==1: x=np.stack([x,x],1)
    w=np.stack([fftconvolve(x[:,c],ir[:,c]) for c in (0,1)],1)
    o=w*wet; o[:len(x)]+=x; return o
def sat(x,d=1.): return np.tanh(x*d)/np.tanh(d)
def ks(f,d,bright=.5,seed=0,decay=.996):
    """plucked string"""
    n=int(d*SR); p=SR/f-.5; N=int(p); fr=p-N
    ex=np.random.default_rng(seed).uniform(-1,1,N); ex=lfilter([bright],[1,-(1-bright)],ex); ex-=ex.mean()
    k=max(1,int(N*.17)); ex=ex-np.roll(ex,k)   # pluck position
    x=np.zeros(n); x[:N]=ex
    a=np.zeros(N+3); a[0]=1; g=decay
    a[N]-=g*.5*(1-fr); a[N+1]-=g*(.5*fr+.5*(1-fr)); a[N+2]-=g*.5*fr
    y=lfilter([1],a,x); return y/np.abs(y).max()
def saz(f,d,v=1,seed=0):
    y=ks(f*1.0015,d,.75,seed,.997)+.8*ks(f*.9985,d,.7,seed+1,.997)+.35*ks(f*2.002,d,.8,seed+2,.996)
    return hp(y,120)*v*.4*np.minimum(1,(d-T(d))[:len(y)]/.03)
NT={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n):
    s=n[1:-1]; return NT[n[0]]+s.count('#')-s.count('b')+12*(int(n[-1])+1)
hz=lambda m:440*2**((m-69)/12)
def fluid(prog,notes,total,name,drum=False):
    """notes: (start s, dur s, midi, vel) -> stereo float"""
    mf=mido.MidiFile(ticks_per_beat=1000); tr=mido.MidiTrack(); mf.tracks.append(tr)
    tr.append(mido.MetaMessage('set_tempo',tempo=1000000)); ch=9 if drum else 0
    tr.append(mido.Message('program_change',channel=ch,program=prog))
    ev=[]
    for s,d,m,v in notes:
        s=max(0,s); ev+=[(s,1,m,int(np.clip(v,1,127))),(s+d,0,m,0)]
    ev.sort(key=lambda e:(round(e[0]*1000),e[1])); last=0
    for s,on,m,v in ev:
        k=round(s*1000); tr.append(mido.Message('note_on',channel=ch,note=int(m),velocity=v,time=k-last)); last=k
    tr.append(mido.Message('note_off',channel=ch,note=0,time=max(0,int(total*1000)-last)))
    p=f'tmp/{name}'; mf.save(p+'.mid')
    subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','0.6','-r',str(SR),'-F',p+'.wav',SF2,p+'.mid'],check=True,capture_output=True)
    x,_=sf.read(p+'.wav'); os.remove(p+'.wav'); os.remove(p+'.mid')
    return pad(x,int(total*SR))
