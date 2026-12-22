// Animation. w(line, phrase) returns the moment a phrase is spoken.
const w=(id,s)=>{const k=TXT[id].indexOf(s);if(k<0)throw Error(id+': '+s);const A=W[id];let i=1;while(i<A.length-1&&A[i][0]<=k)i++;const[p,q]=[A[i-1],A[i]];return C[id].s+p[1]+(q[1]-p[1])*(k-p[0])/Math.max(1,q[0]-p[0])-.08}
const pop=(q,t,k='pop',d=.5)=>{tl.fromTo(q,{scale:0},{scale:1,duration:d,ease:'back.out(1.7)'},t);if(k)fx(t,k)}
const rise=(q,t,y=60,d=.55)=>tl.fromTo(q,{y,autoAlpha:0},{y:0,autoAlpha:1,duration:d,ease:'power3.out'},t)
const out=(q,t,d=.3)=>tl.to(q,{autoAlpha:0,y:-40,duration:d,ease:'power2.in'},t)
const draw=(q,t,d=.6)=>tl.fromTo(q,{attr:{'stroke-dashoffset':1.1}},{attr:{'stroke-dashoffset':0},duration:d,ease:'power2.inOut'},t)
const shrink=(q,t)=>tl.to(q,{scale:0,duration:.35,ease:'back.in(1.6)'},t)
const nudge=(q,t,s=1.12)=>{tl.to(q,{scale:s,duration:.14,ease:'power2.out'},t);tl.to(q,{scale:1,duration:.35,ease:'power2.inOut'},t+.14)}
// scene wipes, idle bobbing and blinking
const from={doors:'50% 50%',hands:'50% 40%',local:'25% 52%',cloud:'22% 72%',vm:'69% 48%',why:'50% 60%',temp:'50% 60%',empty:'40% 58%',repo:'50% 55%',loop:'27% 60%',opt:'18% 50%',pick:'35% 58%',end:'50% 50%'}
ids.forEach((n,i)=>{const s=at[n],e=i<ids.length-1?at[ids[i+1]]+.7:total,L=e-s
 if(i){tl.fromTo('#'+n,{clipPath:`circle(0% at ${from[n]})`},{clipPath:`circle(125% at ${from[n]})`,duration:.7,ease:'power2.inOut'},s);fx(s+.1,'whoosh')}
 tl.fromTo(`#${n} .bob`,{y:-4},{y:5,duration:.9,ease:'sine.inOut',yoyo:true,repeat:Math.max(1,Math.floor(L/.9)-1)},s)
 for(let b=s+1.3;b<e-.4;b+=2.7){tl.to(`#${n} .o:not(.sleep) .eyes`,{scaleY:.1,transformOrigin:'50% 50%',duration:.07,yoyo:true,repeat:1},b)}
})
let t
// hook
tl.fromTo('#h-card',{y:500},{y:0,duration:.7,ease:'back.out(1.2)'},.15);fx(.2,'whoosh')
tl.fromTo('#h-sp',{y:420},{y:0,duration:.6,ease:'back.out(1.5)'},.75)
tl.fromTo('#h-cur',{x:300,y:200},{x:-170,y:-200,duration:.8,ease:'power2.inOut'},w('1a','local')-.7)
tl.to('#h-b1',{backgroundColor:'#ffc23d',scale:1.08,duration:.2},w('1a','local'));fx(w('1a','local'),'tick')
t=w('1a','or cloud');tl.to('#h-cur',{x:200,duration:.5,ease:'power2.inOut'},t);tl.to('#h-b1',{backgroundColor:'#ffffff',scale:1,duration:.2},t+.2);tl.to('#h-b2',{backgroundColor:'#5b9bff',scale:1.08,duration:.2},t+.4);fx(t+.4,'tick')
t=C['1b'].s-.25;tl.fromTo('#h-l',{x:-970},{x:0,duration:.6,ease:'power3.inOut'},t);tl.fromTo('#h-r',{x:970},{x:0,duration:.6,ease:'power3.inOut'},t);fx(t+.2,'whoosh');fx(t+.55,'thud')
pop('#h-q',w('1b','what'));tl.to('#h-q',{rotation:12,duration:.25,yoyo:true,repeat:5,ease:'sine.inOut'},w('1b','actually'))
// doors
rise('#d-t1',at.doors+.35);tl.fromTo('#d-sp',{scale:.4},{scale:1,duration:.6,ease:'back.out(1.6)'},at.doors+.2)
rise('#d-srv',w('2a','big'),200);pop('#d-rem',w('2a','not on')-.35)
tl.to('#d-srv .led',{fill:'#4fcf98',duration:.12,stagger:{each:.09,repeat:18,yoyo:true}},w('2a','servers'))
t=C['2b'].s-.2;out('#d-t1',t);rise('#d-t2',t+.25);shrink('#d-rem',t)
;['terminal','desktop','code editor','website','phone','Slack'].forEach((k,i)=>{t=w('2b',k);pop('#d'+i,t);draw('#d-l'+i,t+.15,.45)})
t=w('2b','same Claude');nudge('#d-sp',t,1.25);fx(t,'ding')
;['Gmail','Notion','Google'].forEach((k,i)=>{t=w('2c',k);draw('#d-c'+i,t-.2,.4);pop('#d-p'+i,t)})
// hands
rise('#n-t1',at.hands+.4);tl.set('#n-m2,#n-sp2',{autoAlpha:0},at.hands)
t=w('3a','hands');tl.fromTo('#n-sp .hands',{scale:0,transformOrigin:'50% 0%'},{scale:1,duration:.45,ease:'back.out(2.5)'},t);fx(t,'pop')
tl.to('#n-sp .hl',{y:-46,duration:.18,yoyo:true,repeat:3},t+.4);tl.to('#n-sp .hr',{y:-46,duration:.18,yoyo:true,repeat:3},t+.5)
t=w('3a','computer')-.2;tl.fromTo('#n-m',{y:900},{y:0,duration:.7,ease:'back.out(1.1)'},t);tl.to('#n-sp',{scale:.72,duration:.5},t+.2);fx(t+.45,'thud')
;['open files','run','test'].forEach((k,i)=>{t=w('3a',k);pop('#n'+i,t);nudge('#n-sp .hands',t+.1,1.3)})
t=C['3b'].s-.1;shrink('#n0,#n1,#n2',t);out('#n-t1',t);tl.set('#n-m2,#n-sp2',{autoAlpha:1},t);
tl.to('#n-m .o,#n-m svg>rect:first-of-type',{attr:{fill:'#ffc23d'},duration:.3},t+.4)
tl.to('#n-m',{x:-460,scale:.95,duration:.7,ease:'power3.inOut'},t+.3);tl.to('#n-sp',{x:-460,y:20,duration:.7,ease:'power3.inOut'},t+.3)
tl.fromTo('#n-m2',{x:0,scale:.95},{x:460,duration:.7,ease:'power3.inOut'},t+.3);tl.fromTo('#n-sp2',{x:-460},{x:0,duration:.7,ease:'power3.inOut'},t+.3);fx(t+.4,'whoosh')
rise('#n-t2',w('3b','Whose')-.1);rise('#n-y',w('3b','Whose')+.45);rise('#n-b',w('3b','Whose')+.8);fx(w('3b','Whose')+.45,'tick');fx(w('3b','Whose')+.8,'tick')
// local
tl.fromTo('#l-m',{y:80},{y:0,duration:.6,ease:'power3.out'},at.local+.1);rise('#l-t',at.local+.35);rise('#l-s',w('4a','yours'))
tl.fromTo('#l-sp',{y:300,scale:.4},{y:0,scale:1,duration:.6,ease:'back.out(1.4)'},w('4a','Claude works'));fx(w('4a','Claude works'),'pop')
;[0,1,2].forEach(i=>{pop('#l-f'+i,w('4a','real folders')+i*.2);pop('#l'+i,w('4a','tools')+i*.22)});rise('#l-tl',w('4a','already'))
t=C['4b'].s;shrink('#l-f0,#l-f1,#l-f2',t-.2);pop('#l-file',t+.1);tl.fromTo('#l-file .cl',{scaleX:0,transformOrigin:'0% 50%'},{scaleX:1,duration:.22,stagger:.2,ease:'power1.out'},t+.4)
tl.to('#l-sp .hl',{y:-20,duration:.1,yoyo:true,repeat:11},t+.4);tl.to('#l-sp .hr',{y:-20,duration:.1,yoyo:true,repeat:11},t+.45)
pop('#l-ck',w('4b','right away'),'ding')
t=w('4b','goes to');out('#l-s,#l0,#l1,#l2,#l-tl',t-.2);tl.fromTo('#l-dark',{autoAlpha:0},{autoAlpha:.82,duration:.7},t);tl.fromTo('#l-sp2',{autoAlpha:0},{autoAlpha:1,duration:.5},t+.2);fx(t+.1,'down')
;[0,1,2].forEach(i=>{tl.fromTo('#l-z'+i,{autoAlpha:0,y:50},{autoAlpha:1,y:0,duration:.5},t+.5+i*.35);tl.to('#l-z'+i,{x:14,duration:.7,yoyo:true,repeat:3,ease:'sine.inOut'},t+1+i*.35)});rise('#l-st',t+.55)
// cloud
rise('#c-t',at.cloud+.35);rise('#c-s',w('5a','borrowed'));tl.fromTo('#c-cl',{x:900},{x:0,duration:.8,ease:'power3.out'},at.cloud+.4)
pop('#c-m',w('5a','Claude gets')+.1);t=w('5a','own computer');tl.fromTo('#c-sp',{x:0},{x:890,duration:.8,ease:'power1.inOut'},t);tl.fromTo('#c-sp',{y:0},{y:-430,duration:.4,ease:'power2.out'},t);tl.to('#c-sp',{y:-300,duration:.4,ease:'power2.in'},t+.4);fx(t+.2,'whoosh');fx(t+.8,'pop')
pop('#c-dc',w('5a','data'));tl.fromTo('#c-bar',{autoAlpha:0},{autoAlpha:1,duration:.3},t+.9)
tl.fromTo('#c-fill',{scaleX:0},{scaleX:1,duration:C['5b'].s+C['5b'].d-t-1.3,ease:'none'},t+1)
t=w('5b','close');tl.to('#c-lp .lid',{scaleY:.03,transformOrigin:'50% 100%',duration:.4,ease:'power2.in'},t);fx(t+.38,'thud')
pop('#c-cup',w('5b','lunch')-.2);tl.to('#c-cup .steam',{y:-8,duration:.5,yoyo:true,repeat:7,ease:'sine.inOut'},w('5b','lunch'))
t=w('5b','check');tl.fromTo('#c-ph',{y:700,rotation:14},{y:0,rotation:4,duration:.6,ease:'back.out(1.2)'},t);fx(t,'whoosh')
tl.fromTo('#c-pf',{scaleX:.6,transformOrigin:'0% 50%'},{scaleX:1,duration:C['5b'].s+C['5b'].d-t-.2,ease:'none'},t);nudge('#c-sp',w('5b','keeps'),1.2);fx(C['5b'].s+C['5b'].d,'ding')
// vm
tl.fromTo('#v-big',{scale:.2},{scale:1,duration:.7,ease:'back.out(1.2)'},at.vm+.3);tl.set('.cell',{autoAlpha:0},at.vm);rise('#v-t',w('6a','virtual'));rise('#v-t2',w('6a','virtual')+.8);rise('#v-one',w('6b','Picture'),30);nudge('#v-big',w('6b','giant'),1.04)
t=w('6b','sliced');tl.set('.cell',{autoAlpha:1},t);tl.set('#v-big,#v-one',{autoAlpha:0},t);tl.set('#vm .cell svg',{autoAlpha:0},t);fx(t,'thud')
for(let i=0;i<8;i++){const dx=(i%4-1.5)*46,dy=(i>3?1:-1)*20;tl.to('#v-c'+i,{x:dx,y:dy,borderRadius:28,duration:.6,ease:'back.out(1.8)'},t+.05);tl.to(`#v-c${i} svg`,{autoAlpha:1,duration:.2},t+.6+i*.1);fx(t+.6+i*.1,'tick')
 tl.fromTo(`#v-c${i} .vf`,{scale:0,transformOrigin:'50% 50%'},{scale:1,duration:.35,ease:'back.out(2)'},w('6b','own files')+i*.05)}
