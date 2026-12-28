// Lesson 2 only. Every held scene is drawn from its scroll position, so it reads the same in both directions.
addEventListener('DOMContentLoaded',()=>{
const root=document.documentElement,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)'),still=()=>root.classList.contains('still');
const clamp=v=>Math.max(0,Math.min(1,v)),seg=(p,a,b)=>clamp((p-a)/(b-a)),ease=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const vars=(e,o)=>{for(const k in o)e.style.setProperty(k,o[k])};
const only=(list,i)=>list.forEach((x,j)=>x.classList.toggle('on',j===i));

// opening: camera over the globe
const opening=$('.opening'),ov=$('.view',opening),marks=$$('.marks li'),ocaps=$$('.caps li',opening);
const drawOpening=p=>{const W=ov.clientWidth,H=ov.clientHeight,wide=W/H>1.15;
 const s0=wide?Math.min(H*1.14,W*.66):Math.min(W*1.1,H*.56),k0=s0/1280,cx=wide?W-s0*.44:W/2,cy=wide?H/2:s0*.47+4;
 const k1=Math.max(W/600,H*.72/340)*(wide?1.12:1);
 // puts a place (share of the lands picture) on screen; where the picture is larger than the screen, no edge shows
 const spot=(x,y)=>{let tx=W/2-k1*(250+600*x),ty=H*(wide?.45:.42)-k1*(280+340*y);
  if(600*k1>=W)tx=Math.max(W-850*k1,Math.min(-250*k1,tx));if(340*k1>=H)ty=Math.max(H-620*k1,Math.min(-280*k1,ty));return[k1,tx,ty]};
 const ka=wide?Math.max(W/600,H*.72/340):Math.min(k1,(W-110)/302);
 const at=[spot(.641,.606),spot(.754,.63),spot(.369,.52),spot(.251,.42),spot(.3,.22),[ka,W/2-ka*551.5,H*(wide?.5:.4)-ka*443]];
 const step=p<.27?-1:Math.min(5,Math.floor((p-.27)/.125));
 let cam;
 if(step<1){const e=ease(seg(p,.04,.27)),w=(k0*(k1/k0)**e-k0)/(k1-k0),a=[k0,cx-640*k0,cy-640*k0];cam=a.map((v,i)=>mix(v,at[0][i],w));vars(ov,{'--land':seg(e,.45,.8)})}
 else{const e=ease(seg(p,.27+step*.125-.02,.27+step*.125+.055));cam=at[step-1].map((v,i)=>mix(v,at[step][i],e));vars(ov,{'--land':1})}
 vars(ov,{'--k':cam[0],'--tx':cam[1]+'px','--ty':cam[2]+'px'});
 marks.forEach((m,i)=>{m.classList.toggle('on',step>=i);m.classList.toggle('now',step===i||step===5)});only(ocaps,step);
 if(!fine.matches)vars(ov,{'--lx':W*(.25+.6*p)+'px','--ly':H*(.25+.3*Math.sin(p*6))+'px'})};
const fine=matchMedia('(hover:hover)');
ov.addEventListener('pointermove',e=>{if(still()||!fine.matches)return;const r=ov.getBoundingClientRect();vars(ov,{'--lx':e.clientX-r.left+'px','--ly':e.clientY-r.top+'px'})});

// zoom: the line stretches from its lower end; marks move, words never stretch
const zoom=$('.zoom'),zv=$('.view',zoom),d2=$$('.d2 li'),d7=$$('.d7 li'),fresh=$$('.new li'),bars=$$('.line i'),dots=$$('.line b'),U=[0,.26,.52,.8,.88,1];
const drawZoom=p=>{const H=zv.clientHeight,small=H<560,top=H*(small?.18:.2),low=H*(small?.78:.77),len=low-top,z=1+4*ease(seg(p,.46,.66)),drawn=seg(p,.02,.24),tip=top+len*drawn;
 const y=u=>low-(1-u)*len*z;
 U.forEach((u,i)=>{const at=y(u)+'px',on=drawn>=u&&(u>0||p>.02);[d2[i],d7[i],dots[i]].forEach(e=>vars(e,{'--y':at}));
  d2[i].classList.toggle('on',on);dots[i].classList.toggle('on',on);d7[i].classList.toggle('on',p>.26+i*.025&&p<.47);
  if(i<5){const end=drawn<1?Math.min(y(U[i+1]),tip):y(U[i+1]);vars(bars[i],{'--y':y(u)+'px','--h':Math.max(0,end-y(u))/100})}});
 fresh.forEach((e,i)=>{vars(e,{'--y':top+len*e.style.getPropertyValue('--v')+'px'});e.classList.toggle('on',p>.62+i*.048)});
 $('.t1',zv).classList.toggle('on',p<.5);$('.t2',zv).classList.toggle('on',p>=.5);
 $('.rep',zv).classList.toggle('on',p>.3&&p<.47);$('.enl',zv).classList.toggle('on',p>.6&&p<.87);$('.last',zv).classList.toggle('on',p>=.87);
 zoom.classList.toggle('done',p>=.87);vars(zv,{'--g':1+.12*p+(z-1)*.5});$('.scale').textContent=Math.round(z*10)/10+'×'};

// court: each light has a fixed place; the scroll decides which are lit and how warm
const court=$('.court'),cv=$('.view',court),can=$('canvas',court),ctx=can.getContext('2d'),ccaps=$$('.caps li',court);
let lights=[],size='',cp=0,seen=false;
const dot=(rgb)=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),f=g.createRadialGradient(16,16,0,16,16,16);
 f.addColorStop(0,`rgb(${rgb})`);f.addColorStop(.3,`rgb(${rgb} / .85)`);f.addColorStop(1,`rgb(${rgb} / 0)`);g.fillStyle=f;g.fillRect(0,0,32,32);return c};
