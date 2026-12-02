(()=>{
const S=window.SITE,$=s=>document.querySelector(s);
// loader
let n=0;const num=$('#ldNum'),bar=$('#ldBar'),ld=$('#loader');
const t=setInterval(()=>{n=Math.min(100,n+Math.ceil(Math.random()*9));num.textContent=String(n).padStart(3,'0');bar.style.width=n+'%';if(n>=100){clearInterval(t);setTimeout(()=>{ld.classList.add('done');counters()},250)}},45);
if(/nl/.test(location.search)){ld.style.display='none';counters()}
setTimeout(()=>ld.classList.add('done'),4500);
// photo
if(S.photo){const i=$('#photoImg');i.src=S.photo;i.hidden=false;$('#photoPh').hidden=true}
// contact
if(S.email)$('#lnkMail').href=S.email;if(S.whatsapp)$('#lnkWa').href=S.whatsapp;
$('#skills').innerHTML=S.skills.map(s=>`<li>${s}</li>`).join('');
const shape=s=>s==='cube'?'<div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div>':s==='ring'?'<div class="ring"></div>':'<div class="orb"></div>';
// 3D
$('#grid3d').innerHTML=S.work3d.map(w=>`<article class="card3 glass tilt rv"><div class="media">${w.img?`<img src="${w.img}" alt="${w.title}" loading="lazy">`:`<div class="scene">${shape(w.shape)}</div>`}</div>${w.img?'':'<span class="slot-tag mono">[ مكان الصورة ]</span>'}<div class="cap"><b>${w.title}</b><span class="mono">${w.tag}</span></div></article>`).join('');
// web
$('#gridWeb').innerHTML=S.web.map(w=>{const tag=w.url?'a':'div';const href=w.url?` href="${w.url}" target="_blank" rel="noopener"`:'';return `<${tag}${href} class="browser glass tilt rv"><div class="bar"><i></i><i></i><i></i><span class="mono">${w.url?w.url.replace(/^https?:\/\//,''):'your-site.com'}</span></div><div class="screen">${w.img?`<img src="${w.img}" alt="${w.title}" loading="lazy">`:'<div class="wire"><b></b><b></b><b></b><b></b><b></b></div>'}</div><div class="meta"><b>${w.title}</b><span class="mono">${w.tag} ↗</span></div></${tag}>`}).join('');
// decks
$('#railDecks').innerHTML=S.decks.map((d,i)=>`<article class="slide glass tilt"><div class="s16">${d.img?`<img src="${d.img}" alt="${d.title}" loading="lazy">`:`<div class="ph2"><h4>${d.title}</h4><div class="bars"><i></i><i></i><i></i></div><span class="big">0${i+1}</span></div>`}</div><div class="meta"><b>${d.title}</b><span class="mono">${d.tag}</span></div></article>`).join('');
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.sec-h,.about-g>*,.rv,.links,.mega2').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
// tilt
document.querySelectorAll('.tilt').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`});el.addEventListener('mouseleave',()=>el.style.transform='')});
// glow
addEventListener('pointermove',e=>{const g=$('#glow');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
function counters(){document.querySelectorAll('[data-count]').forEach(el=>{const to=+el.dataset.count;let c=0;const id=setInterval(()=>{c+=Math.ceil(to/40);if(c>=to){c=to;clearInterval(id)}el.textContent=c},30)})}
})();
