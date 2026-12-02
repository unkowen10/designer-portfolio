/* FX layer: scroll progress, parallax, heading clip reveals. Transform-only, rAF-throttled. */
(()=>{const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,QA=new URLSearchParams(location.search).has('qa');
addEventListener('DOMContentLoaded',()=>{
/* progress bar */
const bar=document.createElement('div');bar.className='prog';bar.innerHTML='<i></i>';document.body.appendChild(bar);const fill=bar.firstChild;
/* heading reveals */
const heads=[...document.querySelectorAll('.sec h2,.sec .idx')];
heads.forEach((h,i)=>h.setAttribute('data-rv','clip'));
if(!rm&&!QA){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});heads.forEach(h=>io.observe(h))}
else heads.forEach(h=>h.classList.add('in'));
/* watermark words on sections */
const wm={about:'ABOUT',work:'WORK',services:'SERVICES',skills:'SKILLS',process:'STEPS',words:'WORDS',contact:'CONTACT'};
Object.entries(wm).forEach(([id,w])=>{const s=document.getElementById(id);if(!s)return;const b=document.createElement('b');b.className='wmark';b.setAttribute('aria-hidden','true');b.textContent=w;b.dataset.plx='.18';s.appendChild(b)});
/* parallax + progress */
const px=[...document.querySelectorAll('.pw .disk,[data-plx]')].map(el=>({el,sp:parseFloat(el.dataset.plx||-.14)}));
if(rm||QA){const set=()=>{const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);fill.style.width=(p*100)+'%'};addEventListener('scroll',set,{passive:true});set();return}
let tick=false;
const loop=()=>{tick=false;const h=document.documentElement,vh=innerHeight;
 fill.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%';
 const mid=h.scrollTop+vh/2;
 px.forEach(({el,sp})=>{const r=el.getBoundingClientRect();const c=h.scrollTop+r.top+r.height/2;el.style.transform=`translate3d(0,${(mid-c)*sp}px,0)`})};
const on=()=>{if(!tick){tick=true;requestAnimationFrame(loop)}};
addEventListener('scroll',on,{passive:true});addEventListener('resize',on);loop();
})})();
