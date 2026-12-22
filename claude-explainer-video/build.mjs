// Builds index.html (static scenes) and sfx.json from film.js + cues.json
import fs from 'node:fs'
const {total,c:C}=JSON.parse(fs.readFileSync('cues.json','utf8'))
const TXT=Object.fromEntries(fs.readFileSync('script.tsv','utf8').trim().split('\n').map(l=>l.split('\t')))
const W0=JSON.parse(fs.readFileSync('words.json','utf8'))
const INK='#1c1a2e',CLAY='#ea6a47',LOC='#ffc23d',CLD='#5b9bff',GIT='#4fcf98',NAVY='#152a52',LIL='#ddd5ff',W='#fff'
const st=`stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`
const o=(id,x,y,w,h,inner,cls='',style='')=>`<div class="o ${cls}" ${id?`id="${id}"`:''} style="left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;${style}">${inner}</div>`
const svg=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible">${s}</svg>`
const T=(id,x,y,w,size,txt,style='',cls='')=>`<div class="o t ${cls}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;font-size:${size}px;${style}">${txt}</div>`
// Claude character
let ray='';for(let i=0;i<=120;i++){const a=i/120*2*Math.PI,r=76+13*Math.cos(10*a);ray+=(i?'L':'M')+(100+r*Math.cos(a)).toFixed(1)+' '+(100+r*Math.sin(a)).toFixed(1)}
const spark=(id,x,y,s,hands=false,cls='')=>o(id,x,y,s,s,svg(200,200,`<g class="bob"><path d="${ray}Z" fill="${CLAY}" ${st}/><g class="eyes"><rect x="72" y="80" width="13" height="34" rx="6.5" fill="${INK}"/><rect x="115" y="80" width="13" height="34" rx="6.5" fill="${INK}"/></g>
${hands?`<g class="hands"><circle class="hl" cx="6" cy="138" r="19" fill="${CLAY}" ${st}/><circle class="hr" cx="194" cy="138" r="19" fill="${CLAY}" ${st}/></g>`:''}</g>`),cls)
const monitor=(id,x,y,w,col,inner='',cls='')=>o(id,x,y,w,w*.78,svg(500,390,`<path d="M205 310L190 375H310L295 310Z" fill="${W}" ${st}/><path d="M150 377H350" ${st}/><rect x="6" y="6" width="488" height="306" rx="26" fill="${col}" ${st}/><rect class="scr" x="32" y="32" width="436" height="254" rx="12" fill="${W}" ${st}/>${inner}`),cls)
const folderG=(x,y,s,col,label='')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M4 14Q4 4 14 4H50L64 20H126Q136 20 136 30V96Q136 106 126 106H14Q4 106 4 96Z" fill="${col}" ${st}/><path d="M4 40H136" ${st}/>${label?`<text x="70" y="82" text-anchor="middle" font-size="24" font-weight="700">${label}</text>`:''}</g>`
const folder=(id,x,y,w,col=LOC,label='',cls='')=>o(id,x,y,w,w*.79,svg(140,110,folderG(0,0,1,col,label)),cls)
const laptop=(id,x,y,w)=>o(id,x,y,w,w*.7,svg(400,280,`<g class="lid"><rect x="50" y="10" width="300" height="210" rx="18" fill="${LOC}" ${st}/><rect x="72" y="32" width="256" height="166" rx="8" fill="${W}" ${st}/></g><path d="M10 222H390L372 262H28Z" fill="${LOC}" ${st}/>`))
const cloudS=(id,x,y,w)=>o(id,x,y,w,w*.62,svg(500,310,`<path d="M110 290Q20 290 20 210Q20 140 90 130Q100 50 190 50Q235 10 300 28Q360 44 375 100Q480 105 480 200Q480 290 390 290Z" fill="${W}" ${st}/>`))
const phone=(id,x,y,w,inner='')=>o(id,x,y,w,w*1.8,svg(200,360,`<rect x="5" y="5" width="190" height="350" rx="32" fill="${INK}"/><rect x="18" y="22" width="164" height="316" rx="18" fill="${W}"/>${inner}`))
const house=(id,x,y,w,cls='')=>o(id,x,y,w,w*.9,svg(500,450,`<path d="M50 190V440H450V190" fill="${W}" ${st}/><path d="M14 205L250 16L486 205Z" fill="${GIT}" ${st}/><text x="250" y="160" text-anchor="middle" font-size="54" font-weight="800">GitHub</text>`),cls)
const chip=(id,x,y,w,txt,col=W,cls='')=>o(id,x,y,w,84,`<span>${txt}</span>`,'chip '+cls,`background:${col}`)
const lines=(id,s)=>`<svg class="o" id="${id}" style="left:0;top:0;width:1920px;height:1080px" viewBox="0 0 1920 1080">${s}</svg>`
const ln=(id,d,col=INK,w=8,x='')=>`<path id="${id}" d="${d}" pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="1.1" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${x}/>`
const check=(id,x,y,s)=>o(id,x,y,s,s,svg(100,100,`<circle cx="50" cy="50" r="44" fill="${GIT}" ${st}/><path d="M29 52L45 68L73 36" fill="none" ${st} stroke-width="10"/>`))
const ghost=(id,x,y,w)=>o(id,x,y,w,w*.78,svg(500,390,`<rect x="6" y="6" width="488" height="306" rx="26" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="22 20"/>`))
const code=(x,y,c)=>[180,120,150,90].map((w,i)=>`<rect class="cl" x="${x+(i%2)*18}" y="${y+i*30}" width="${w}" height="13" rx="6" fill="${c}"/>`).join('')
const icon={ // 100x70
 term:`<rect x="6" y="4" width="88" height="62" rx="10" fill="${INK}"/><path d="M22 24L34 35L22 46M44 48H62" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
 desk:`<rect x="10" y="4" width="80" height="48" rx="8" fill="${LOC}" ${st}/><path d="M34 66H66" ${st}/>`,
 edit:`<path d="M32 12L10 35L32 58M68 12L90 35L68 58M56 8L44 62" fill="none" ${st}/>`,
 web:`<circle cx="50" cy="35" r="31" fill="${CLD}" ${st}/><path d="M19 35H81M50 4Q28 35 50 66Q72 35 50 4" fill="none" ${st} stroke-width="5"/>`,
 phone:`<rect x="31" y="0" width="38" height="70" rx="9" fill="${GIT}" ${st}/><path d="M46 57H54" ${st}/>`,
 chat:`<path d="M12 6H88V50H46L28 66V50H12Z" fill="${CLAY}" ${st}/><path d="M30 28H70" ${st}/>`}
const door=(id,x,y,ic,txt)=>o(id,x,y,330,206,`<div style="width:150px;height:105px">${svg(100,70,icon[ic])}</div><b>${txt}</b>`,'door')

const S={}
S.hook=[LIL,`
${spark('h-sp',960,330,250)}
<div class="o card" id="h-card" style="left:460px;top:400px;width:1000px;height:400px"><div style="font-size:64px;font-weight:800">Where should Claude run?</div>
<div style="display:flex;gap:40px;margin-top:52px"><div class="btn" id="h-b1">Local</div><div class="btn" id="h-b2">Cloud</div></div></div>
${o('h-cur',960,930,70,90,svg(70,90,`<path d="M6 4L62 50L36 54L50 82L36 88L23 59L6 76Z" fill="#fff" ${st}/>`))}
<div class="o" id="h-l" style="left:0;top:0;width:960px;height:1080px;background:${LOC}">${T('h-lt',0,120,960,130,'Local','text-align:center')}${monitor('',480,600,620,W)}${spark('',480,545,240)}</div>
<div class="o" id="h-r" style="left:960px;top:0;width:960px;height:1080px;background:${CLD}">${T('h-rt',0,120,960,130,'Cloud','text-align:center')}${monitor('',480,600,620,W)}${spark('',480,545,240)}</div>
${o('h-q',960,560,250,250,'?','badge')}`]
S.doors=['#efeafd',`
${T('d-t1',160,56,1600,92,'Claude is the brain','text-align:center')}
${T('d-t2',160,56,1600,92,'Different doors, same Claude','text-align:center')}
${lines('d-ln',[[470,300],[470,540],[470,780],[1450,300],[1450,540],[1450,780]].map(([x,y],i)=>ln('d-l'+i,`M${x} ${y}Q${x<960?680:1240} ${y} 960 470`)).join('')+[600,960,1320].map((x,i)=>ln('d-c'+i,`M960 700Q960 850 ${x} 930`,CLAY)).join(''))}
${o('d-srv',960,690,430,230,svg(430,230,[0,1,2].map(i=>`<rect x="5" y="${5+i*74}" width="420" height="66" rx="14" fill="${i%2?'#fff':CLD}" ${st}/><circle class="led" cx="45" cy="${38+i*74}" r="10" fill="${INK}"/><circle class="led" cx="80" cy="${38+i*74}" r="10" fill="${INK}"/><path d="M230 ${38+i*74}H385" ${st}/>`).join('')))}
${spark('d-sp',960,430,300)}
${chip('d-rem',960,890,560,'Runs on remote servers',CLD)}
${door('d0',305,300,'term','Terminal')}${door('d1',305,540,'desk','Desktop app')}${door('d2',305,780,'edit','Code editor')}
${door('d3',1615,300,'web','Website')}${door('d4',1615,540,'phone','Phone')}${door('d5',1615,780,'chat','Slack')}
${chip('d-p0',600,970,300,'Gmail',CLAY)}${chip('d-p1',960,970,300,'Notion',CLAY)}${chip('d-p2',1320,970,340,'Google Drive',CLAY)}`]
S.hands=[LIL,`
${T('n-t1',160,60,1600,100,'A brain needs hands','text-align:center')}
${T('n-t2',160,60,1600,110,'Whose computer is it?','text-align:center')}
${monitor('n-m2',960,540,780,CLD)}${monitor('n-m',960,540,780,W)}
${spark('n-sp2',1420,500,240,true)}${spark('n-sp',960,480,330,true)}
${chip('n0',440,960,400,'Open files')}${chip('n1',960,960,440,'Run commands')}${chip('n2',1480,960,400,'Test its work')}
${T('n-y',100,880,800,84,'Yours?','text-align:center')}${T('n-b',1020,880,800,84,'Borrowed?','text-align:center')}`]
S.local=[LOC,`
<div class="o" style="left:0;top:905px;width:1920px;height:175px;background:#e59a1c"></div>
${T('l-t',110,130,700,210,'Local')}${T('l-s',118,370,700,72,'= your own PC')}
${chip('l0',220,560,200,'Node')}${chip('l1',455,560,220,'Python')}${chip('l2',670,560,160,'Git')}
${T('l-tl',118,625,700,42,'your installed tools','font-weight:600')}
${monitor('l-m',1330,560,1000,W)}
${spark('l-sp',1100,480,260,true)}
${folder('l-f0',1390,400,170,LOC,'app')}${folder('l-f1',1610,400,170,CLD,'site')}${folder('l-f2',1390,580,170,GIT,'notes')}
${o('l-file',1500,490,400,380,svg(260,250,`<rect x="5" y="5" width="250" height="240" rx="16" fill="#fff" ${st}/>${code(32,50,CLAY)}<text x="32" y="215" font-size="28" font-weight="700">saved</text>`))}
${check('l-ck',1690,660,100)}
<div class="o" id="l-dark" style="left:0;top:0;width:1920px;height:1080px;background:#120f26"></div>
${spark('l-sp2',1100,480,260,false,'sleep')}
${T('l-z0',1215,320,100,70,'z','color:#fff')}${T('l-z1',1275,240,100,100,'z','color:#fff')}${T('l-z2',1350,140,120,140,'z','color:#fff')}
${T('l-st',118,400,760,92,'PC sleeps,<br>work stops','color:#fff')}`]
S.cloud=[CLD,`
${T('c-t',110,90,800,210,'Cloud')}${T('c-s',118,330,800,72,'= a borrowed PC')}
${cloudS('c-cl',1330,470,1080)}
${monitor('c-m',1330,500,520,CLD)}
${chip('c-dc',1330,810,340,'Data center',LOC)}
${laptop('c-lp',440,780,560)}
${spark('c-sp',440,738,160,true)}
${o('c-bar',1330,558,360,34,`<i id="c-fill"></i>`,'bar')}
${o('c-cup',830,890,170,190,svg(170,190,`<path d="M118 80H150Q164 80 164 100Q164 130 118 134" fill="none" ${st}/><path d="M16 62H122L112 170Q110 182 98 182H40Q28 182 26 170Z" fill="#fff" ${st}/><path class="steam" d="M50 40Q40 26 52 10M86 40Q76 26 88 10" fill="none" ${st}/>`))}
${phone('c-ph',1700,760,270,`<path d="${ray}Z" fill="${CLAY}" ${st} transform="translate(50 60) scale(.5)"/><text x="100" y="205" text-anchor="middle" font-size="27" font-weight="700">Working</text><rect x="38" y="232" width="124" height="22" rx="11" fill="#dfe3ee"/><rect id="c-pf" x="38" y="232" width="124" height="22" rx="11" fill="${GIT}"/>`)}
`]
const cells=[...Array(8)].map((_,i)=>[600+(i%4)*240,515+(i>3)*250])
S.vm=[NAVY,`
${T('v-t',160,60,1600,130,'Virtual machine','text-align:center;color:#fff')}
${T('v-t2',160,215,1600,56,'or “VM” for short','text-align:center;color:#ffc23d;font-weight:600')}
${o('v-big',960,640,980,520,svg(980,520,[0,1].map(i=>`<g><path d="M30 ${125+i*270}H950" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>${[0,1,2].map(k=>`<circle cx="${70+k*48}" cy="${65+i*390}" r="14" fill="${k==0?GIT:'#fff'}" ${st}/>`).join('')}<path d="M620 ${65+i*390}H910" ${st}/></g>`).join('')),'slab')}
${T('v-one',470,590,980,84,'One giant computer','text-align:center')}
${cells.map(([x,y],i)=>o('v-c'+i,x,y,242,252,`${svg(240,250,`<g transform="translate(45 34) scale(.3)"><path d="M205 310L190 375H310L295 310Z" fill="#fff" ${st} stroke-width="16"/><rect x="6" y="6" width="488" height="306" rx="26" fill="#fff" ${st} stroke-width="18"/></g><g class="eyes"><rect x="100" y="66" width="10" height="24" rx="5" fill="${INK}"/><rect x="130" y="66" width="10" height="24" rx="5" fill="${INK}"/></g><g class="vf" >${folderG(82,166,.54,LOC)}</g>`)}`,'cell')).join('')}`]
S.why=[NAVY,`
${T('w-t',160,60,1600,110,'Why bother?','text-align:center;color:#fff')}
${[['Safe','Breaks in there,<br>not on your PC'],['Clean','Every session<br>starts fresh'],['Many at once','Without slowing<br>your PC down']].map(([a,b],i)=>`<div class="o panel" id="w${i}" style="left:${90+i*600}px;top:240px;width:540px;height:760px;background:${[CLAY,GIT,LOC][i]}"><div class="stage"></div><h3>${a}</h3><p>${b}</p></div>`).join('')}
${monitor('w-m0',360,470,330,CLD)}
${o('w-boom',360,440,250,210,svg(200,170,`<path d="M100 6L122 48L168 26L152 74L196 92L148 108L160 156L112 130L84 166L70 124L18 140L42 98L4 72L54 62L44 16L82 44Z" fill="${LOC}" ${st}/><text x="100" y="106" text-anchor="middle" font-size="32" font-weight="800">oops</text>`))}
${monitor('w-m1',960,470,380,CLD)}
${o('w-mess',960,440,270,150,svg(270,150,`<path d="M10 120Q50 10 80 90T150 60T200 110T260 30M30 40L90 30M170 20L240 130" fill="none" ${st} stroke-width="11"/>`))}
${o('w-star',960,440,170,170,svg(100,100,`<path d="M50 4Q54 46 96 50Q54 54 50 96Q46 54 4 50Q46 46 50 4Z" fill="${LOC}" ${st}/>`))}
${[0,1,2,3,4,5].map(i=>monitor('w-n'+i,1412+(i%3)*148,390+(i>2)*150,124,CLD)+spark('w-s'+i,1412+(i%3)*148,380+(i>2)*150,58)).join('')}`]
S.temp=['#0f1d3b',`
${T('t-t',160,70,1600,110,'The catch? It’s temporary','text-align:center;color:#fff')}
<div class="o" style="color:#7f9bd6;left:0;top:0">${ghost('t-g',760,620,820)}</div>
${monitor('t-m',760,620,820,CLD)}
${spark('t-sp',640,560,250,true)}
${folder('t-f0',890,500,150)}${folder('t-f1',1010,650,150,GIT)}
${o('t-clk',1450,580,340,340,svg(200,200,`<circle cx="100" cy="100" r="88" fill="#fff" ${st}/><circle id="t-pie" cx="100" cy="100" r="40" fill="none" stroke="${CLAY}" stroke-width="80" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" transform="rotate(-90 100 100)"/><path id="t-hand" d="M100 100V36" ${st} stroke-width="9"/><circle cx="100" cy="100" r="9" fill="${INK}"/>`))}
${T('t-w',360,545,800,100,'wiped','text-align:center;color:#7f9bd6')}`]
S.empty=[GIT,`
${T('e-t',160,60,1600,120,'So why GitHub?','text-align:center')}
${monitor('e-m0',480,560,680,CLD)}${T('e-l0',80,850,800,64,'New cloud computer','text-align:center')}
${monitor('e-m1',1440,560,680,LOC)}${T('e-l1',1040,850,800,64,'Your PC','text-align:center')}
${spark('e-sp',325,510,200,true)}
${T('e-0',500,480,240,64,'0 files','text-align:center')}
${folder('e-f0',1300,455,170,LOC)}${folder('e-f1',1500,455,170,CLD)}${folder('e-f2',1400,590,170,CLAY)}
${o('e-wall',960,580,120,620,svg(120,620,[...Array(10)].map((_,i)=>`<g class="brick"><rect x="${i%2?4:-14}" y="${4+i*61}" width="${i%2?56:72}" height="57" rx="6" fill="${CLAY}" ${st}/><rect x="${i%2?64:62}" y="${4+i*61}" width="${i%2?70:54}" height="57" rx="6" fill="${CLAY}" ${st}/></g>`).join('')))}`]
S.repo=['#8be6bf',`
${spark('r-sp',960,600,320,true)}${T('r-q',260,250,1400,100,'Where do I get the project?','text-align:center')}
${house('r-h',520,540,880)}
${folder('r-f',520,660,330,LOC)}
${T('r-a',1080,170,760,72,'Your project folder')}
${T('r-pl',1080,270,760,90,'+')}
${T('r-b',1080,390,760,72,'Its full history')}
${lines('r-ln',ln('r-tl','M1110 555H1720'))}
${['v1','v2','v3','v4'].map((v,i)=>o('r-d'+i,1130+i*190,555,96,96,v,'dot',i==3?`background:${CLAY}`:'')).join('')}
${o('r-tag',1390,790,600,210,'= a repo','tag')}`]
S.loop=['#e2f9ee',`
${['Clone = download a copy','Branch = a separate draft','Push = send the draft back','Merge = make it official'].map((s,i)=>T('p-h'+i,160,56,1600,96,s,'text-align:center')).join('')}
${house('p-h',350,480,540)}${folder('p-f',350,565,190,LOC)}
<div class="o" style="color:#5b7ab8;left:0;top:0">${ghost('p-g',1570,480,560)}</div>
${monitor('p-m',1570,480,560,CLD)}${spark('p-sp',1430,440,150,true)}
${lines('p-ln',ln('p-main','M700 610H1220')+ln('p-br','M800 610C870 610 850 440 940 440H1010',CLAY,10)+ln('p-mg','M1010 440C1090 440 1070 610 1140 610',CLAY,10))}
${o('p-d0',800,610,54,54,'','dot')}${o('p-d1',900,455,54,54,'','dot',`background:${CLAY}`)}${o('p-d2',1010,440,54,54,'','dot',`background:${CLAY}`)}${o('p-d3',1140,610,74,74,'','dot',`background:${GIT}`)}
${T('p-lm',690,650,220,40,'main','font-weight:600')}${T('p-lb',850,345,280,40,'your draft','font-weight:600;color:#a83a1b')}
${folder('p-c',350,565,190,LOC)}${folder('p-dr',1660,440,170,CLAY)}
${check('p-ck',350,565,130)}
${['Clone','Branch','Push','Merge'].map((s,i)=>o('p-s'+i,390+i*380,920,330,120,`<em>${i+1}</em><span>${s}</span>`,'step')).join('')}
${T('p-safe',160,56,1600,96,'Machine gone. Work safe.','text-align:center')}`]
S.opt=[LOC,`
${T('o-t',160,70,1600,120,'Working locally?','text-align:center')}
${monitor('o-m',660,620,840,W)}${spark('o-sp',540,560,250,true)}${folder('o-f',800,550,250,CLD,'')}
${house('o-h',1470,600,460)}
${lines('o-ln',`<path id="o-d" d="M1095 600H1225" stroke="${INK}" stroke-width="9" stroke-dasharray="4 24" stroke-linecap="round"/>`)}
${o('o-tag',1470,890,420,120,'optional','tag','font-size:76px')}`]
S.pick=[LIL,`
<div class="o" id="k-l" style="left:0;top:0;width:960px;height:1080px;background:${LOC}">${T('',90,90,800,150,'Go local')}
${T('k-l0',90,300,800,60,'You want to be hands on','font-size:52px;font-weight:600')}${T('k-l1',90,390,800,60,'You need files on your PC','font-size:52px;font-weight:600')}
${monitor('',400,780,560,W)}${spark('k-ls',400,725,210,true)}</div>
<div class="o" id="k-r" style="left:960px;top:0;width:960px;height:1080px;background:${CLD}">${T('',90,90,800,150,'Go cloud')}
${T('k-r0',90,300,800,60,'Hand off a task','font-weight:600')}${T('k-r1',90,390,800,60,'Walk away','font-weight:600')}
${cloudS('',480,775,760)}${monitor('',480,800,370,CLD)}${spark('k-rs',480,765,150,true)}</div>`]
S.end=[LIL,`
${T('z0',160,70,1600,110,'Same brain.','text-align:center')}${T('z1',160,70,1600,110,'Different computer.','text-align:center')}${T('z2',160,70,1600,110,'GitHub is the bridge.','text-align:center')}
${lines('z-ln',ln('z-b1','M560 760Q960 470 1360 760',INK,86)+ln('z-b2','M560 760Q960 470 1360 760',GIT,70))}
${o('z-gh',960,740,330,100,'GitHub','','font-size:72px;font-weight:800;text-align:center')}
${monitor('z-m',360,740,560,LOC)}${cloudS('z-c',1540,710,720)}${monitor('z-m2',1540,740,360,CLD)}
${T('z-l0',80,970,560,56,'Your PC','text-align:center')}${T('z-l1',1260,970,560,56,'Cloud computer','text-align:center')}
${folder('z-f',360,690,130,LOC)}
${spark('z-sp',960,380,260,true)}`]

const order=[['hook'],['doors','2a'],['hands','3a'],['local','4a'],['cloud','5a'],['vm','6a'],['why','6c'],['temp','6g'],['empty','7a'],['repo','7b'],['loop','7c'],['opt','7h'],['pick','8a'],['end','8c']]
const at={};order.forEach(([n,c])=>at[n]=c?+(C[c].s-.42).toFixed(3):0)
const film=fs.readFileSync('film.js','utf8')
// dry run to collect sound effect times
const fx=[];const stub=new Proxy(()=>stub,{get:(_,k)=>k===Symbol.toPrimitive?()=>0:stub,apply:()=>stub})
new Function('tl','C','TXT','at','total','fx','ids','W',film)(stub,C,TXT,at,total,(t,k)=>fx.push([+t.toFixed(3),k]),order.map(x=>x[0]),W0)
fs.writeFileSync('sfx.json',JSON.stringify(fx.sort((a,b)=>a[0]-b[0])))
const html=`<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=1920, height=1080"><title>Claude Code: local vs cloud</title>
<script src="assets/gsap.min.js"></script><style>
@font-face{font-family:Brico;src:url(assets/bricolage.woff2);font-weight:200 800}
@font-face{font-family:JB;src:url(assets/jbmono.woff2);font-weight:700}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1920px;height:1080px;overflow:hidden;background:${LIL}}
#root{position:relative;width:1920px;height:1080px;overflow:hidden;font-family:Brico;color:${INK}}
.scene{position:absolute;inset:0;overflow:hidden}.o{position:absolute}svg text{font-family:Brico;fill:${INK}}
.t{font-weight:800;line-height:1.05;letter-spacing:-.025em}
.card{background:#fff;border:7px solid ${INK};border-radius:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;letter-spacing:-.02em}
.btn{width:330px;height:120px;border:7px solid ${INK};border-radius:60px;font-size:56px;font-weight:700;display:flex;align-items:center;justify-content:center;background:#fff}
.badge{background:#fff;border:7px solid ${INK};border-radius:50%;font-size:180px;font-weight:800;display:flex;align-items:center;justify-content:center}
.chip{border:7px solid ${INK};border-radius:42px;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:700;white-space:nowrap}
.door{background:#fff;border:7px solid ${INK};border-radius:32px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-size:40px}
.bar{background:#dfe3ee;border:6px solid ${INK};border-radius:17px;overflow:hidden}.bar i{display:block;height:100%;width:100%;background:${GIT};transform-origin:0 50%}
.slab{background:#a9caff;border:7px solid ${INK};border-radius:36px}.cell{background:#a9caff;border-radius:4px}
.panel{border:7px solid ${INK};border-radius:44px;padding:28px;text-align:center}.panel .stage{height:380px;border-radius:24px;background:#eef3ff;border:7px solid ${INK};margin-bottom:34px}
.panel h3{font-size:70px;white-space:nowrap;font-weight:800;letter-spacing:-.025em;line-height:1}.panel p{font-size:46px;font-weight:600;line-height:1.15;margin-top:20px}
.dot{border:7px solid ${INK};border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font:700 32px JB}
.tag{background:${INK};color:#fff;border-radius:40px;display:flex;align-items:center;justify-content:center;font-size:128px;font-weight:800;letter-spacing:-.025em}
.step{background:#fff;border:7px solid ${INK};border-radius:60px;display:flex;align-items:center;gap:22px;padding:0 16px;font-size:54px;font-weight:700}
.step em{font:700 42px JB;width:76px;height:76px;border-radius:50%;background:${INK};color:#fff;display:flex;align-items:center;justify-content:center}
.sleep .eyes{transform:scaleY(.18);transform-origin:100px 97px}
</style></head><body><div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1920" data-height="1080">
${order.map(([n],i)=>{const s=at[n],e=i<order.length-1?at[order[i+1][0]]+.75:total;return `<section class="scene clip" id="${n}" data-start="${s}" data-duration="${(e-s).toFixed(3)}" data-track-index="${i%2}" style="z-index:${i+1};background:${S[n][0]}">${S[n][1]}</section>`}).join('\n')}
<audio id="a-voice" src="assets/voice.flac" data-start="0" data-duration="${total}" data-track-index="3" data-volume="1"></audio>
<audio id="a-music" src="assets/music.flac" data-start="0" data-duration="${total}" data-track-index="4" data-volume="0.8"></audio>
<audio id="a-sfx" src="assets/sfx.flac" data-start="0" data-duration="${total}" data-track-index="5" data-volume="0.7"></audio>
</div><script>
const tl=gsap.timeline({paused:true});
(function(tl,C,TXT,at,total,fx,ids,W){${film}
})(tl,${JSON.stringify(C)},${JSON.stringify(TXT)},${JSON.stringify(at)},${total},()=>{},${JSON.stringify(order.map(x=>x[0]))},${JSON.stringify(W0)});
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;tl.seek(0);
</script></body></html>`
fs.writeFileSync('index.html',html)
