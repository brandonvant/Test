"""Joins the voice lines, writes cues.json, and synthesises the music bed and sound effects."""
import sys,json,numpy as np,soundfile as sf
P,V=sys.argv[1:3]; SR=48000
rng=np.random.default_rng(3)
cues={};parts=[];t=0.6;
rows=[l.rstrip('\n').split('\t') for l in open(P+'/script.tsv')]
clips=[]
for i,txt,gap in rows:
    a,sr=sf.read(f'{V}/{i}.wav'); a=a if a.ndim==1 else a[:,0]
    k=np.where(np.abs(a)>.012)[0]; a=a[max(0,k[0]-int(.03*sr)):k[-1]+int(.09*sr)]
    a=np.interp(np.arange(0,len(a)/sr,1/SR),np.arange(len(a))/sr,a)
    a*=0.09/np.sqrt(np.mean(a[np.abs(a)>.01]**2))
    f=int(.01*SR); a[:f]*=np.linspace(0,1,f); a[-f:]*=np.linspace(1,0,f)
    # pauses inside the line, so visuals can hit each phrase
    e=np.convolve(np.abs(a),np.ones(960)/960,'same')<.006; ph=[0.];r=0
    for n in range(0,len(e),480):
        if e[n]: r+=1
        else:
            if r>=9: ph.append(round(n/SR,2))
            r=0
    cues[i]=dict(s=round(t,3),d=round(len(a)/SR,3),p=ph); clips.append((t,a)); t+=len(a)/SR+float(gap)
D=round(t,2); N=int(D*SR); vo=np.zeros(N)
for s,a in clips: n=int(s*SR); vo[n:n+len(a)]+=a
sf.write(P+'/assets/voice.flac',np.clip(vo,-.98,.98),SR)
json.dump(dict(total=D,c=cues),open(P+'/cues.json','w'))
# music: soft mallet pattern over warm pads, 96 bpm
m=np.zeros(N+SR*4); beat=60/96
def add(b,s,x):
    n=int(s*SR)
    if n<len(b): x=x[:len(b)-n]; b[n:n+len(x)]+=x
hz=lambda k:440*2**((k-69)/12)
def mal(k,v):
    x=np.arange(int(.9*SR))/SR; f=hz(k); return v*np.exp(-x*6)*(np.sin(2*np.pi*f*x)+.25*np.exp(-x*14)*np.sin(2*np.pi*4*f*x))*np.minimum(1,x/.004)
def pad(ks,L,v):
    x=np.arange(int(L*SR))/SR; e=np.minimum(1,x/.6)*np.minimum(1,(L-x)/.6); return v*e*sum(np.sin(2*np.pi*hz(k)*x)+.4*np.sin(2*np.pi*hz(k)*1.003*x) for k in ks)
ch=[(48,55,64,71),(45,52,60,67),(41,53,60,64),(43,55,62,69)]; pat=[0,2,3,1,2,3,2,1]
bar=0
while bar*4*beat<D:
    c=ch[bar%4]; s=bar*4*beat; add(m,s,pad(c,4*beat+.6,.022)); add(m,s,mal(c[0]-12,.16)); add(m,s+2.5*beat,mal(c[0]-12,.1))
    for j,q in enumerate(pat):
        if (bar//4)%2==0 and j in(1,5): continue
        add(m,s+j*beat/2,mal(c[q]+12,.055+.02*(j%4==0)))
    bar+=1
m=m[:N]
env=np.convolve(np.abs(vo)[::480],np.ones(40)/40,'same'); duck=1-.5*np.clip(env/.03,0,1); m*=np.interp(np.arange(N),np.arange(len(duck))*480,duck)
f=int(1.8*SR); m[-f:]*=np.linspace(1,0,f); m[:SR]*=np.linspace(0,1,SR)
sf.write(P+'/assets/music.flac',m*.62,SR)
# effects, placed by sfx.json (written by build.mjs)
try: S=json.load(open(P+'/sfx.json'))
except FileNotFoundError: S=[]
b=np.zeros(N+SR*2)
def tone(f0,f1,L,v,d): x=np.arange(int(L*SR))/SR; return v*np.exp(-x*d)*np.sin(2*np.pi*np.cumsum(np.linspace(f0,f1,len(x)))/SR)*np.minimum(1,x/.003)
def whoosh(v):
    L=.55; n=int(L*SR); w=rng.standard_normal(n); w=np.convolve(w,np.ones(24)/24,'same'); return v*w*np.sin(np.pi*np.arange(n)/n)**2
for s,k in S:
    if k=='pop': add(b,s,tone(420,760,.12,.1,28))
    if k=='tick': add(b,s,tone(1500,1300,.06,.05,60))
    if k=='whoosh': add(b,max(0,s-.1),whoosh(.24))
    if k=='thud': add(b,s,tone(150,55,.3,.28,14))
    if k=='down': add(b,s,tone(520,130,.7,.1,4))
    if k=='ding': add(b,s,tone(1046,1046,.8,.07,6)); add(b,s+.09,tone(1568,1568,.8,.06,6))
sf.write(P+'/assets/sfx.flac',b[:N],SR); print(D)
