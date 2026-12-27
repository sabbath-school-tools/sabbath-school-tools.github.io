// Shared by every Young Adult lesson. Notes and markings stay in this browser only.
const root=document.documentElement,dark=matchMedia('(prefers-color-scheme:dark)');root.classList.add('js');
let chosen=null;try{chosen=localStorage.getItem('ss:theme')}catch{}
const theme=()=>{root.dataset.theme=chosen||(dark.matches?'dark':'light');document.getElementById('theme')?.setAttribute('aria-pressed',root.dataset.theme==='dark')};
theme();dark.addEventListener('change',theme);

// Timed opening: <html data-opens>. Preview: ?preview=<word> opens it on this device, ?preview=off closes it. Same word in the 2027 home.js.
// shortcut: a closed page, not a lock (it trusts the reader's clock, and the word is in this public file); a real lock needs a server
const opens=new Date(root.dataset.opens||0),ask=new URLSearchParams(location.search),word=ask.get('preview');let peek=false;
try{if(word==='cedar-lamp-47')localStorage.setItem('ss:preview','1');else if(word==='off')localStorage.removeItem('ss:preview');peek=localStorage.getItem('ss:preview')==='1'}catch{}
const early=new Date()<opens&&(!/^(localhost|127\.)/.test(location.hostname)||ask.has('curtain'));
if(word)history.replaceState(history.state,'',location.pathname+location.hash);
if(early&&!peek)root.classList.add('shut'); // set before the page is drawn, so nothing flashes by
addEventListener('DOMContentLoaded',()=>{
if(early&&peek){const a=document.createElement('a');a.className='peek';a.href='?preview=off';a.textContent='Preview. Tap for the visitors’ view';document.body.append(a)}
if(early&&!peek){const c=document.createElement('div'),pic=document.querySelector('[data-photo]');c.id='curtain';c.setAttribute('role','dialog');c.setAttribute('aria-modal','true');c.setAttribute('aria-labelledby','ct');
 c.innerHTML='<div class="wide"><p class="ref"></p><h1 id="ct"></h1><p class="when"></p><a class="btn main" href="../index.html">See all lessons</a></div>';
 c.querySelector('.ref').textContent=document.querySelector('.hero .ref')?.textContent||'';c.querySelector('h1').textContent=document.querySelector('.hero h1').textContent;
 c.querySelector('.when').textContent='Opens '+opens.toLocaleString('en-AU',{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'})+', your time.';
 if(pic)c.style.setProperty('--pic',`url("${new URL(pic.dataset.photo,document.baseURI)}")`);
 document.body.append(c);c.querySelector('a').focus();
 const watch=setInterval(()=>{if(new Date()>=opens){clearInterval(watch);c.remove();root.classList.remove('shut')}},1000)}
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)');
theme();$('#theme')?.addEventListener('click',()=>{chosen=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('ss:theme',chosen)}catch{}theme()});
const still=()=>root.classList.toggle('still',calm.matches);still();calm.addEventListener('change',still);
const KEY='ya:'+(document.body.dataset.lesson||'home')+':';
const load=k=>{try{return localStorage.getItem(KEY+k)}catch{return null}};
const save=(k,v)=>{try{v?localStorage.setItem(KEY+k,v):localStorage.removeItem(KEY+k);return true}catch{return false}};

// opening picture, one strip per row of brick
const lion=$('.lion');
if(lion)for(let r=0;r<12;r++){const b=document.createElement('b');b.style.setProperty('--r',r);b.style.backgroundImage=`url("${new URL(lion.dataset.photo,document.baseURI)}")`;lion.append(b)}
// words that arrive one by one
const split=(e,mask)=>{const t=e.textContent.trim().split(/\s+/);
 e.innerHTML='';t.forEach((x,i)=>{const s=document.createElement('span');s.style.setProperty('--i',i);if(mask){s.className='word';const k=document.createElement('span');k.textContent=x;s.append(k)}else s.textContent=x;e.append(s,' ')});e.style.setProperty('--n',t.length)};
$$('.hero h1').forEach(e=>split(e,true));
const big=$$('.big');big.forEach(e=>{split(e);e.classList.add('lit')});
const light=$('.stage-lion');
if(light&&matchMedia('(hover:hover)').matches)light.addEventListener('pointermove',e=>{if(calm.matches)return;const r=light.getBoundingClientRect();light.style.setProperty('--lx',(e.clientX-r.left)/r.width*100+'%');light.style.setProperty('--ly',(e.clientY-r.top)/r.height*100+'%')});
$$('.open').forEach(o=>{for(let r=0;r<5;r++){const i=document.createElement('i');i.style.setProperty('--r',r);o.append(i)}});

// things arrive as they come into view
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.open,.rise').forEach(e=>seen.observe(e));

// slow drift, progress line, current part
const scene=$('.scene'),nums=$$('.open strong'),pics=$$('.pic'),links=$$('.bar nav a'),parts=links.map(a=>$(a.hash));let due=false;
const move=()=>{due=false;const h=innerHeight,max=document.documentElement.scrollHeight-h;
 $('.bar')?.style.setProperty('--done',max>0?Math.min(1,scrollY/max):0);
 let now=-1;parts.forEach((p,i)=>{if(p.getBoundingClientRect().top<h*.4)now=i});
 links.forEach((a,i)=>i===now?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 if(calm.matches){big.forEach(e=>e.style.setProperty('--p',1));return}
 big.forEach(e=>{const r=e.getBoundingClientRect();e.style.setProperty('--p',Math.max(0,Math.min(1,(h*.88-r.top)/(h*.42))))});
 nums.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<h)e.style.setProperty('--rise',(r.top/h-.3)*46)});
 if(scene){const r=scene.getBoundingClientRect();scene.style.setProperty('--p',Math.max(0,Math.min(1,-r.top/(r.height-h))))}
 if(light&&!matchMedia('(hover:hover)').matches)light.style.setProperty('--lx',30+45*Math.min(1,scrollY/(h*.6))+'%');
 if(lion){const extra=lion.offsetWidth-innerWidth;const t=Math.min(1,scrollY/(h*.8));
  lion.style.setProperty('--walk',(extra>0?-extra*t:-innerWidth*.03*t)+'px')}
 pics.forEach(p=>{const r=p.getBoundingClientRect();if(r.bottom>0&&r.top<h){p.style.setProperty('--drift',-18*(r.top+r.height)/(h+r.height)+'%');p.style.setProperty('--shut',Math.max(0,Math.min(1,(r.top-h*.35)/(h*.6))))}})};
