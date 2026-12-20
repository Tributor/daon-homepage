{
const $=id=>document.getElementById(id);
const root=document.documentElement;
const titles={ko:root.dataset.tko,en:root.dataset.ten};
function setLang(l){
 root.lang=l;
 if(titles[l])document.title=titles[l];
 $('l-ko').setAttribute('aria-pressed',l==='ko');
 $('l-en').setAttribute('aria-pressed',l==='en');
 try{localStorage.setItem('daon-lang',l)}catch(e){}
}
let saved=null;try{saved=localStorage.getItem('daon-lang')}catch(e){}
setLang(location.hash==='#en'?'en':location.hash==='#ko'?'ko':(saved==='en'?'en':'ko'));
$('l-ko').addEventListener('click',()=>setLang('ko'));
$('l-en').addEventListener('click',()=>setLang('en'));
const m=$('menu'),n=$('nav');
m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});
n.addEventListener('click',e=>{if(e.target.closest('a')){n.classList.remove('open');m.setAttribute('aria-expanded','false')}});

// header turns solid once the page scrolls
const hd=$('hdr');
if(hd){const onS=()=>hd.classList.toggle('solid',scrollY>40);addEventListener('scroll',onS,{passive:true});onS()}

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

// tab groups (home: product screens, workloads)
document.querySelectorAll('#tabs,[data-tabs]').forEach(tabs=>{
 const bs=[...tabs.querySelectorAll('[role=tab]')];
 const show=i=>bs.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1;$(b.getAttribute('aria-controls')).hidden=k!==i});
 tabs.addEventListener('click',e=>{const b=e.target.closest('[role=tab]');if(b)show(bs.indexOf(b))});
 tabs.addEventListener('keydown',e=>{const nx=['ArrowRight','ArrowDown'],pv=['ArrowLeft','ArrowUp'];if(!nx.includes(e.key)&&!pv.includes(e.key))return;e.preventDefault();const c=bs.findIndex(b=>b.getAttribute('aria-selected')==='true');const i=(c+(nx.includes(e.key)?1:bs.length-1))%bs.length;show(i);bs[i].focus()});
 show(0);
});

// hero: rising sun drawn in light dots over a horizon
const cv=$('sun');
if(cv){
 const cx=cv.getContext('2d');let pts=[],W=0,H=0;
 const build=()=>{const w=cv.clientWidth,dpr=Math.min(devicePixelRatio||1,2);W=w;H=w;cv.width=w*dpr;cv.height=w*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
  pts=[];const g=Math.max(7,w/70),hz=H*.62,R=W*.3,sx=W/2;
  for(let y=g/2;y<H;y+=g)for(let x=g/2;x<W;x+=g){
   let a=0,s=0;const dx=x-sx,dy=y-hz,d=Math.hypot(dx,dy);
   if(y<hz&&d<R){a=.7+.3*(1-d/R);s=1}
   else if(y<hz&&d<R*1.9){a=.32*(1-(d-R)/(R*.9));s=.6}
   else if(y>=hz){const k=(y-hz)/(H-hz);const band=Math.abs(dx)<R*(1.15-k*.5);if(band&&Math.floor((y-hz)/g)%2===0){a=.5*(1-k)*(1-Math.abs(dx)/(R*1.2));s=.8}else a=.05*(1-k)}
   if(Math.abs(y-hz)<g/2)a=Math.max(a,.75*(1-Math.abs(dx)/(W*.55)));
   if(a>.02)pts.push([x,y,a,s,Math.random()*6.28,g])}};
 const draw=t=>{cx.clearRect(0,0,W,H);
  for(const [x,y,a,s,ph,g] of pts){const tw=still?1:.78+.22*Math.sin(t/900+ph);const al=Math.max(0,Math.min(1,a*tw));
   cx.fillStyle=`rgba(${s===1?'243,214,160':s===.8?'214,180,120':'200,169,106'},${al})`;
   cx.beginPath();cx.arc(x,y,g*.25*(s===1?1.3:1),0,6.283);cx.fill()}
  if(!still)requestAnimationFrame(draw)};
 new ResizeObserver(()=>{build();if(still)draw(0)}).observe(cv);
 if(!still)requestAnimationFrame(draw);
}

// closing band: drifting dust of light
const band=document.querySelector('.ctab');
if(band){
 const dc=document.createElement('canvas');dc.className='dust';dc.setAttribute('aria-hidden','true');band.prepend(dc);
 const dx=dc.getContext('2d');let ds=[],DW=0,DH=0;
 const dbuild=()=>{const dpr=Math.min(devicePixelRatio||1,2);DW=dc.clientWidth;DH=dc.clientHeight;dc.width=DW*dpr;dc.height=DH*dpr;dx.setTransform(dpr,0,0,dpr,0,0);
  ds=[];const c=Math.round(DW*DH/1100),R=Math.min(DW,DH)*.5;
  for(let i=0;i<c;i++){const a=Math.random()*6.283,r=R*Math.sqrt(Math.random());ds.push([DW/2+Math.cos(a)*r*1.4,DH/2+Math.sin(a)*r,Math.random()*1.6+.6,Math.random()*6.28,r/R])}};
 const ddraw=t=>{dx.clearRect(0,0,DW,DH);
  for(const [x,y,s,p,k] of ds){const al=(still?.7:.45+.4*Math.sin(t/1100+p))*(1-k*.6);dx.fillStyle=`rgba(228,205,156,${al})`;dx.fillRect(x,y,s,s)}
  if(!still)requestAnimationFrame(ddraw)};
 new ResizeObserver(()=>{dbuild();if(still)ddraw(0)}).observe(dc);
 if(!still)requestAnimationFrame(ddraw);
}

// brand film: plays while on screen, with a play/pause button
const fv=$('film-v'),fb=$('film-b');
if(fv&&fb){
 let user=null;
 const sync=()=>{const on=!fv.paused;fb.classList.toggle('on',on);fb.setAttribute('aria-label',on?'Pause':'Play');fb.querySelector('.ko').textContent=on?'일시정지':'재생';fb.querySelector('.en').textContent=on?'Pause':'Play'};
 fv.addEventListener('play',sync);fv.addEventListener('pause',sync);
 fb.addEventListener('click',()=>{if(fv.paused){user=true;fv.play().catch(()=>{})}else{user=false;fv.pause()}});
 if(!still&&'IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{if(user===false)return;if(e.isIntersecting)fv.play().catch(()=>{});else fv.pause()}),{threshold:.35}).observe(fv);
 sync();
}
}
