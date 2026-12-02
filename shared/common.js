(function(){
const C=window.CONTENT,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,QA=new URLSearchParams(location.search).has('qa');if(QA)addEventListener('DOMContentLoaded',()=>document.documentElement.classList.add('qa'));
window.U={C,$,$$,rm,
 esc:s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m])),
 pad:n=>String(n).padStart(2,'0'),
 photo(pal,kind){const src=(kind==='poster')?C.photoPoster:(kind==='face'||kind==='center'?C.photoFace:C.photo);return src?`<img src="${src}" alt="${C.nameEn}" width="1024" height="1280">`:Art.portrait(pal||{})},
 reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('[data-rv]').forEach((el,i)=>{el.style.setProperty('--d',(i%4)*70+'ms');if(rm||QA)el.classList.add('in');else io.observe(el)})},
 counters(){$$('[data-count]').forEach(el=>{const to=+el.dataset.count;if(QA){el.textContent=to;return}const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();if(rm||QA){el.textContent=to;return}let c=0;const t=setInterval(()=>{c+=Math.max(1,Math.ceil(to/40));if(c>=to){c=to;clearInterval(t)}el.textContent=c},30)}});io.observe(el)})},
 form(f){if(!f)return;const note=$('.form-note',f);const rules={name:v=>v.trim().length>=2||'اكتب اسمك',contact:v=>/^\S+@\S+\.\S+$/.test(v.trim())||/^\+?\d[\d\s-]{8,}$/.test(v.trim())||'إيميل أو رقم صح',msg:v=>v.trim().length>=10||'اكتب 10 حروف على الأقل'};
  $$('[data-f]',f).forEach(i=>{const chk=()=>{const r=rules[i.dataset.f](i.value),ok=r===true;i.closest('.fld').classList.toggle('bad',!ok&&i.value!=='');i.closest('.fld').classList.toggle('ok',ok);$('.err',i.closest('.fld')).textContent=ok||i.value===''?'':r;return ok};i.addEventListener('input',chk);i.addEventListener('blur',chk);i._chk=chk});
  f.addEventListener('submit',e=>{e.preventDefault();let ok=true;$$('[data-f]',f).forEach(i=>{const r=rules[i.dataset.f](i.value);if(r!==true){ok=false;i.closest('.fld').classList.add('bad');$('.err',i.closest('.fld')).textContent=r}});
   if(!ok){note.textContent='راجع الحقول الحمرا.';note.className='form-note bad';return}
   if(C.email){const b=encodeURIComponent(f.msg.value+'\n\n'+f.name.value+' — '+f.contact.value);location.href='mailto:'+C.email+'?subject='+encodeURIComponent('رسالة من البورتفوليو')+'&body='+b;note.textContent='بيفتح تطبيق الإيميل عندك.';note.className='form-note ok'}
   else{note.textContent=C.contact.formNote;note.className='form-note info'}})},
 links(){const m=$('#lnkMail'),w=$('#lnkWa'),g=$('#lnkGh');if(m&&C.email)m.href='mailto:'+C.email;if(w&&C.whatsapp)w.href=C.whatsapp;if(g)g.href=C.github;$$('[data-empty-hide]').forEach(a=>{if(a.getAttribute('href')==='#')a.setAttribute('aria-disabled','true')})},
 top(){const b=$('#toTop');if(b)b.addEventListener('click',()=>scrollTo({top:0,behavior:rm?'auto':'smooth'}))},
 init(){this.reveal();this.counters();this.links();this.top();}
};
})();
