(()=>{
const S=window.SITE,$=s=>document.querySelector(s);
$('#dock').innerHTML=[['#top','c-orange','◆'],['#work3d','c-blue','3D'],['#web','c-green','</>'],['#decks','c-pink','▤'],['#contact','c-orange','✉']].map(([h,c,t])=>`<a href="${h}"><b class="clay ${c}">${t.replace('<','&lt;').replace('>','&gt;')}</b></a>`).join('');
if(S.photo){const i=$('#photoImg');i.src=S.photo;i.hidden=false;$('#photoPh').hidden=true}
if(S.email)$('#lnkMail').href=S.email;if(S.whatsapp)$('#lnkWa').href=S.whatsapp;
$('#skills').innerHTML=S.skills.map(s=>`<li>${s}</li>`).join('');
const shape=s=>s==='cube'?'<div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div>':s==='ring'?'<div class="ring"></div>':'<div class="orb"></div>';
const folder=(inner,meta,href)=>{const t=href?'a':'div',h=href?` href="${href}" target="_blank" rel="noopener"`:'';return `<${t}${h} class="fcard rv"><i class="tab"></i><div class="body">${inner}<div class="meta">${meta}</div></div></${t}>`};
$('#grid3d').innerHTML=S.work3d.map(w=>folder(`<div class="media">${w.img?`<img src="${w.img}" alt="${w.title}" loading="lazy">`:`<div class="scene">${shape(w.shape)}</div><span class="slot mono">[ مكان الصورة ]</span>`}</div>`,`<b>${w.title}</b><span class="mono">${w.tag}</span>`)).join('');
$('#gridWeb').innerHTML=S.web.map(w=>folder(`<div class="media screen">${w.img?`<img src="${w.img}" alt="${w.title}" loading="lazy">`:'<div class="wire"><b></b><b></b><b></b><b></b><b></b></div><span class="slot mono">[ مكان الصورة ]</span>'}</div>`,`<b>${w.title}</b><span class="mono">${w.tag} ↗</span>`,w.url)).join('');
$('#railDecks').innerHTML=S.decks.map((d,i)=>folder(`<div class="media">${d.img?`<img src="${d.img}" alt="${d.title}" loading="lazy">`:`<div class="deck"><h4>${d.title}</h4><div class="bars"><i></i><i></i><i></i></div><span class="n">0${i+1}</span></div>`}</div>`,`<b>${d.title}</b><span class="mono">${d.tag}</span>`,d.url)).join('');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*70+'ms';io.observe(el)});
document.querySelectorAll('.stack .clay').forEach((c,i)=>c.style.setProperty('--i',i-1));
document.querySelectorAll('[data-count]').forEach(el=>{const to=+el.dataset.count;let c=0;const id=setInterval(()=>{c+=1;if(c>=to){c=to;clearInterval(id)}el.textContent=c},45)});
})();