const cool=dot('176 186 224'),warm=dot('255 226 188');
const place=(W,H)=>{let n=0;const rnd=()=>{n=(n+0x6D2B79F5)|0;let t=Math.imul(n^n>>>15,1|n);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
 const rows=64,hz=H*.47,rowsOf=[...Array(rows)].map((_,j)=>{const t=((j+.5)/rows)**1.9;return{t,n:W/(3.5+30*t)}});
 const share=Math.min(1,(W<700?3000:7000)/rowsOf.reduce((s,r)=>s+r.n+1,0));lights=[];
 for(const{t,n:m}of rowsOf){const c=Math.floor(m*share);for(let i=0;i<c;i++){const x=(i+rnd())/c*W;
  lights.push({x,y:hz+(H-hz)*t+(rnd()-.5)*(3+14*t),r:1.6+6*t*(.6+.6*rnd()),t,o:.55*Math.abs(x/W-.5)*2+.4*(1-t)+.05*rnd(),f:rnd()*7})}}};
const glow=(x,y,r,rgb,a)=>{if(a<=0)return;const f=ctx.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,`rgb(${rgb} / ${a})`);f.addColorStop(.4,`rgb(${rgb} / ${a*.35})`);f.addColorStop(1,`rgb(${rgb} / 0)`);ctx.globalAlpha=1;ctx.fillStyle=f;ctx.fillRect(x-r,y-r,2*r,2*r)};
const paint=()=>{const W=can.clientWidth,H=can.clientHeight,d=Math.min(2,devicePixelRatio||1),key=W+' '+H+' '+d;if(!W)return;
 if(key!==size){size=key;can.width=W*d;can.height=H*d;place(W,H)}
 const p=cp,open=ease(seg(p,.16,.32)),fill=seg(p,.34,.6)*1.06,verdict=seg(p,.76,.95),cold=1-seg(p,.76,.86),shimmer=window.L2.freeze||still()?0:1-seg(p,.56,.62);
 const now=performance.now()/1400;
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H);
 glow(W/2,H*.06,Math.max(W,H*.7)*(.25+.55*open),'255 214 170',.34*open);
 glow(W/2,0,Math.min(W,H)*.3,'255 236 210',.9*open);
 glow(W/2,H*.47,W*.8,'255 208 160',.3*verdict);
 glow(W/2,H*.73,Math.min(W,H)*.3,'190 54 84',.75*cold);
 if(cold>0){ctx.globalAlpha=cold;ctx.fillStyle='#e8798f';ctx.beginPath();ctx.arc(W/2,H*.73,4,0,7);ctx.fill()}
 for(const l of lights){const on=clamp((fill-l.o)*12);if(!on)continue;
  const w=clamp((verdict*1.15-l.t)*7),a=on*(.45+.5*l.t)*(1-shimmer*.14*(1+Math.sin(now+l.f*3)));
  if(w<1){ctx.globalAlpha=a*(1-w);ctx.drawImage(cool,l.x-l.r,l.y-l.r,2*l.r,2*l.r)}
  if(w>0){const r=l.r*1.25;ctx.globalAlpha=Math.min(1,a*1.4)*w;ctx.drawImage(warm,l.x-r,l.y-r,2*r,2*r)}}};
