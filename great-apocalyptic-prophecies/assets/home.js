// Shared by the 2027 homepage and the three group homepages.
// Which lesson a date belongs to. Every group meets on Sabbath; lesson 1 is for January 2, 2027.
const lessonFor=d=>{const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());return Math.max(0,Math.min(12,Math.ceil((day-Date.UTC(2027,0,2))/6048e5)))};
if(typeof module!=='undefined')module.exports=lessonFor;
else{
const root=document.documentElement,dark=matchMedia('(prefers-color-scheme:dark)'),calm=matchMedia('(prefers-reduced-motion:reduce)');root.classList.add('js');
let chosen=null;try{chosen=localStorage.getItem('ss:theme')}catch{}
const theme=()=>{root.dataset.theme=chosen||(dark.matches?'dark':'light');document.getElementById('theme')?.setAttribute('aria-pressed',root.dataset.theme==='dark');dispatchEvent(new Event('resize'))};
theme();dark.addEventListener('change',theme);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=v=>Math.max(0,Math.min(1,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};

// a canvas that only runs while it's on screen; one still picture when motion is reduced
const loop=(c,draw)=>{const x=c.getContext('2d');let on=false,id=0,w=0,h=0;
 const once=()=>draw(x,w,h,calm.matches?0:performance.now()/1000);
 const tick=()=>{id=0;if(!on||calm.matches)return;once();id=requestAnimationFrame(tick)};
 const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);once()};
 new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on&&!id)tick()}).observe(c);
 addEventListener('resize',size);new ResizeObserver(size).observe(c); // web fonts change the page height after load
 addEventListener('scroll',()=>{if(calm.matches)once()},{passive:true});
 calm.addEventListener('change',()=>{once();if(on&&!id)tick()});size()};

// used by the artwork script in each page
Object.assign(window,{$,$$,smooth,loop,root,calm});

addEventListener('DOMContentLoaded',()=>{
theme();$('#theme').addEventListener('click',()=>{chosen=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('ss:theme',chosen)}catch{}theme()});
const still=()=>root.classList.toggle('still',calm.matches);still();calm.addEventListener('change',still);

// Preview: ?preview=<word> opens waiting lessons on this device, ?preview=off closes them. Same word in extras-adult2027.html.
// shortcut: a hidden door, not a login (the word can be read in this public file); a real lock needs a server
const ask4=new URLSearchParams(location.search).get('preview');let peek=false;
try{if(ask4==='cedar-lamp-47')localStorage.setItem('ss:preview','1');else if(ask4==='off')localStorage.removeItem('ss:preview');peek=localStorage.getItem('ss:preview')==='1'}catch{}
if(ask4)history.replaceState(history.state,'',location.pathname+location.hash); // so the word isn't shared by accident

// this week's lesson, from the reader's own date
const now=new Date(),later=o=>o&&now<new Date(o)?new Date(o):null, // a finished lesson can wait for its opening time
 when=o=>'Opens '+o.toLocaleString('en-AU',{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}),at=lessonFor(now),early=now<new Date(2026,11,26),over=now>=new Date(2027,2,28);
$$('[data-now]').forEach(b=>{const g=Q[b.dataset.now],[t,d,r,f,o]=g.lessons[at],wait=later(o),put=(k,v)=>{const e=$(`[data-${k}]`,b);if(e)e.textContent=v};
 put('when',early?`Starts ${g.starts}`:over?'The last lesson':'This week');put('title',t);put('about',`Lesson ${at+1}. ${d}. ${r}`);put('short',`Lesson ${at+1}: ${t}`);
 const go=$('[data-open]',b);if(go){if(f&&(!wait||peek)){go.href='lessons/'+f;if(wait)go.textContent='Preview the lesson'}else{const p=document.createElement('p');p.className='wait';p.textContent=f&&wait?when(wait)+', your time.':'This lesson will open here when it’s ready.';go.replaceWith(p)}}});
const list=$('#list');
if(list)Q[list.dataset.group].lessons.forEach(([t,d,r,file,o],i)=>{const wait=file&&later(o),f=wait&&!peek?null:file,li=document.createElement('li'),e=document.createElement(f?'a':'div');li.className='rise';if(f)e.href='lessons/'+f;if(i===at)li.classList.add('now');
 const b=document.createElement('b'),h=document.createElement('h3'),s=document.createElement('small');b.textContent=i+1;h.textContent=t;s.textContent=`${d}. ${r}${wait?(peek?'. Preview. ':'. ')+when(wait):f?'. Ready to open':''}`;h.append(s);e.append(b,h);li.append(e);list.append(li)});

const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rise').forEach(e=>seen.observe(e));

// --p runs 0 to 1: "pin" while a tall section is held, "pass" while a section crosses the screen
const moving=$$('[data-p]');let due=false;
const move=()=>{due=false;const h=innerHeight,max=root.scrollHeight-h;$('.bar').style.setProperty('--done',max>0?clamp(scrollY/max):0);
 moving.forEach(e=>{const r=e.getBoundingClientRect();e.style.setProperty('--p',calm.matches?1:e.dataset.p==='pin'?clamp(-r.top/(r.height-h)):clamp((h*.8-r.top)/(r.height+h*.2)))})};
const ask=()=>{if(!due){due=true;requestAnimationFrame(move)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);move();

$$('.carousel').forEach(c=>{const box=$('.slides',c),cards=$$('article',box),[prev,next]=$$('.steps button',c),out=$('output',c);let i=-1;
 const gap=x=>{const m=box.getBoundingClientRect();return x.offsetLeft+x.offsetWidth/2-box.scrollLeft-m.width/2};
 const turn=()=>{const g=cards.map(gap),end=box.scrollWidth-box.clientWidth;
  let best=g.reduce((b,v,j)=>Math.abs(v)<Math.abs(g[b])?j:b,0);if(box.scrollLeft<=2)best=0;else if(box.scrollLeft>=end-2)best=cards.length-1;
  g.forEach((v,j)=>{const t=calm.matches?0:Math.max(-1,Math.min(1,v/cards[j].offsetWidth));cards[j].style.setProperty('--turn',t);cards[j].style.setProperty('--far',Math.abs(t))});
  if(best!==i){i=best;out.textContent=`${i+1} of ${cards.length}`;prev.disabled=i===0;next.disabled=i===cards.length-1}};
 const go=j=>{if(cards[j])box.scrollTo({left:box.scrollLeft+gap(cards[j]),behavior:calm.matches?'auto':'smooth'})};
 box.addEventListener('scroll',turn,{passive:true});addEventListener('resize',turn);prev.addEventListener('click',()=>go(i-1));next.addEventListener('click',()=>go(i+1));turn()});
});
}