const ask=()=>{if(!due){due=true;requestAnimationFrame(move)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);move();

// private notes and choices
$$('textarea[data-key]').forEach(t=>{t.value=load(t.dataset.key)||'';const s=$('small',t.parentElement),quiet=s.textContent;
 t.addEventListener('input',()=>{s.textContent=save(t.dataset.key,t.value)?'Saved on this device. Only you can see it.':'This browser isn’t saving notes. Copy yours somewhere safe before you leave.';if(!t.value)s.textContent=quiet})});
$$('[data-lesson] input[type=radio]').forEach(r=>{r.checked=load(r.name)===r.value;r.addEventListener('change',()=>save(r.name,r.value))});
$('#clear')?.addEventListener('click',()=>{if(!confirm('Erase all your notes and markings for this lesson? This can’t be undone.'))return;
 try{Object.keys(localStorage).filter(k=>k.startsWith(KEY)).forEach(k=>localStorage.removeItem(k))}catch{}location.reload()});

// mark the passage
const verse=$('.verse');
if(verse){const words=[];
 $$('p',verse).forEach(p=>[...p.childNodes].filter(n=>n.nodeType===3).forEach(n=>{const f=document.createDocumentFragment();
  n.data.trim().split(/\s+/).forEach(t=>{const s=document.createElement('span');s.className='w';s.textContent=t+' ';s.tabIndex=-1;s.setAttribute('role','button');words.push(s);f.append(s)});n.replaceWith(f)}));
 let tool='c',marks={};try{marks=JSON.parse(load('marks'))||{}}catch{}
 const draw=()=>words.forEach((w,i)=>{const m=marks[i]||'';w.className='w '+m+(m==='c'?(marks[i-1]!=='c'?' a':'')+(marks[i+1]!=='c'?' z':''):'');
  w.setAttribute('aria-label',w.textContent.trim()+(m==='c'?', circled':m==='u'?', underlined':''))});
 const mark=i=>{if(!tool||marks[i]===tool)delete marks[i];else marks[i]=tool;save('marks',Object.keys(marks).length?JSON.stringify(marks):'');draw()};
 words[0].tabIndex=0;draw();
 verse.addEventListener('click',e=>{const i=words.indexOf(e.target.closest('.w'));if(i>=0)mark(i)});
 verse.addEventListener('keydown',e=>{const i=words.indexOf(e.target);if(i<0)return;
  const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
  if(d){e.preventDefault();const n=words[i+d];if(n){words[i].tabIndex=-1;n.tabIndex=0;n.focus()}}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();mark(i)}});
 $$('.tools button').forEach(b=>b.addEventListener('click',()=>{tool=b.dataset.tool;$$('.tools button').forEach(x=>x.setAttribute('aria-pressed',x===b))}))}

