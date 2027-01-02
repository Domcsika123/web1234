(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],L=s=>(window.AC_T||{})[s]||s;
/* services dropdown */
const dd=$('.dd');
if(dd){const b=$('button',dd),set=o=>{dd.classList.toggle('on',o);b.setAttribute('aria-expanded',o)};
  b.addEventListener('click',()=>set(!dd.classList.contains('on')));
  if(matchMedia('(hover:hover)').matches){let t;dd.addEventListener('pointerenter',()=>{clearTimeout(t);set(true)});dd.addEventListener('pointerleave',()=>{t=setTimeout(()=>set(false),120)});b.addEventListener('click',()=>set(true))}
  document.addEventListener('click',e=>{if(!dd.contains(e.target))set(false)});
  dd.addEventListener('focusout',e=>{if(!dd.contains(e.relatedTarget))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});}
/* header takes the hero's colour while the hero is under it */
const nv=$('.nav.on'),he=$('main>section');
if(nv)new IntersectionObserver(([e])=>nv.classList.toggle('on',e.isIntersecting),{rootMargin:'-71px 0px 0px 0px'}).observe(he);
/* mobile menu */
const menu=$('#menu'),op=$('#menuOpen');
if(menu){const set=o=>{menu.classList.toggle('on',o);op.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';$$('main,footer,.bar,.nav').forEach(x=>x.inert=o);(o?$('#menuClose'):op).focus({preventScroll:true})};
  op.addEventListener('click',()=>set(true));$('#menuClose').addEventListener('click',()=>set(false));
  $$('a',menu).forEach(a=>a.addEventListener('click',()=>set(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on'))set(false)});
  matchMedia('(min-width:821px)').addEventListener('change',e=>{if(e.matches&&menu.classList.contains('on'))set(false)});}
/* works: pictures only; hovering, focusing or tapping a trade shows its design */
const wl=$$('.wk-list button'),wi=$$('.wk-it');
if(wl.length){const show=i=>{wl.forEach((a,j)=>{a.classList.toggle('on',i===j);a.setAttribute('aria-pressed',i===j)});wi.forEach((a,j)=>a.classList.toggle('on',i===j))};
  wl.forEach((a,i)=>{a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(i)});a.addEventListener('focus',()=>show(i));a.addEventListener('click',()=>show(i))});
  const pre=()=>wi.forEach(w=>$$('img',w).forEach(m=>{m.loading='eager';const n=new Image;n.sizes=m.sizes;n.srcset=m.srcset}));
  $('.wk-list').addEventListener('pointerenter',pre,{once:true});}
/* form */
const form=$('#form');
if(form){const mail=/^\S+@\S+\.\S+$/,F=form.elements,btn=$('button[type=submit]',form),msg=$('.msg',form);
  const pick=v=>$$('input[name=szolg]',form).forEach(c=>{if(c.value===v)c.checked=true});
  if(form.dataset.pre)pick(form.dataset.pre);
  const q=new URLSearchParams(location.search).get('szolgaltatas');if(q)q.split(',').forEach(s=>$$('input[name=szolg]',form).forEach(c=>{if(c.dataset.k===s.trim())c.checked=true}));
  $$('[data-want]').forEach(a=>a.addEventListener('click',()=>{pick(a.dataset.want);if(a.dataset.note&&!F.message.value.trim())F.message.value=a.dataset.note+' '}));
  const order=[F.name,F.email,F.phone,F.message];
  order.slice(0,3).forEach((el,i)=>el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();order[i+1].focus()}}));
  const good=el=>el.type==='checkbox'?el.checked:el.type==='email'?mail.test(el.value.trim()):el.value.trim().length>1;
  const req=[form.querySelector('[name=name]'),F.email,F.message,F.privacy];
  const mark=el=>{const ok=good(el);el.closest('.f,.ok').classList.toggle('bad',!ok);el.setAttribute('aria-invalid',!ok);return ok};
  req.forEach(el=>el.addEventListener('input',()=>{if(el.closest('.bad'))mark(el)}));
  const picked=()=>$$('input[name=szolg]:checked',form).map(c=>c.value).join(', ');
  const val=n=>form.querySelector(`[name=${n}]`).value.trim();
  form.addEventListener('submit',async e=>{e.preventDefault();
    const bad=req.filter(el=>!mark(el));if(bad.length){bad[0].focus();return}
    if(val('_gotcha'))return;
    btn.disabled=true;btn.textContent=L('Küldés…');msg.textContent='';
    try{const r=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:val('name'),email:val('email'),phone:val('phone'),message:val('message'),privacy:true,szolgaltatasok:picked(),oldal:document.title})});
      if(!r.ok)throw 0;
      const d=$('#done');d.hidden=false;form.hidden=true;d.focus();
    }catch(x){const body=`${L('Név')}: ${val('name')}\nE-mail: ${val('email')}\n${L('Telefon')}: ${val('phone')||'–'}\n${L('Érdekel')}: ${picked()||'–'}\n\n${val('message')}`;
      msg.innerHTML=L('Most nem sikerült elküldeni. <a>Küldd el e-mailben</a>, a szöveget már beírtuk, vagy hívj:')+' <a href="tel:+36306489678">+36 30 648 9678</a>.';
      $('a',msg).href='mailto:info@auracode.hu?subject='+encodeURIComponent(L('Ajánlatkérés')+' – '+val('name'))+'&body='+encodeURIComponent(body);
      btn.disabled=false;btn.textContent=L('Küldés')}
  });
  const bar=$('.bar'),hb=$('main>section .btn');
  /* the bottom bar steps aside while the hero's own button or the form is on screen */
  if(bar){let a=false,b=false;const u=()=>bar.classList.toggle('off',a||b);new IntersectionObserver(([e])=>{a=e.isIntersecting||e.boundingClientRect.top<0;u()}).observe($('#kapcsolat'));if(hb)new IntersectionObserver(([e])=>{b=e.isIntersecting;u()}).observe(hb)}}
/* contact shortcuts */
const cp=$('#copy');
if(cp)cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('info@auracode.hu');cp.textContent=L('Kimásolva')}catch(e){cp.textContent='info@auracode.hu'}setTimeout(()=>cp.textContent=L('Cím másolása'),2000)});
const sms=$('#sms');
if(sms){const ios=/iP(hone|ad|od)/.test(navigator.userAgent);sms.href='sms:+36306489678'+(ios?'&':'?')+'body='+encodeURIComponent(sms.dataset.b)}
})();
