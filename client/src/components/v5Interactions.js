'use strict';

/** Initialise the V5 browser-only interactions after its React markup is mounted. */
export function startV5Interactions(){
const listeners=new AbortController();
let disposed=false;
const el = id => document.getElementById(id);
const root = document.documentElement;
function themeLabel(){
  el('theme').setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode');
}
themeLabel();
el('theme').onclick=()=>{
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('adi-color',root.dataset.theme)}catch{}
  themeLabel();
};
const timeFmt=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:true});
function clock(){el('clock').textContent=timeFmt.format(new Date())+' IST';el('clock').dateTime=new Date().toISOString()}
clock();const clockTimer=setInterval(clock,15000);
let copiedTimer;
el('copy').onclick=async()=>{
  const address=el('email').textContent;
  let success=false;
  try{await navigator.clipboard.writeText(address);success=true}
  catch{
    const area=document.createElement('textarea');
    area.style.cssText='position:fixed;top:0;opacity:0';area.value=address;
    document.body.append(area);area.select();
    try{success=document.execCommand('copy')}catch{}
    area.remove();el('copy').focus({preventScroll:true});
    if(!success){const range=document.createRange();range.selectNodeContents(el('email'));const sel=getSelection();sel.removeAllRanges();sel.addRange(range)}
  }
  el('copied').textContent=success?'Copied':'Selected';
  clearTimeout(copiedTimer);copiedTimer=setTimeout(()=>el('copied').textContent='',2000)
};
const projects=[
 ['SpeakFlow','Speech coaching',
 'Ever finish a practice talk and wonder how many times you said “um”? SpeakFlow turns a recording into a review you can use before the next take.',
 'The React interface captures the practice session. A Python API handles analysis, with Azure Blob Storage for recordings and MongoDB for session data.',
 'React · FastAPI · MongoDB · Azure Blob Storage','Speakflow','https://speakflow-jet.vercel.app/'],
 ['TeachNest','Peer learning · Hackathon',
 'The student who helps you debug a project rarely gets credit for teaching. TeachNest explores how that contribution could count.',
 'A Next.js interface connects to smart contracts on the Monad testnet. The contracts record learning credits and reputation for verified teaching contributions.',
 'Next.js · Tailwind CSS · Solidity · Hardhat','TeachNest',null],
 ['Parivahan Path','Public services · Hackathon',
 'Someone renewing a driving licence knows what they need to do. Why should they have to know which department or form to start with?',
 'This unofficial prototype starts with a request in plain language. A few follow-up questions lead to a document checklist, an application review and status tracking.',
 'Next.js · TypeScript · Tailwind CSS','Build_What','https://buildwhat-seven.vercel.app/']
];
const modal=el('project-dialog');
for(const btn of document.querySelectorAll('.project')){
  btn.onclick=()=>{
    const [name,cat,problem,approach,tech,repo,demo]=projects[btn.dataset.project];
    for(const [id,value] of [['project-name',name],['category',cat],['problem',problem],['approach',approach],['tools',tech]])el(id).textContent=value;
    el('source').href='https://github.com/Aditya4453/'+repo;
    el('demo').hidden=!demo;
    if(demo)el('demo').href=demo;else el('demo').removeAttribute('href');
    modal.showModal();modal.scrollTop=0
  }
}
el('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
// Two original miniatures. Build PCM off the main thread only after a play request.
function compose(index){
 const rate=22050,beat=index?.9:.8,N=rate*beat*80,pcm=new Float32Array(N);
 const chords=index?[[41,53,57,60,64,67],[40,52,55,59,62,67],[38,50,53,57,60,64],[43,53,57,59,62,67]]:
 [[38,50,54,57,61,64],[37,49,52,56,59,64],[35,47,50,54,57,61],[33,45,52,55,59,62]];
 const melody=index?[[72,76,79,76],[71,74,67,64],[69,72,76,81],[79,74,71,69]]:
 [[69,73,76,78],[76,71,68,64],[66,69,73,76],[74,71,69,64]];
 const tau=2*Math.PI,table=Float32Array.from({length:8192},(_,i)=>Math.sin(i*tau/8192));
 let seed=793;const noise=()=>((seed=Math.imul(1664525,seed)+1013904223|0)/2147483648);
 function note(t,n,d,v,bass=false){
   const start=Math.floor(rate*t),count=Math.min(N-start,Math.floor(rate*d));
   const step=8192*440*Math.pow(2,(n-69)/12)/rate;
   let env=0,fade=Math.exp(-3.3/(rate*d)),edge=1,phase=0;
   for(let i=0;i<count;i++){
     env=i<220?i/220:env*fade;
     phase+=step*(1+.0019*table[(i*1.3)&8191]);
     const y=table[phase&8191]+.22*table[(phase*2.002)&8191]+(bass?0:.21*edge*table[(phase*3.01)&8191]+.085*table[(phase*.998)&8191]);
     pcm[start+i]+=v*y*env*Math.min(1,(count-i)/900);edge*=.99973;
   }
 }
 function drum(t,type,v){
   const start=Math.floor(rate*t),count=Math.min(N-start,Math.ceil(rate*(type===0?.32:type===1?.2:.09)));
   let a=1,k=1,phase=0,prev=0;
   for(let i=0;i<count;i++){
     const x=noise();phase+=19+36*k;k*=.9988;
     const sound=type===0?table[phase&8191]:type===1?.49*x+.34*table[(i*70)&8191]:x-prev;
     pcm[start+i]+=a*v*sound*Math.min(1,i/38);a*=type===0?.99925:type===1?.99865:.9975;prev=x;
   }
 }
 for(let bar=0;bar<20;bar++){
   const t=bar*4*beat, c=chords[bar%4],m=melody[bar%4];
   c.slice(1).forEach((n,j)=>note(t+j*.026,n,beat*4.4,.052));
   note(t,c[0],beat*3.15,.125,true);
   if(bar%2===0)note(t+beat*2.72,c[0]+7,beat*.95,.065,true);
   if(bar%4!==0||bar>=4){
     const phrase=bar%3===1?[.53,1.55,2,3.52]:bar%3===2?[0,1,2.54]:[.56,2.03];
     phrase.forEach((x,j)=>note(t+beat*x,m[(j+(bar>=12?1:0))%4],beat*1.95,.068));
   }
   if(bar>=4&&bar<18){
     drum(t,0,.155);drum(t+2.55*beat,0,.11);
     [1.03,3.03].forEach(k=>drum(t+k*beat,1,.082));
     for(let j=0;j<8;j++) drum(t+(j/2+(j%2?.055:0))*beat,2,j%2?.016:.008);
   }
 }
 let low=0;const delay=Math.floor(.75*beat*rate);
 for(let i=0;i<N;i++){
   low+=.53*(pcm[i]+noise()*.0026+(i>=delay?pcm[i-delay]*.14:0)-low);
   pcm[i]=Math.tanh(low*1.2)*Math.min(1,i/1000,(N-i)/(rate*2.7))
 }
 return pcm
}
const titles=['Jaipur at Dusk','Window Seat'],durations=[64,72];
let track=0,where=0,started=0,ctx,node,playing=false,ticket=0;
const buffers=[];
function songBuffer(n){
 if(!buffers[n])buffers[n]=new Promise((resolve,reject)=>{
   function finish(pcm){
     const buf=ctx.createBuffer(1,pcm.length,22050);
     buf.copyToChannel(pcm,0);resolve(buf);
   }
   let worker,url;
   const clean=()=>{worker?.terminate();if(url)URL.revokeObjectURL(url)};
   function fallback(){clean();try{finish(compose(n))}catch(e){reject(e)}}
   try{
     const code='const a=('+compose.toString()+')('+n+');postMessage(a,[a.buffer])';
     url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
     worker=new Worker(url);
     worker.onmessage=e=>{clean();finish(e.data)};worker.onerror=fallback;
   }catch{fallback()}
 });
 return buffers[n];
}
const fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
function position(){return node?Math.min(durations[track],where+ctx.currentTime-started):where}
function draw(){
 const t=position();el('elapsed').textContent=fmt(t);el('seek').value=t;el('seek').setAttribute('aria-valuetext',fmt(t)+' of '+fmt(durations[track]));
}
function state(on){
 playing=on;document.body.classList.toggle('playing',on);
 el('play').setAttribute('aria-label',on?'Pause music':'Play music');
}
function stop(){
 ticket++;if(node){where=position();node.onended=null;node.stop();node.disconnect();node=null}
 state(false);draw()
}
async function play(){
 const id=++ticket;state(true);el('audioError').textContent='';
 try{
   ctx??=new (window.AudioContext||window.webkitAudioContext)();
   await ctx.resume();if(id!==ticket)return;
   const audio=await songBuffer(track);if(id!==ticket)return;
   if(where>=durations[track])where=0;
   const src=ctx.createBufferSource();src.buffer=audio;src.connect(ctx.destination);
   src.onended=()=>{if(src!==node)return;node=null;src.disconnect();where=0;state(false);draw()};
   started=ctx.currentTime;node=src;src.start(0,where);
 }catch{state(false);el('audioError').textContent='Audio unavailable. Open this file in a browser with audio enabled.'}
}
function change(){
 const resume=playing;stop();where=0;track=1-track;
 el('song').textContent=titles[track];el('track').textContent='Lo-fi instrumental · 0'+(track+1)+' / 02';
 el('length').textContent=fmt(durations[track]);el('seek').max=durations[track];draw();
 if(resume)play()
}
el('play').onclick=()=>playing?stop():play();
el('prev').onclick=el('next').onclick=change;
let resumeSeek=false;
el('seek').oninput=e=>{const target=+e.target.value;if(playing){resumeSeek=true;stop()}where=target;draw()};
el('seek').onchange=()=>{if(resumeSeek){resumeSeek=false;play()}};
draw();const playerTimer=setInterval(()=>{if(node)draw()},200);
// Scroll distance and timeline position share one coordinate. The browser handles vertical input.
const journey=el('journey'), pin=journey.querySelector('.pin'),route=el('route');
const cards=[...route.querySelectorAll('li')], reduce=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=(v,low=0,high=1)=>Math.max(low,Math.min(high,v));
const edge=()=>Math.max(0,route.scrollWidth-route.clientWidth);
let startAt=0,run=0,riding=false,points=[],pointer=null,raf=0,layoutFrame=0;
let rails=[],lastHint='',lastRange='',lastLeft=-1;
const viewport=()=>document.documentElement.clientHeight;
const topOnPage=node=>node.getBoundingClientRect().top+window.scrollY;
const docWidth=()=>document.documentElement.clientWidth;
const selectedStop=()=>points.reduce((chosen,x,i)=>Math.abs(route.scrollLeft-x)<Math.abs(route.scrollLeft-points[chosen])?i:chosen,0);
function mark(){
 const x=route.scrollLeft;
 if(x===lastLeft)return;
 lastLeft=x;
 const w=route.clientWidth,numbers=[];
 cards.forEach((item,i)=>{
   const fraction=(Math.min(item.offsetLeft+item.offsetWidth,x+w)-Math.max(x,item.offsetLeft))/item.offsetWidth;
   item.classList.toggle('seen',fraction>.105);
   if(fraction>=.50)numbers.push(i+1);
 });
 const label=numbers.length>1?numbers[0]+'–'+numbers[numbers.length-1]:numbers[0]||selectedStop()+1;
 const status=label+' / '+cards.length;
 if(status!==lastRange){el('range').textContent=status;lastRange=status}
 el('backstop').disabled=x<1.8;el('nextstop').disabled=x>=edge()-1.8;
 const hint=riding?(x>=edge()-2?'Keep walking':x<3?'Scroll to explore':'Follow the line'):'Swipe or use arrows';
 if(hint!==lastHint){lastHint=hint;el('hint').textContent=hint;el('hint').previousElementSibling.style.rotate=(!riding||hint==='Follow the line')?'-90deg':'0deg'}
}
function setTravel(x,smooth){
 const behavior=smooth&&!reduce.matches?'smooth':'instant';
 if(!riding)route.scrollTo({left:clamp(x,0,edge()),behavior});
 else window.scrollTo({top:startAt+run*clamp(x/edge()),behavior})
}
function gotoCard(index){setTravel(points[clamp(index,0,points.length-1)],true)}
el('backstop').onclick=()=>gotoCard(selectedStop()-1);
el('nextstop').onclick=()=>gotoCard(selectedStop()+1);
route.onkeydown=e=>{
 const choices={ArrowLeft:selectedStop()-1,ArrowRight:selectedStop()+1,Home:0,End:points.length-1};
 if(Object.hasOwn(choices,e.key)){e.preventDefault();gotoCard(choices[e.key])}
};
route.addEventListener('wheel',e=>{
 if(!riding||e.ctrlKey||e.altKey)return;
 const amt=e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX;
 if(!amt||(!e.shiftKey&&Math.abs(e.deltaY)>Math.abs(amt)))return;
 e.preventDefault();setTravel(route.scrollLeft+amt*(e.deltaMode===1?16:1),false)
},{passive:false,signal:listeners.signal});
route.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary||(!riding&&e.pointerType!=='mouse'))return;
 pointer={start:e.clientX,pos:route.scrollLeft,id:e.pointerId,index:selectedStop(),moved:false};
 route.setPointerCapture(e.pointerId);route.classList.add('drag')
};
route.onpointermove=e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 const dx=pointer.start-e.clientX;
 if(!pointer.moved&&Math.abs(dx)<5)return;
 pointer.moved=true;setTravel(pointer.pos+dx,false)
};
function release(e){
 if(!pointer||pointer.id!==e.pointerId)return;
 const p=pointer;pointer=null;route.classList.remove('drag');
 if(!p.moved||e.type==='pointercancel')return;
 const dx=p.start-e.clientX;
 let target=clamp(p.pos+dx,0,edge());
 let index=points.reduce((o,x,i)=>Math.abs(x-target)<Math.abs(points[o]-target)?i:o,0);
 if(Math.abs(dx)>36&&index===p.index)index+=Math.sign(dx);
 gotoCard(index)
}
route.onpointerup=route.onpointercancel=route.onlostpointercapture=release;
route.addEventListener('scroll',()=>{if(!riding)mark()},{passive:true,signal:listeners.signal});
// Break the orange cable into short parts so that scrolling only repaints a nearby stroke.
const ns='http://www.w3.org/2000/svg';
function wireBox(id){
 const svg=el(id),box=svg.parentNode,r=box.getBoundingClientRect(),width=docWidth(),height=r.height;
 svg.replaceChildren();
 svg.style.left=-r.left+'px';svg.style.top='0px';
 svg.setAttribute('width',width);svg.setAttribute('height',height);
 const origin=topOnPage(box);
 function line(d,from,to,phase=null){
   const path=document.createElementNS(ns,'path');
   path.setAttribute('d',d);svg.appendChild(path);
   if(phase==='guide'){path.setAttribute('class','guide-rail');return}
   if(reduce.matches)return;
   const len=path.getTotalLength();path.style.strokeDasharray=len+' '+(len+2);
   rails.push({path,len,from:origin+from,to:origin+to,phase,old:-1})
 }
 function dot(x,y,size){
   const c=document.createElementNS(ns,'circle');c.setAttribute('class','knot');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',size);svg.appendChild(c)
 }
 return {line,dot,r,height,width}
}
// One clock draws the lead to the headphones, then pays out the first loop at the shoe.
// Scrolling can advance this one-off opening. Returning to the top never replays it.
const leads=[...document.querySelectorAll('.hero-art path[pathLength]')];
let began=null,elapsed=0,threadTiming=null,oldLead=-1,lastMarkerX=-Infinity;
const progress=(v,a,b)=>clamp((v-a)/Math.max(1,b-a));
const gentle=t=>t*t*(3-2*t);
function advanceThread(y){
 const t=threadTiming,now=performance.now();
 if(began===null)began=now;
 const finish=1700;
 elapsed=reduce.matches?finish:Math.min(finish,Math.max(elapsed,now-began,finish*clamp(y/(t.homeEnd*.9))));
 const head=gentle(progress(elapsed,0,980));
 if(oldLead!==head){
   for(const path of leads){
     path.style.strokeDashoffset=1-head;
     path.style.visibility=head?'visible':'hidden'
   }
   oldLead=head
 }
 if(elapsed<finish)schedule();
 const firstLoop=gentle(progress(elapsed,1010,finish));
 const shoe=t.loop*firstLoop+(1-t.loop)*progress(y,0,t.homeEnd)*firstLoop;
 const rail=reduce.matches?1:progress(y,t.enter,t.exit);
 const cursor=rail*t.width+route.scrollLeft;
 if(cursor!==lastMarkerX){
   cards.forEach((card,i)=>card.classList.toggle('reached',reduce.matches||cursor>=t.marks[i]));
   lastMarkerX=cursor
 }
 return {
   shoe,
   down:progress(y,t.homeEnd,t.turn),
   across:progress(y,t.turn,t.bend),
   join:progress(y,t.bend,t.enter),
   rail,
   leave:progress(y,t.exit,t.resume),
   resume:progress(y,t.resume,t.resumeEnd)
 }
}

