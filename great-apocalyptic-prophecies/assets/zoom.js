// Joins a card on one page to the opening painting of the page it leads to (see zoom.css). Browsers without this simply open the page.
{
const path=u=>new URL(u,location).pathname.replace(/index\.html$/,'');
const picture=other=>{ // the element here that belongs to the other page: its card, or, if the other page is the one above, our opening picture
 const to=path(other),here=path(location.href);
 const link=[...document.querySelectorAll('a.door,.quarter a')].find(a=>path(a.href)===to);
 const e=link?link.closest('.door,.quarter'):to!==here&&here.startsWith(to)?document.getElementById('hero'):null;
 if(!e)return null;const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight?e:null};
// where the element is, and where its whole painting would be if nothing cropped it: [left, top, width, height] and [left, top, width]
const measure=e=>{const r=e.getBoundingClientRect(),i=e.querySelector('img'),b=i.getBoundingClientRect(),c=getComputedStyle(i),ratio=i.getAttribute('width')/i.getAttribute('height');
 const left=b.left-new DOMMatrix(c.transform).e,w=Math.max(b.width,b.height*ratio),[x,y]=c.objectPosition.split(' ').map(v=>parseFloat(v)/100);
 return{box:[r.left,r.top,r.width,r.height],art:[left+(b.width-w)*x,b.top+(b.height-w/ratio)*y,w]}};
const clear=()=>document.querySelectorAll('[style*=view-transition-name],.leaving').forEach(e=>{e.style.viewTransitionName='';e.classList.remove('leaving')});
addEventListener('pageswap',e=>{const to=e.activation?.entry?.url;if(!e.viewTransition||!to)return;
 try{sessionStorage.removeItem('ss:zoom');const p=picture(to);if(p){sessionStorage.setItem('ss:zoom',JSON.stringify(measure(p)));p.style.viewTransitionName='zoom';if(p.id!=='hero')p.classList.add('leaving')}}catch{clear()}
 e.viewTransition.finished.finally(clear)});
addEventListener('pagereveal',async e=>{clear();const from=globalThis.navigation?.activation?.from?.url||document.referrer;if(!e.viewTransition||!from)return;
 e.viewTransition.finished.finally(clear);
 let A,B,p0;try{A=JSON.parse(sessionStorage.getItem('ss:zoom'));const p=picture(from);if(!A||!p)return;p0=p;B=measure(p);p.style.viewTransitionName='zoom'}catch{return}
 await e.viewTransition.ready;
 // The page's painting is the solid layer and always covers the opening; the card's picture lies on top, moves with it and melts away. Going back plays the same thing in reverse.
 const back=p0.id!=='hero',C=back?B:A,H=back?A:B,[X,Y]=B.box;
 const mix=(a,b,q)=>a.map((v,n)=>v+(b[n]-v)*q),smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
 // where the page's picture starts: lined up with the card's painting, but never smaller than the card
 const[cx,cy,cw,ch]=C.box,[hx,hy,hw,hh]=H.box,k0=C.art[2]/H.art[2],k=Math.max(k0,cw/hw,ch/hh);
 const at=(c,size,art,box,full)=>Math.min(c,Math.max(c+size-full*k,c+size/2-(c+size/2-(art+box*k0))*k/k0));
 const start=[at(cx,cw,C.art[0],hx-H.art[0],hw),at(cy,ch,C.art[1],hy-H.art[1],hh),k];
 const place=([x,y,z])=>`translate(${x-X}px,${y-Y}px) scale(${z})`,[W,T]=[B.box[2],B.box[3]];
 const bar=document.querySelector('header')?.getBoundingClientRect().bottom||0; // the opening stays below the top bar
 const clip=[],page=[],card=[];
 for(let n=0;n<=40;n++){const e=smooth(n/40),q=back?1-e:e;
  const[x,y,w,h]=mix(C.box,H.box,q),p=mix(start,[hx,hy,1],q);
  const art=[p[0]+(H.art[0]-hx)*p[2],p[1]+(H.art[1]-hy)*p[2],H.art[2]*p[2]],c=mix(C.art,art,smooth(q/.25)),z=c[2]/C.art[2];
  clip.push(`inset(${Math.max(y,bar)-Y}px ${X+W-x-w}px ${Y+T-y-h}px ${x-X}px round 6px)`);page.push(place(p));
  card.push({transform:place([c[0]+(cx-C.art[0])*z,c[1]+(cy-C.art[1])*z,z]),opacity:1-smooth((q-.04)/.5),'--soft':smooth(q/.4)*45+'%',zIndex:1,width:cw+'px',height:ch+'px'})}
 const moves=[['image-pair',{clipPath:clip}],[back?'old':'new',{transform:page,width:[hw+'px',hw+'px'],height:[hh+'px',hh+'px']}],[back?'new':'old',card]]
  .map(([part,frames])=>document.documentElement.animate(frames,{duration:1300,fill:'both',pseudoElement:`::view-transition-${part}(zoom)`}));
 e.viewTransition.finished.finally(()=>moves.forEach(a=>a.cancel()))});
}