const drawCourt=p=>{cp=p;only(ccaps,p<.16?0:p<.36?1:p<.6?2:p<.76?3:4);paint()};
// the faint twinkle, only while the lights are on screen and not yet still
new IntersectionObserver(es=>seen=es[0].isIntersecting).observe(court);
setInterval(()=>{if(seen&&!still()&&!document.hidden&&cp>.34&&cp<.62&&!window.L2.freeze)paint()},90);

// held scenes
const holds=[[opening,drawOpening],[zoom,drawZoom],[court,drawCourt]].map(([el,draw])=>({el,draw,view:$('.view',el),p:-1}));
let due=false;
const update=()=>{due=false;if(still())return;const bar=$('.bar').offsetHeight;
 for(const h of holds){const r=h.el.getBoundingClientRect(),p=clamp((bar-r.top)/(r.height-h.view.offsetHeight));
  if(p!==h.p){h.p=p;h.el.style.setProperty('--p',p.toFixed(4));h.draw(p)}}};
const ask=()=>{if(!due){due=true;requestAnimationFrame(update)}};
const redraw=()=>{vars(root,{'--bar':$('.bar').offsetHeight+'px'});holds.forEach(h=>h.p=-1);if(still()){cp=1;paint()}else update()};
window.L2={freeze:false,paint,lights:()=>lights.length};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',redraw);calm.addEventListener('change',redraw);redraw();

// the chart
const chart=$('.chart'),beasts=$$('.beasts button'),rows=$$('li',chart),say=$('.say',chart),again=$('.again',chart);let held=null;
const hold=b=>{held=b;beasts.forEach(x=>x.setAttribute('aria-pressed',x===b))};
beasts.forEach(b=>b.addEventListener('click',()=>{hold(b);say.textContent=''}));
rows.forEach((li,i)=>$('button',li).addEventListener('click',()=>{if(li.classList.contains('done'))return;
 if(!held){say.textContent='Choose a beast, then the metal it belongs with.';return}
 if(+held.dataset.k!==i){say.textContent='Not that one. The order is the same in both chapters.';return}
 const from=held.getBoundingClientRect(),fit=$('.fit',li);li.classList.add('done');held.classList.add('gone');hold(null);chart.classList.toggle('full',rows.every(r=>r.classList.contains('done')));
 const to=fit.getBoundingClientRect();
 if(!calm.matches)fit.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px)`},{transform:'none'}],{duration:800,easing:'cubic-bezier(.2,.7,.2,1)'});
 const left=beasts.find(x=>!x.classList.contains('gone'));
 say.textContent=left?fit.textContent+'.':'Same story, same order. Now watch what Daniel 7 adds.';again.hidden=!!left;(left||again).focus({preventScroll:true})}));
again.addEventListener('click',()=>{chart.classList.remove('full');rows.forEach(r=>r.classList.remove('done'));beasts.forEach(b=>b.classList.remove('gone'));hold(null);say.textContent='';again.hidden=true;beasts[0].focus({preventScroll:true})});

// ten clues
const clues=$('.clues'),all=$$('.all li'),horns=$$('.horns i'),count=$('.count',clues),sofar=$('.sofar'),back=$('.back',clues),next=$('.next',clues);let at=0,most=-1;
const clue=i=>{at=i;while(most<i){const li=document.createElement('li');li.innerHTML=all[++most].innerHTML;sofar.append(li)}
 only(all,i);horns.forEach((h,j)=>{h.classList.toggle('lit',j<=most);h.classList.toggle('now',j===i)});count.textContent=`Clue ${i+1} of ${all.length}`;
 back.disabled=i===0;next.disabled=i===all.length-1;clues.classList.toggle('full',most===all.length-1)};
back.addEventListener('click',()=>{clue(at-1);if(back.disabled)next.focus({preventScroll:true})});
next.addEventListener('click',()=>{clue(at+1);if(next.disabled)back.focus({preventScroll:true})});clue(0);
const show=$('.show'),reveal=$('#reveal');
show.addEventListener('click',()=>{reveal.classList.add('open-now');show.setAttribute('aria-expanded','true');reveal.focus({preventScroll:true});reveal.scrollIntoView({block:'nearest'})});

// lenses
const lens=$('.lens'),views=$$('.v',lens),pickers=$$('.pickers button');
pickers.forEach((b,i)=>b.addEventListener('click',()=>{lens.dataset.l=i;only(views,i);pickers.forEach(x=>x.setAttribute('aria-pressed',x===b))}));
});