function drawCable(){
 rails=[];
 const w=docWidth(),phone=w<=720,scale=Math.min(w/1440,1.15);
  // Measure once per reflow in document coordinates. The sticky panel itself moves,
 // so derive every boundary from the unpinned section and its travel distance.
 const vh=viewport(),workStart=topOnPage(el('work')),j=topOnPage(journey);
 const about=topOnPage(el('about')),rBox=route.getBoundingClientRect();
 const railY=rBox.top-pin.getBoundingClientRect().top+13;
 const homeEnd=Math.max(vh*.13,workStart-vh*.79);
 const gap=phone?42:Math.max(72,Math.min(137,w*.088));
 const turn=Math.max(homeEnd+60,j-gap-vh*.84);
 const bend=Math.max(turn+60,j-vh*.62);
 const enter=Math.max(bend+55,j+railY-vh*.71);
 const exit=riding?startAt+run:Math.max(enter+70,j+railY-vh*.39);
 const resume=Math.max(exit+65,about-vh*.66);
 threadTiming={homeEnd,turn,bend,enter,exit,resume,loop:phone ? .32 : .77,
    resumeEnd:about+el('about').getBoundingClientRect().height-144-vh*.92,
    width:rBox.width,marks:cards.map(card=>card.getBoundingClientRect().left-rBox.left+route.scrollLeft+9)};
 lastMarkerX=-Infinity;

 const left=Math.max(8,(w-el('work').clientWidth)*.25),right=w-left;
 {
   const {line,height:h,r}=wireBox('shoestring');
   const art=document.querySelector(phone?'.hero-art .phone':'.hero-art .wide').getBoundingClientRect();
   const x=art.left+art.width*(phone?370/390:864/1440),y=art.top-r.top+art.height*(phone?368/433:407/510);
   const z=Math.min((h-y)*.9,275,w*.17),d=right-x;
   const path=phone?
    `M${x} ${y} C${x+d*.85} ${y-8} ${right} ${y+12} ${right} ${y+62} S${right-7} ${h-94} ${right} ${h+.5}`:
    `M${x} ${y} C${x+d*.1} ${y-21*scale} ${x+d*.21} ${y+z*.25} ${x+d*.39} ${y+z*.36} C${x+d*.65} ${y+z*.46} ${x+d*.65} ${y+z*.72} ${x+d*.53} ${y+z*.62} C${x+d*.43} ${y+z*.5} ${x+d*.79} ${y+z*.2} ${right-d*.06} ${y+z*.56} C${right} ${y+z*.70} ${right} ${h-99} ${right} ${h+.5}`;
   line(path,0,0,'shoe')
 }
 {
   const {line,height:h}=wireBox('work-cable');
   const q=phone?42:Math.max(72,Math.min(137,w*.088)),t=h-q;
   const a=phone?19:Math.min(50,w*.04);
   line(`M${right} 0 C${right-8} ${t*.36} ${right+6} ${t*.58} ${right} ${t-a}`,0,0,'down');
   line(`M${right} ${t-a} Q${right} ${t} ${right-a} ${t} C${.79*w} ${t+1.1*a} ${.71*w} ${t-.94*a} ${.77*w} ${t-.66*a} C${.84*w} ${t-.3*a} ${.68*w} ${t+.47*a} ${.5*w} ${t} S${w*.28} ${t+1.1*a} ${left+a} ${t} Q${left} ${t-.16*a} ${left} ${t+a} L${left} ${h+.5}`,0,0,'across')
 }
 {
   const {line,height:h}=wireBox('journey-cable'),y=railY,rx=rBox.left,ex=rBox.right;
   const track=`M${rx} ${y} H${ex}`;
   line(track,0,0,'guide');
   line(`M${left} 0 V${y-23} Q${left} ${y} ${rx} ${y}`,0,0,'join');
   line(track,0,0,'rail');
   line(`M${ex} ${y} Q${right} ${y} ${right} ${y+24} V${h+.5}`,0,0,'leave')
 }
 {
   const {line,height:h}=wireBox('about-cable'),s=Math.min(46,w*.044),y=h-9;
   line(`M${right} 0 C${right-10} ${h*.28} ${right+7} ${h*.57} ${right} ${y-s}`,0,h-144,'resume')
   line(`M${right} ${y-s} Q${right} ${y} ${right-s} ${y} C${w*.72} ${y-1.4*s} ${w*.57} ${y+1.3*s} ${w*.34} ${y} C${w*.20} ${y-.95*s} ${w*.29} ${y-.99*s} ${w*.29} ${y-.26*s} S${w*.15} ${y+.87*s} ${left+s} ${y} Q${left} ${y-s*.38} ${left} ${h+.5}`,h-145,h)
 }
 {
   const {line,height:h}=wireBox('contact-cable'),a=phone?9:Math.min(w*.06,125),o=phone?7:Math.min(17,w*.011);
   line(`M${left} 0 C${left} ${h*.24} ${left+a} ${h*.3} ${left+a} ${h*.45} S${o} ${h*.75} ${o} ${h+.5}`,0,h)
 }
 {
   const {line,height:h}=wireBox('room-cable'),o=phone?7:Math.min(17,w*.011);
   line(`M${o} 0 C${o} ${h*.34} ${o*.6} ${h*.68} ${o} ${h+.5}`,0,h-130)
 }
 {
   const {line,r,dot}=wireBox('last-cable'),o=phone?7:Math.min(17,w*.011);
   const shoe=document.querySelector('.little-adi').getBoundingClientRect();
   const y=shoe.bottom-r.top-shoe.width*.056,x=w/2,k=phone?11:20,m=w*.226;
   line(`M${o} 0 Q${o} ${y+10} ${m-2*k} ${y} Q${m-k} ${y+2} ${m} ${y+.16*k} C${m-2.3*k} ${y-1.4*k} ${m-.5*k} ${y-2.9*k} ${m} ${y-1.25*k} C${m+.8*k} ${y-3.1*k} ${m+2.25*k} ${y-1.36*k} ${m} ${y+.16*k} Q${x-40} ${y-5} ${x} ${y}`,-130,y);
   line(`M${w-x} ${y} C${w*.64} ${y-13} ${w*.76} ${y+20} ${w-o-18} ${y}`,y-1,y+98);
   dot(w-o-18,y,4)
 }
}
function paint(){
 raf=0;
 const y=window.scrollY;
 if(riding){
   const x=clamp((y-startAt)/run)*edge();
   if(Math.abs(x-route.scrollLeft)>.5)route.scrollLeft=x;
 }
 mark();
 const pen=y+viewport()*.92,atEnd=y+viewport()>=document.documentElement.scrollHeight-4;
 const sequence=advanceThread(y);

 for(const seg of rails){
   const fraction=atEnd?1:seg.phase?sequence[seg.phase]:clamp((pen-seg.from)/(seg.to-seg.from));
   if(fraction!==seg.old){
     if(!fraction||seg.old<=0)seg.path.style.visibility=fraction?'visible':'hidden';
     seg.path.style.strokeDashoffset=(1-fraction)*seg.len;seg.old=fraction
   }
 }
}
function schedule(){if(!disposed&&!raf)raf=requestAnimationFrame(paint)}
function layout(){
 layoutFrame=0;
 if(document.querySelector('.expanded'))return;
 const h=pin.offsetHeight,available=viewport(),slack=Math.max(0,h-available);
 riding=!reduce.matches&&edge()>0&&available>=425&&slack<Math.max(135,available*.3);
 const off=riding?-Math.round(slack*.54):0;
 run=riding?Math.round(edge()*(docWidth()<=720?1.04:.92)):0;
 journey.style.setProperty('--panel-height',h+'px');
 journey.style.setProperty('--run',run+'px');
 journey.style.setProperty('--offset',off+'px');
 journey.classList.toggle('riding',riding);
 startAt=topOnPage(journey)-off;
 points=[...new Set(cards.map(c=>Math.min(c.offsetLeft,edge())))];
 lastLeft=-1;drawCable();paint()
}
function queueLayout(){if(!disposed&&!layoutFrame)layoutFrame=requestAnimationFrame(layout)}
window.addEventListener('scroll',schedule,{passive:true,signal:listeners.signal});
window.addEventListener('resize',queueLayout,{passive:true,signal:listeners.signal});
window.addEventListener('pageshow',queueLayout,{signal:listeners.signal});
reduce.addEventListener('change',queueLayout,{signal:listeners.signal});
const sizeWatch=new ResizeObserver(queueLayout);
[el('home'),el('work'),pin,route,el('about'),el('contact'),el('room'),document.querySelector('footer')].forEach(s=>sizeWatch.observe(s));
layout();route.classList.add('animate-stops');document.fonts.ready.then(queueLayout);

