/* Cookie choice and statistics. PostHog is only downloaded after a "yes"; the stored keys are the ones the privacy policy names. */
(()=>{
const KEY='auracode-consent',V=1,PH='phc_xAvL2Iq4tFmANRE7kzbKwaSqp1HJjN7x48s3vr0CMjs';
const T=JSON.parse(document.getElementById('ck-t').textContent),src=document.currentScript.dataset.ph;
const get=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));return s&&s.v===V&&typeof s.analytics==='boolean'?s:null}catch(e){return null}};
let now=get(),ph=null,active=false,loading=null;
const mine=n=>/(^|__)ph_/.test(n);
const wipe=()=>{const h=location.hostname,p=h.split('.'),d=['',h,'.'+h];for(let i=1;i<p.length-1;i++)d.push('.'+p.slice(i).join('.'));
  document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(mine).forEach(n=>d.forEach(x=>{document.cookie=`${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${x?`; domain=${x}`:''}`}));
  for(const k of ['localStorage','sessionStorage'])try{const s=window[k];Object.keys(s).filter(mine).forEach(x=>s.removeItem(x))}catch(e){}};
const load=()=>loading=loading||import(src).then(m=>{const p=m.default||m.posthog;p.init(PH,{api_host:'https://us.i.posthog.com',person_profiles:'identified_only',capture_pageview:false,opt_out_capturing_by_default:true,persistence:'memory',disable_session_recording:true,session_recording:{maskAllInputs:true,recordCrossOriginIframes:true}});return ph=p});
const grant=async()=>{const p=await load();if(!now||!now.analytics||active)return;p.set_config({persistence:'localStorage+cookie'});p.opt_in_capturing({captureEventName:false});p.startSessionRecording();p.capture('$pageview');active=true};
const revoke=()=>{if(ph&&active){ph.opt_out_capturing();ph.stopSessionRecording();ph.reset();ph.set_config({persistence:'memory'})}active=false;wipe()};
const apply=()=>{now&&now.analytics?grant().catch(()=>{}):revoke()};
let box=null;
const close=()=>{if(box){box.remove();box=null}};
const decide=a=>{now={v:V,analytics:!!a,date:new Date().toISOString()};try{localStorage.setItem(KEY,JSON.stringify(now))}catch(e){}close();apply()};
const show=(set,focus)=>{close();box=document.createElement('div');box.className='ck';box.setAttribute('role','dialog');box.setAttribute('aria-labelledby','ck-h');box.tabIndex=-1;
  const x=now?`<button type="button" class="x" aria-label="${T.back}"></button>`:'';
  box.innerHTML=set?`<h2 id="ck-h">${T.title}</h2>${x}<div class="rw"><div><b>${T.necessaryTitle}</b><p>${T.necessaryText}</p></div><small>${T.alwaysOn}</small></div><label class="rw"><div><b>${T.analyticsTitle}</b><p>${T.analyticsText}</p></div><input type="checkbox" role="switch"${now&&now.analytics?' checked':''}></label><div class="bt"><button type="button" class="btn dk" data-a="s">${T.save}</button>${now?'':`<button type="button" class="btn ln" data-a="b">${T.back}</button>`}</div>`
   :`<h2 id="ck-h">${T.title}</h2>${x}<p>${T.text} <a href="/adatvedelem">${T.privacy}</a></p><div class="bt"><button type="button" class="btn dk" data-a="y">${T.accept}</button><button type="button" class="btn dk" data-a="n">${T.reject}</button></div><button type="button" class="st" data-a="o">${T.settings}</button>`;
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a==='y')decide(true);else if(a==='n')decide(false);else if(a==='s')decide(box.querySelector('input').checked);else if(a==='o')show(true,true);else if(a==='b')show(false,true);else close()});
  box.addEventListener('keydown',e=>{if(e.key==='Escape'&&now)close()});
  document.body.append(box);if(focus)box.focus()};
document.querySelectorAll('[data-ck]').forEach(b=>b.addEventListener('click',()=>show(true,true)));
/* remembers the chosen language for the next visit */
document.querySelectorAll('[data-lang]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('auracode-lang',a.dataset.lang)}catch(e){}}));
apply();if(!now)show(false);
})();
