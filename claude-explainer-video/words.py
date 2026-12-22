import sherpa_onnx as s,soundfile as sf,json,glob,sys
P=sys.path[0]+'/'; D=glob.glob(sys.argv[1]+'/*/')[0]
r=s.OfflineRecognizer.from_nemo_ctc(model=glob.glob(D+'model.int8.onnx')[0],tokens=D+'tokens.txt',num_threads=1)
a,sr=sf.read(P+'assets/voice.flac',dtype='float32'); C=json.load(open(P+'cues.json'))['c']
T=dict(l.rstrip('\n').split('\t')[:2] for l in open(P+'script.tsv')); A={}
for k,c in C.items():
    st=r.create_stream(); st.accept_waveform(sr,a[int(c['s']*sr):int((c['s']+c['d'])*sr)]); r.decode_stream(st); R=st.result
    pos=0; dev=[]; anc=[[0,0]]
    w=R.text.split(); 
    # word start times from sentencepiece tokens
    ws=[t for tok,t in zip(R.tokens,R.timestamps) if tok.startswith((' ','▁'))]
    low=T[k].lower()
    for x,t in zip(w,ws):
        i=low.find(x,pos)
        while i>0 and low[i-1].isalnum(): i=low.find(x,i+1)
        if len(x)>1 and 0<=i<pos+25: anc.append([i,round(t,2)]); dev.append((round(c['d']*i/len(low)-.06-t,2),x)); pos=i+len(x)
    m=max(dev,key=lambda d:abs(d[0]),default=None); anc.append([len(low),c['d']]); A[k]=anc; 0 and print(k,'|',R.text,'| max cue offset',m)
json.dump(A,open(P+'words.json','w')); print({k:len(v) for k,v in A.items()})