// Bedroom lighting and audio are independent so a quiet visit can stay silent.
const studio=el('studio'),bed=el('bedroom');
function toggleSpot(id,on,tip){
 const button=el(id);button.setAttribute('aria-pressed',on);button.querySelector('span').textContent=tip;
 el(id+'-control')?.setAttribute('aria-pressed',on)
}
el('lamp-control').onclick=el('lamp').onclick=()=>{
 const dim=bed.classList.toggle('dimmed');
 toggleSpot('lamp',!dim,dim?'Light lamp':'Dim lamp')
};
el('laptop').onclick=()=>el('play').click();
const laptopWatcher=new MutationObserver(()=>toggleSpot('laptop',playing,playing?'Pause music':'Play music'));
laptopWatcher.observe(document.body,{attributes:true,attributeFilter:['class']});
const drops=el('drops').getContext('2d'),streaks=Array.from({length:180},()=>[160+Math.random()*600,Math.random()*300,5+Math.random()*14,Math.random()*.28+.15]);
let rainOn=false,visible=false,frameId=0,rainNode=null,rainMix=null;
function paintRain(t=0){
 frameId=0;if(!rainOn||!visible||document.hidden)return;
 drops.clearRect(0,0,1000,500);
 for(const [x,y,h,s] of streaks){
   const top=(y+t*s)%300;
   const left=x-top*.13;
   drops.strokeStyle='rgba(205,228,255,'+(s*.95)+')';
   drops.lineWidth=h/15;drops.beginPath();drops.moveTo(left,top);drops.lineTo(left-1.8,top+h);drops.stroke();
 }
 if(!reduce.matches)frameId=requestAnimationFrame(paintRain);
}
function refreshRain(){cancelAnimationFrame(frameId);paintRain()}
const roomWatcher=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refreshRain()});
roomWatcher.observe(bed);
document.addEventListener('visibilitychange',refreshRain,{signal:listeners.signal});reduce.addEventListener('change',refreshRain,{signal:listeners.signal});
function rainSound(){
 if(!rainOn){
   if(rainNode){
     const t=ctx.currentTime;
     rainMix.gain.setTargetAtTime(0,t,.075);rainNode.stop(t+.55);rainNode=null;
   }
   return;
 }
 try{
   ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume().catch(()=>{});
   const noise=ctx.createBuffer(2,ctx.sampleRate*6,ctx.sampleRate);
   for(let ch=0;ch<2;ch++){
     const stream=noise.getChannelData(ch);
     let slow=0,fast=0,pat=0;
     for(let i=0;i<stream.length;i++){
       const n=Math.random()*2-1;
       slow=.975*slow+.025*n;fast=.74*fast+.26*n;
       pat=Math.random()<.00075?.24+Math.random()*.18:pat*.997;
       stream[i]=slow*1.95+fast*(.35+pat)+n*.034;
     }
   }
   rainNode=ctx.createBufferSource();rainNode.buffer=noise;rainNode.loop=true;
   rainMix=ctx.createGain();rainMix.gain.value=0;rainMix.gain.setTargetAtTime(.12,ctx.currentTime,.35);
   rainNode.connect(rainMix);rainMix.connect(ctx.destination);rainNode.start()
 }catch{el('audioError').textContent='This browser can show rain but cannot play the sound.'}
}
el('rain-control').onclick=el('rain').onclick=()=>{
 rainOn=!rainOn;bed.classList.toggle('raining',rainOn);
 toggleSpot('rain',rainOn,rainOn?'Stop rain':'Add rain');rainSound();refreshRain();
};
const notebook=el('notebook');
const notes=[
 ['On a walk','A question for the next walk: what would I build if I had the whole afternoon and nobody needed to see it?'],
 ['On editing','Watch the cut with the sound off. Then close your eyes and listen. Which moment do you remember both times?'],
 ['On building','Before adding another button, watch someone try the first one.']
];
let current=0;
function openPage(i){
 current=i%notes.length;el('note-title').textContent=notes[current][0];el('note-copy').textContent=notes[current][1];el('note-number').textContent='0'+(current+1)+' / 03';
 el('page-next').firstChild.textContent=current===2?'First page ':'Next page ';
}
el('shelf').onclick=el('shelf-control').onclick=()=>{openPage(current);notebook.showModal()};
el('shut').onclick=()=>notebook.close();el('page-next').onclick=()=>openPage(current+1);
notebook.onclick=e=>{
 const r=notebook.getBoundingClientRect();
 if(e.target===notebook&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))notebook.close()
};
let expanded=false,scrollBefore=0;
const others=[...document.querySelectorAll('main > :not(#room):not(dialog),footer,.skip,#room > :not(.room-layout),.room-layout > .margin')];
function enlarge(value){
 if(value){scrollBefore=window.scrollY;studio.parentElement.style.minHeight=studio.parentElement.offsetHeight+'px'}
 else studio.parentElement.style.removeProperty('min-height');
 expanded=value;studio.classList.toggle('expanded',value);
 others.forEach(item=>item.inert=value);
 el('expand').setAttribute('aria-pressed',value);
 el('expand').querySelector('span').textContent=value?'Exit':'Expand';
 el('expand').focus({preventScroll:true});
 if(!value)window.scrollTo({top:scrollBefore,behavior:'instant'});
}
el('expand').onclick=()=>enlarge(!expanded);
document.addEventListener('keydown',e=>{
 if(!expanded||notebook.open)return;
 if(e.key==='Escape'){e.preventDefault();enlarge(false)}
 if(e.key==='Tab'){
  const first=el('lamp'),last=el('next');
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 }
},{signal:listeners.signal});

