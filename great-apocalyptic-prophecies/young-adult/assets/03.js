// Lesson 3 only. Every held scene is drawn from its scroll position, so it reads the same in both directions.
addEventListener('DOMContentLoaded',()=>{
const root=document.documentElement,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)'),still=()=>root.classList.contains('still'),fine=matchMedia('(hover:hover)');
const low=matchMedia('(max-height:460px) and (min-aspect-ratio:3/2)'); // a phone held sideways
const clamp=v=>Math.max(0,Math.min(1,v)),seg=(p,a,b)=>clamp((p-a)/(b-a)),ease=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const vars=(e,o)=>{for(const k in o)e.style.setProperty(k,o[k])};
const only=(list,i)=>list.forEach((x,j)=>x.classList.toggle('on',j===i));
const on=(e,v)=>e.classList.toggle('on',v);
const from=(p,marks)=>marks.filter(m=>p>=m).length; // how many marks the scroll has passed

// a numbering wheel: only the digits that change turn over
const wheel=(el,n)=>{const s=String(n);if(s===el.dataset.n)return;const up=+s>=+el.dataset.n;el.dataset.n=s;
 while(el.children.length<4){const i=document.createElement('i');i.append(document.createElement('b'));el.prepend(i)}
 [...s.padStart(4)].forEach((c,j)=>{const i=el.children[j],b=i.firstChild,d=c.trim();i.hidden=!d;if(b.textContent===d)return;b.textContent=d;
  b.animate([{transform:`translateY(${up?100:-100}%)`},{transform:'none'}],{duration:260,easing:'ease-out'})})};

// opening: one camera over the chart. Places are pixels of the 1546 x 2003 original.
const opening=$('.opening'),ov=$('.view',opening),cam=$('.cam',ov),caps=$$('.caps li',opening),year=$('.wheel',ov),era=$('.era',ov),cross=$('.cross',ov);
const RECT=[null,[0,0,1546,1010],[0,25,420,1005],[590,245,872,715],[1025,215,1215,370],null,[8,1800,790,1975]];
// [scroll where the move to station i ends]; each move takes .045
const AT=[0,.09,.185,.28,.375,.475,.73,.83];
const drawOpening=p=>{const W=ov.clientWidth,H=ov.clientHeight,wide=W/H>1.15;
 const L=wide?Math.max(528,W*.36):8,B=wide?0:Math.min(230,H*.3);
 const box={x:L+(W-L-8)/2,y:(H-B)/2,w:W-L-16,h:H-B-32};
 const kr=wide?1.5:1.15;
 // ruler: the year's place down the edge
 const ry=mix(70,1895,seg(p,.5,.675));
 const station=i=>{
  if(i===0){const k=wide?W*.66/1546*1.06:W*1.3/1546,x0=wide?W*.37:10,y0=wide?H*.05:14;return[k,773,1001,x0+773*k,y0+1001*k]}
  if(i===5)return[kr,0,ry,4,H*.5];
  if(i===7){const s=station(6);return[s[0],1546+W/s[0]+500,1900,W/2,H/2]}
  const r=RECT[i],k=Math.min(2.2,box.w/(r[2]-r[0]),box.h/(r[3]-r[1]));return[k,(r[0]+r[2])/2,(r[1]+r[3])/2,box.x,box.y]};
 let i=1;while(i<7&&p>AT[i])i++;
 const a=station(i-1),b=station(i),e=ease(seg(p,AT[i]-.045,AT[i]));
 const k=a[0]*(b[0]/a[0])**e,cx=mix(a[1],b[1],e),cy=mix(a[2],b[2],e),sx=mix(a[3],b[3],e),sy=mix(a[4],b[4],e);
 vars(cam,{'--k':k,'--tx':sx-cx*k+'px','--ty':sy-cy*k+'px'});
 vars(cam,{'--r':1-ease(seg(p,0,.08))+'deg'});
 const veil=ease(seg(p,.445,.485))*(1-ease(seg(p,.69,.72)));
 const edge=4+63*kr;
 vars(ov,{'--vo':veil,'--vx':edge+'px','--pk':kr,'--py':H*.5+(1884-ry)*kr+'px','--yl':(wide?Math.min(W*.3,460):Math.max(34,(W-edge)*.16))+'px','--sh':(B+40)+'px','--so':1-veil});
 if(p<=.04&&!wide)vars(ov,{'--sh':$('.intro',ov).offsetHeight+60+'px'});
 // measured on the sheet: the line for 700 BC is at y 70, year zero at 513, AD 1800 at 1863
 wheel(year,Math.max(1,Math.round(ry<513?700*(513-ry)/443:(ry-513)/.75)));
 era.textContent=ry<513?'BC':'AD';on(cross,Math.abs(ry-535)<60);
 // caption for each station; the ruler has none
 only(caps,p<.06?-1:p<.155?0:p<.25?1:p<.345?2:p<.44?3:p<.7?-1:p<.8?4:p<.905?5:6);
 if(!fine.matches)vars(ov,{'--lx':W*(.25+.5*p)+'px','--ly':H*(.3+.2*Math.sin(p*7))+'px'})};
ov.addEventListener('pointermove',e=>{if(still()||!fine.matches)return;const r=ov.getBoundingClientRect();vars(ov,{'--lx':e.clientX-r.left+'px','--ly':e.clientY-r.top+'px'})});

// ram and goat
const clash=$('.clash'),cv=$('.view',clash),ram=$('.ram',cv),one=$('.one',cv),four=$('.four',cv),horn=$('.horn',cv),ccaps=$$('.caps li',cv),gws=$$('.gw',cv),trio=$('.trio',cv);
const drawClash=p=>{const W=cv.clientWidth,H=cv.clientHeight,wide=W>H,gw=Math.min(W*.52,H*(low.matches?.5:.66),640),rw=gw*.88,ground=H*(wide&&!low.matches?.7:.6);
 vars(cv,{'--wy':wide?'5%':'15%'});
 const put=(e,w,x,y,extra='')=>{e.style.width=w+'px';e.style.transform=`translate(${x}px,${y}px) ${extra}`};
 const come=seg(p,.17,.37),t=come*come*(2-come),lift=ease(seg(p,.17,.22))*(1-ease(seg(p,.32,.38)));
 const gx=mix(-gw-30,W/2-gw*.94,t),rh=rw*560/750;
 put(ram,rw,W/2-rw*.06,ground-rh,'scaleX(-1)');
 const gone=ease(seg(p,.4,.5));ram.classList.toggle('dots',gone>0&&gone<1);vars(ram,{'--dot':16*(1-gone)+'px'});
 const away=1-ease(seg(p,.66,.7));ram.style.opacity=(1-seg(p,.47,.5))*away;
 const swap=ease(seg(p,.54,.62)),mid=ease(seg(p,.52,.58)),x=mix(gx,W/2-gw/2,mid),y=ground-gw*610/860-lift*H*.1;
 put(one,gw,x,y);put(four,gw*1.02,x,ground-gw*1.02*560/900);
 one.style.opacity=(1-swap)*away;four.style.opacity=swap*away;
 const hh=H*.46,hw=hh*280/980,grow=ease(seg(p,.68,.82));
 put(horn,hw,W*(wide?.8:.5)-hw/2,ground-hh,`scale(${mix(.6,(ground+H*.1)/hh,grow)})`);horn.style.opacity=ease(seg(p,.66,.7))*(1-seg(p,.82,.85));
 vars(cv,{'--ry':ground-8+'px'});$('.river',cv).style.opacity=1-seg(p,.5,.56);
 only(ccaps,p<.17?0:p<.38?1:p<.52?2:p<.66?3:p<.83?4:-1);
 only(gws,p<.17?0:p>=.4&&p<.66?1:p>=.69&&p<.83?2:-1);on(trio,p>=.85)};

// the coin turns once
const coinv=$('.coinscene .view'),coin=$('.coin',coinv),kcaps=$$('.caps li',coinv);
const drawCoin=p=>{const W=coinv.clientWidth,H=coinv.clientHeight,t=ease(seg(p,.4,.66));
 const cw=Math.min(W*.82,H*.56,520);vars(coin,{'--ct':Math.max(12,(H-cw-$('.caps',coinv).offsetHeight-16)/2)+'px','--cw':cw+'px','--ry':180*t+'deg','--cs':mix(.86,1,ease(seg(p,0,.2)))+.05*Math.sin(Math.PI*t)});only(kcaps,t<.5?0:1)};

// how long
const how=$('.howlong'),hls=$$('.hl',how),num=$('.wheel',how),ans=$$('.answer8>*',how),asked=$('.r13',how);
const drawHow=p=>{only(hls,p<.08?0:p<.16?1:p<.24?2:p<.35?3:-1);
 wheel(num,Math.round(2300*ease(seg(p,.4,.55))));
 on(asked,p>=.24&&p<.35);[.39,.53,.66,.8].forEach((m,i)=>on(ans[i],p>=m))};

// one courtroom
const court=$('.court4'),qv=$('.view',court),seats=$$('.seat',court),qcaps=$$('.caps li',court),plan=$('.plan',court);
const drawCourt=p=>{const W=qv.clientWidth,H=qv.clientHeight,i=from(p,[.14,.3,.46,.62,.8]);
 const under=low.matches?0:$('.caps',qv).offsetHeight+24,pw=Math.min(W-24,(H-under-16)*400/420,620);
 vars(plan,{'--pw':pw+'px','--pt':Math.max(8,(H-under-pw*1.05)/2)+'px'});
 seats.forEach((s,j)=>{on(s,i>j);s.classList.toggle('now',i===j+1)});court.classList.toggle('done',i===5);only(qcaps,i)};

// held scenes
const holds=[[opening,drawOpening],[clash,drawClash],[$('.coinscene'),drawCoin],[how,drawHow],[court,drawCourt]].map(([el,draw])=>({el,draw,view:$('.view',el),p:-1}));
let due=false;
const update=()=>{due=false;if(still())return;const bar=$('.bar').offsetHeight;
 for(const h of holds){const r=h.el.getBoundingClientRect(),p=clamp((bar-r.top)/(r.height-h.view.offsetHeight));
  if(p!==h.p){h.p=p;h.el.style.setProperty('--p',p.toFixed(4));h.draw(p)}}};
const ask=()=>{if(!due){due=true;requestAnimationFrame(update)}};
// the still page drops everything the scroll had placed
const moved=$$('.cam,.opening .view,.clash .view img,.clash .view,.coin,.plan');
const redraw=()=>{vars(root,{'--bar':$('.bar').offsetHeight+'px'});if(still())moved.forEach(e=>e.removeAttribute('style'));else{holds.forEach(h=>h.p=-1);update()}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',redraw);calm.addEventListener('change',redraw);redraw();
document.fonts?.ready.then(redraw);

// set the type
const setter=$('.setter'),lines=$$('li',setter),say=$('.say',setter),again=$('.again',setter);
const line=i=>lines.forEach((l,j)=>l.classList.toggle('now',i===j));
lines.forEach((li,i)=>$$('.types button',li).forEach(b=>b.addEventListener('click',()=>{
 if(!('ok' in b.dataset)){say.textContent=`Not that one. Look at verse ${li.dataset.v}.`;return}
 const at=b.getBoundingClientRect(),word=$('.gap b',li);li.classList.add('done');line(i+1);
 const to=word.getBoundingClientRect();
 if(!calm.matches)word.animate([{transform:`translate(${at.left-to.left}px,${at.top-to.top}px)`},{transform:'translate(0,-10px) scale(1.15)',offset:.8},{transform:'none'}],{duration:900,easing:'cubic-bezier(.3,.6,.2,1)'});
 const next=lines[i+1];say.textContent=next?'':'Printed.';say.classList.toggle('done',!next);again.hidden=!!next;
 (next?$('.types button',next):again).focus({preventScroll:true})})));
again.addEventListener('click',()=>{lines.forEach(l=>l.classList.remove('done'));line(0);say.textContent='';say.classList.remove('done');again.hidden=true;$('.types button',lines[0]).focus({preventScroll:true})});
line(0);

// proofread: a red pencil stroke for every line the sentence wraps to
const proof=$('.proof'),rows=$$('li',proof);
const strike=(li,later)=>{const b=$('button',li),r=b.getBoundingClientRect();$('svg',b)?.remove();
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('aria-hidden','true');
 [...$('span',b).getClientRects()].forEach((q,i)=>{const x=q.left-r.left,y=q.top-r.top+q.height*.56,w=q.width,path=document.createElementNS(ns,'path');
  path.setAttribute('d',`M${x-6} ${y+3}C${x+w*.3} ${y-4} ${x+w*.65} ${y+4} ${x+w+8} ${y-3}`);path.setAttribute('pathLength','1');path.style.setProperty('--i',i+(later||0));svg.append(path)});
 b.append(svg);svg.classList.add('go')};
const open=li=>{li.classList.add('done');$('button',li).setAttribute('aria-expanded','true')};
$$('.reply',proof).forEach(r=>r.setAttribute('aria-live','polite'));
const struck=rows.slice(4);
rows.forEach((li,i)=>$('button',li).addEventListener('click',()=>{open(li);
 if(i===4){struck.forEach(open);proof.classList.add('solved');struck.forEach((l,j)=>strike(l,j*2))}}));
addEventListener('resize',()=>{if(proof.classList.contains('solved'))struck.forEach(l=>strike(l))});

// two readings of the daily
const views=$$('.daily .v'),pickers=$$('.pickers button');
pickers.forEach((b,i)=>b.addEventListener('click',()=>{only(views,i);pickers.forEach(x=>x.setAttribute('aria-pressed',x===b))}));
});