fx(w('6b','own files'),'pop');tl.to('.cell',{boxShadow:'0 0 0 13px #ffc23d',duration:.35,stagger:.06},w('6b','walls'));fx(w('6b','walls'),'thud')
// why
rise('#w-t',at.why+.35)
;['6d','6e','6f'].forEach((k,i)=>{t=C[k].s-.15;tl.fromTo('#w'+i,{y:900},{y:0,duration:.55,ease:'back.out(1.1)'},t);fx(t,'whoosh')})
tl.fromTo('#w-m0',{scale:0},{scale:1,duration:.4,ease:'back.out(1.6)'},C['6d'].s+.25);t=w('6d','breaks,');pop('#w-boom',t,'thud',.3);tl.to('#w-m0,#w-boom',{x:9,duration:.05,yoyo:true,repeat:11},t+.1)
tl.fromTo('#w-m1',{scale:0},{scale:1,duration:.4,ease:'back.out(1.6)'},C['6e'].s+.2);tl.fromTo('#w-mess',{scale:0},{scale:1,duration:.3},C['6e'].s+.35)
t=w('6e','starts');tl.to('#w-mess',{scale:0,rotation:120,duration:.35,ease:'power2.in'},t-.3);tl.fromTo('#w-star',{scale:0,rotation:-90},{scale:1,rotation:0,duration:.5,ease:'back.out(2)'},t);fx(t,'ding')
for(let i=0;i<6;i++){t=w('6f','run')+i*.17;pop('#w-n'+i,t,'tick',.35);tl.fromTo('#w-s'+i,{scale:0},{scale:1,duration:.35,ease:'back.out(2)'},t+.12)}
// temp
rise('#t-t',at.temp+.35);tl.set('#t-w',{autoAlpha:0},at.temp);pop('#t-clk',w('6g','Leave')-.1);t=w('6g','Leave')+.2;const we=w('6g','wiped')-.1
tl.to('#t-pie',{attr:{'stroke-dashoffset':0},duration:we-t,ease:'none'},t);tl.to('#t-hand',{rotation:360,svgOrigin:'100 100',duration:we-t,ease:'none'},t);for(let k=t;k<we;k+=.4)fx(k,'tick')
tl.to('#t-f0',{y:700,rotation:50,duration:.6,ease:'power2.in'},we-.1);tl.to('#t-f1',{y:600,rotation:-60,duration:.6,ease:'power2.in'},we);tl.to('#t-m,#t-sp',{scale:0,duration:.4,ease:'back.in(1.6)'},we);rise('#t-w',we+.35,20,.3);fx(we,'down')
// empty
rise('#e-t',at.empty+.4);t=w('7a','brand new');pop('#e-m0',t);rise('#e-l0',t+.2,30);pop('#e-sp',t+.35,null);pop('#e-0',w('7a','empty'))
tl.to('#e-sp',{x:20,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},w('7a','empty')+.3)
t=w('7a',"can't");pop('#e-m1',t-.4);rise('#e-l1',t-.2,30);[0,1,2].forEach(i=>pop('#e-f'+i,t-.1+i*.12,'tick'))
tl.fromTo('#e-wall .brick',{y:-900},{y:0,duration:.4,ease:'bounce.out',stagger:{each:.06,from:'end'}},t+.3);fx(t+.6,'thud');fx(t+.9,'thud');tl.to('#e-sp',{x:25,rotation:10,duration:.4},t+1)
// repo
tl.fromTo('#r-sp',{x:-600},{x:0,duration:.7,ease:'back.out(1.3)'},at.repo+.25);rise('#r-q',C['7b'].s+.35);tl.to('#r-sp',{rotation:14,duration:.35,yoyo:true,repeat:3,ease:'sine.inOut'},at.repo+1.1);t=w('7b','GitHub')-.45;shrink('#r-sp',t);out('#r-q',t);
tl.fromTo('#r-h',{y:-900},{y:0,duration:.8,ease:'bounce.out'},w('7b','GitHub')-.3);fx(w('7b','GitHub')+.05,'thud')
tl.fromTo('#r-f',{y:-160,scale:.0},{y:0,scale:1,duration:.5,ease:'back.out(1.5)'},w('7b','for your project'));fx(w('7b','for your project'),'pop')
rise('#r-a',w('7b','Your project folder'));nudge('#r-f',w('7b','Your project folder'),1.15);pop('#r-pl',w('7b','plus'));rise('#r-b',w('7b','full history'));draw('#r-tl',w('7b','full history')+.1,.7);[0,1,2,3].forEach(i=>pop('#r-d'+i,w('7b','full history')+.15+i*.16,'tick',.35))
pop('#r-tag',w('7b','a repo'),'ding')
// loop
tl.set('#p-c,#p-dr,#p-ck,#p-d0,#p-d1,#p-d2,#p-d3',{scale:0},0);tl.set('#p-lm,#p-lb,#p-safe',{autoAlpha:0},0)
;[0,1,2,3].forEach(i=>pop('#p-s'+i,at.loop+.5+i*.1,'tick',.4))
const st=[w('7c','One'),C['7d'].s,C['7e'].s,C['7f'].s]
const col=['#5b9bff','#ea6a47','#ea6a47','#4fcf98']
st.forEach((s,i)=>{rise('#p-h'+i,s,40,.4);out('#p-h'+i,i<3?st[i+1]-.3:C['7g'].s-.3,.25);tl.to('#p-s'+i,{backgroundColor:col[i],scale:1.1,duration:.25},s);tl.to('#p-s'+i,{scale:1,backgroundColor:'#c9efdc',duration:.25},i<3?st[i+1]-.1:C['7g'].s-.1);fx(s,'pop')})
t=w('7c','clones');tl.set('#p-c',{scale:1},t);tl.to('#p-c',{x:1310,duration:1.1,ease:'power1.inOut'},t);tl.to('#p-c',{y:-285,duration:.55,ease:'power2.out'},t);tl.to('#p-c',{y:-125,duration:.55,ease:'power2.in'},t+.55);fx(t+.2,'whoosh');fx(t+1.1,'pop');nudge('#p-c',w('7c','downloads'),1.25)
t=C['7d'].s+.3;draw('#p-main',t,.5);tl.to('#p-lm',{autoAlpha:1,duration:.3},t+.2);pop('#p-d0',t+.2,'tick',.3);t=w('7d','branch');draw('#p-br',t,.7);pop('#p-d1',t+.35,'tick',.3);pop('#p-d2',t+.7,'tick',.3);tl.to('#p-lb',{autoAlpha:1,duration:.3},t+.8)
tl.to('#p-sp .hl,#p-sp .hr',{y:-22,duration:.12,yoyo:true,repeat:13,stagger:.06},t);tl.to('#p-c',{scale:0,duration:.25},w('7d','separate'));tl.to('#p-dr',{scale:1,duration:.4,ease:'back.out(2)'},w('7d','separate')+.2)
t=w('7e','pushes');tl.to('#p-dr',{x:-1310,duration:1,ease:'power1.inOut'},t);tl.to('#p-dr',{y:-190,duration:.5,ease:'power2.out'},t);tl.to('#p-dr',{y:125,duration:.5,ease:'power2.in'},t+.5);fx(t+.2,'whoosh');fx(t+1,'pop');tl.set('#p-f',{autoAlpha:0},t+.98)
t=w('7f','merge');pop('#p-ck',w('7f','like it'),'ding');draw('#p-mg',t-.1,.5);pop('#p-d3',t+.4,'thud',.35);tl.to('#p-lb',{autoAlpha:0,duration:.3},t+.4)
t=w('7g','disappear');tl.to('#p-m,#p-sp',{scale:0,duration:.4,ease:'back.in(1.6)'},t);fx(t,'down');rise('#p-safe',C['7g'].s+.05,40,.4);nudge('#p-h',w('7g','still'),1.1);fx(w('7g','still'),'ding')
// optional
rise('#o-t',at.opt+.35);tl.fromTo('#o-m',{y:150},{y:0,duration:.6,ease:'back.out(1.2)'},at.opt+.1);pop('#o-sp',at.opt+.5,null);pop('#o-h',w('7h','GitHub'));tl.fromTo('#o-ln',{autoAlpha:0},{autoAlpha:1,duration:.3},w('7h','GitHub')+.3);pop('#o-tag',w('7h','optional'));pop('#o-f',w('7h','your files'))
nudge('#o-f',w('7h','right there'),1.2)
// pick
tl.fromTo('#k-l',{x:-960},{x:0,duration:.6,ease:'power3.out'},at.pick+.2);tl.fromTo('#k-r',{x:960},{x:0,duration:.6,ease:'power3.out'},at.pick+.2)
t=w('8a','Go local');tl.fromTo('#k-r',{filter:'brightness(1)'},{filter:'brightness(.6)',duration:.6},t);tl.to('#k-l',{width:1200,duration:.6,ease:'power3.inOut'},t);tl.to('#k-r',{x:240,duration:.6,ease:'power3.inOut'},t);fx(t,'whoosh')
rise('#k-l0',w('8a','hands on')-.3);rise('#k-l1',w('8a','you need stuff'));tl.to('#k-ls',{rotation:12,duration:.3,yoyo:true,repeat:5,ease:'sine.inOut'},w('8a','hands on'))
t=C['8b'].s-.15;tl.fromTo('#k-l',{filter:'brightness(1)'},{filter:'brightness(.6)',duration:.6,immediateRender:false},t);tl.to('#k-l',{width:720,duration:.6,ease:'power3.inOut'},t);tl.to('#k-r',{x:-240,filter:'brightness(1)',duration:.6,ease:'power3.inOut'},t);tl.to('#k-r',{width:1200,duration:.6,ease:'power3.inOut'},t);fx(t,'whoosh')
rise('#k-r0',w('8b','hand off'));rise('#k-r1',w('8b','walk away'));tl.to('#k-rs',{rotation:12,duration:.25,yoyo:true,repeat:5,ease:'sine.inOut'},w('8b','hand off'))
// end
rise('#z0',at.end+.4);pop('#z-sp',at.end+.35);t=w('8c','Different');out('#z0',t-.25,.2);rise('#z1',t);pop('#z-m',t);rise('#z-l0',t+.2,30);pop('#z-c',t+.3);tl.fromTo('#z-m2',{scale:0},{scale:1,duration:.4,ease:'back.out(1.6)'},t+.5);rise('#z-l1',t+.5,30)
t=w('8c','And GitHub');out('#z1',t-.2,.2);rise('#z2',t+.05);draw('#z-b1',t+.2,.8);draw('#z-b2',t+.2,.8);tl.fromTo('#z-gh',{autoAlpha:0},{autoAlpha:1,duration:.3},t+.8);fx(t+.2,'whoosh')
tl.set('#z-f',{scale:0},0);t=w('8c','bridge');tl.to('#z-f',{scale:1,duration:.3,ease:'back.out(2)'},t);fx(t,'pop')
tl.to('#z-f',{x:1180,duration:1.3,ease:'sine.inOut'},t+.3);tl.to('#z-f',{y:-150,duration:.65,ease:'sine.out'},t+.3);tl.to('#z-f',{y:35,duration:.65,ease:'sine.in'},t+.95);fx(t+1.6,'ding')
tl.to('#z-sp .hl,#z-sp .hr',{y:-40,duration:.2,yoyo:true,repeat:7},t+1.6)