// Only reveal content as it enters; a small scroll reversal never restarts an animation.
let watcher;
const entries=[
 ['#work .section-top > *',65],['.projects article',68],['.journey-top > *',55],['.route',0],['.route-bottom',0],
 ['#about .frame',0],['#about h2,#about p,#about .links',48],
 ['#contact > :not(svg)',55],['#room > .aside,#room > h2',70],['.bedroom,.room-tools,.player',45],
 ['.leftprint > *,.rightprint > *',42],['.quiet-msg',0],['.farewell p,.signoff',48]
];
function reveal(){
 watcher?.disconnect();
 const noMotion=reduce.matches||!('IntersectionObserver' in window);
 if(!noMotion)watcher=new IntersectionObserver(items=>{
   for(const item of items){
     if(item.isIntersecting||item.boundingClientRect.top<0)item.target.classList.remove('waiting');
     else if(item.boundingClientRect.top>viewport()*.65)item.target.classList.add('waiting')
   }
 },{rootMargin:'0px 0px -14px 0px',threshold:0});
 for(const [selector,gap] of entries){
   document.querySelectorAll(selector).forEach((item,i)=>{
     item.classList.toggle('rise',!noMotion);
     item.classList.toggle('waiting',!noMotion&&item.getBoundingClientRect().top>=viewport()*.98);
     item.style.setProperty('--delay',Math.min(140,i*gap)+'ms');
     if(!noMotion)watcher.observe(item)
   })
 }
}
reveal();reduce.addEventListener('change',reveal,{signal:listeners.signal});
document.addEventListener('focusin',e=>e.target.closest('.waiting')?.classList.remove('waiting'),{signal:listeners.signal});
const message=el('quiet-msg');
function roomThought(){
 const text=rainOn?'Let the rain do the talking.':bed.classList.contains('dimmed')?'A little less light. A little more room to breathe.':playing?'Nothing to finish before the song ends.':'Stay for another song, if you like.';
 if(message.textContent===text)return;
 message.textContent=text;
 message.classList.remove('changing');
 requestAnimationFrame(()=>message.classList.add('changing'));
}
const thoughtWatcher=new MutationObserver(roomThought);
const bodyThoughtWatcher=new MutationObserver(roomThought);
thoughtWatcher.observe(bed,{attributes:true,attributeFilter:['class']});
bodyThoughtWatcher.observe(document.body,{attributes:true,attributeFilter:['class']});

return ()=>{
 disposed=true;
 listeners.abort();
 clearInterval(clockTimer);clearInterval(playerTimer);
 cancelAnimationFrame(raf);cancelAnimationFrame(layoutFrame);cancelAnimationFrame(frameId);
 sizeWatch.disconnect();roomWatcher.disconnect();laptopWatcher.disconnect();thoughtWatcher.disconnect();bodyThoughtWatcher.disconnect();watcher?.disconnect();
 if(node){node.onended=null;node.stop();node.disconnect();node=null}
 if(rainNode){rainNode.stop();rainNode.disconnect();rainNode=null}
 try{ctx?.close()}catch{}
};
}