// then / now
$$('.swap').forEach(s=>$$('button',s).forEach((b,i)=>b.addEventListener('click',()=>{s.classList.toggle('now',i===1);$$('button',s).forEach(x=>x.setAttribute('aria-pressed',x===b))})));

// carousel
$$('.carousel').forEach(c=>{const box=$('.slides',c),cards=$$('article',box),[prev,next]=$$('.steps button',c),out=$('output',c);let at=0;
 const set=i=>{at=i;cards.forEach((x,j)=>x.classList.toggle('on',j===i));out.textContent=`${i+1} of ${cards.length}`;prev.disabled=i===0;next.disabled=i===cards.length-1};
 const go=i=>{const x=cards[i];if(x)box.scrollTo({left:x.offsetLeft-box.offsetLeft-(box.clientWidth-x.offsetWidth)/2,behavior:calm.matches?'auto':'smooth'})};
 const turn=()=>{if(calm.matches)return;const m=box.getBoundingClientRect(),c0=m.left+m.width/2;cards.map(x=>x.offsetLeft+x.offsetWidth/2-box.scrollLeft-box.offsetLeft+m.left-c0).forEach((d,j)=>{const t=Math.max(-1,Math.min(1,d/cards[j].offsetWidth));cards[j].style.setProperty('--turn',t);cards[j].style.setProperty('--far',Math.abs(t))})};
 turn();addEventListener('resize',turn);
 box.addEventListener('scroll',()=>{turn();const end=box.scrollWidth-box.clientWidth,mid=box.scrollLeft+box.clientWidth/2+box.offsetLeft;
  let best=0;cards.forEach((x,j)=>{if(Math.abs(x.offsetLeft+x.offsetWidth/2-mid)<Math.abs(cards[best].offsetLeft+cards[best].offsetWidth/2-mid))best=j});
  if(box.scrollLeft<=2)best=0;else if(box.scrollLeft>=end-2)best=cards.length-1;if(best!==at)set(best)},{passive:true});
 prev.addEventListener('click',()=>go(at-1));next.addEventListener('click',()=>go(at+1));set(0)});

// discussion, inline or filling the screen
const deck=$('.deck');
if(deck){const cards=$$('section',deck),[prev,next]=$$('.steps button',deck),out=$('output',deck),big=$('#big'),home=deck.parentElement,box=document.createElement('dialog');let at=0;
 box.setAttribute('aria-label','Class discussion');document.body.append(box);
 const set=i=>{if(i<0||i>=cards.length)return;at=i;cards.forEach((x,j)=>{x.classList.toggle('on',j===i);x.classList.toggle('past',j<i)});out.textContent=`${i+1} of ${cards.length}`;prev.disabled=i===0;next.disabled=i===cards.length-1};
 prev.addEventListener('click',()=>set(at-1));next.addEventListener('click',()=>set(at+1));
 deck.addEventListener('keydown',e=>{if(e.key==='ArrowRight')set(at+1);if(e.key==='ArrowLeft')set(at-1)});
 big.addEventListener('click',()=>{if(box.open)return box.close();box.append(deck);box.showModal();big.textContent='Close';next.focus();document.documentElement.requestFullscreen?.().catch(()=>{})});
 box.addEventListener('close',()=>{home.append(deck);big.textContent='Fill the screen';big.focus();if(document.fullscreenElement)document.exitFullscreen()});
 set(0)}
});
