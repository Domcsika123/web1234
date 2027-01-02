/* Service page heroes. Each block runs only where its element exists. */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,sb=$('.stp');
let play=!calm;const subs=[];
if(sb){if(calm)sb.remove();else sb.addEventListener('click',()=>{play=!play;sb.setAttribute('aria-pressed',!play);sb.setAttribute('aria-label',(s=>(window.AC_T||{})[s]||s)(play?'Mozgás megállítása':'Mozgás indítása'));subs.forEach(f=>f())})}
/* clock that only runs while the hero is visible and not paused; gives ms since start */
const clock=(el,fn)=>{let seen=false,raf=0,last=0,t=0;const go=()=>{if(!raf&&seen&&play){last=0;raf=requestAnimationFrame(tick)}},tick=n=>{raf=0;t+=last?Math.min(60,n-last):0;last=n;fn(t,n);if(seen&&play)raf=requestAnimationFrame(tick)};
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;go()}).observe(el);subs.push(go)};

/* five complete home pages, each in its own colour world, wiping over each other */
const wb=$('.wb');
if(wb){const W=$$('.wd',wb),B=$$('.wb-nv div button',wb),lab=$('.wb-nv p',wb),nav=$('.nav');
  /* text, button background, button text */
  const C=[['#F8D9CC','#F8D9CC','#2A0612'],['#2A1410','#A84410','#FFF7EF'],['#FFE3C8','#F0B429','#2A123D'],['#0E0F0E','#0E0F0E','#FFFFFF'],['#FFFFFF','#FFFFFF','#16262D']];
  const DUR=4600;let cur=0,t0=0,busy=false,now=0;
  const ready=i=>{const m=$('img',W[i]);m.loading='eager';return m.decode().catch(()=>{})};
  const go=async i=>{if(busy||i===cur)return;busy=true;await ready(i);const a=W[cur],b=W[i];W.forEach(w=>w.classList.remove('in','out'));a.classList.add('out');a.classList.remove('on');b.classList.add('on','in');
    wb.style.cssText=`--wc:${C[i][0]};--wb:${C[i][1]};--wt:${C[i][2]}`;if(nav)nav.style.cssText=`--wc:${C[i][0]};--wb:${C[i][1]};--wt:${C[i][2]}`;
    B.forEach((x,j)=>{x.setAttribute('aria-pressed',i===j);$('i',x).style.transform=j<i?'scaleX(1)':''});lab.textContent=B[i].getAttribute('aria-label');cur=i;t0=now;
    setTimeout(()=>{a.classList.remove('out');busy=false;ready((cur+1)%W.length)},calm?0:1300)};
  B.forEach((b,i)=>b.addEventListener('click',()=>{go(i);if(!play)$('i',b).style.transform='scaleX(1)'}));
  let sx=0,sy=0;wb.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  wb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)go((cur+(dx<0?1:W.length-1))%W.length)},{passive:true});
  addEventListener('load',()=>ready(1),{once:true});
  if(calm)$('i',B[0]).style.transform='scaleX(1)';
  else clock(wb,t=>{now=t;if(busy)return;const q=(t-t0)/DUR;$('i',B[cur]).style.transform=`scaleX(${Math.min(1,q)})`;if(q>=1)go((cur+1)%W.length)})}

/* numbers made of dots */
const dc=$('.dots');
if(dc){const cx=dc.getContext('2d'),host=dc.parentElement,box=$('.num'),cap=$$('.num li'),T=cap.map(l=>$('b',l).textContent.replace(/\u00a0/g,' '));
  let W=0,H=0,P=[],sets=[],step=8,rad=3,cur=-1,mx=-999,my=-999;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const build=()=>{const r=host.getBoundingClientRect(),b=box.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;dc.width=W*d;dc.height=H*d;cx.setTransform(d,0,0,d,0,0);
    const bw=b.width,bh=b.height,ox=b.left-r.left,oy=b.top-r.top,o=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
    step=Math.max(4.6,Math.min(10,bw/150));rad=step*.4;
    sets=T.map(t=>{o.canvas.width=Math.ceil(bw);o.canvas.height=Math.ceil(bh);let f=bh*1.12;o.font=`600 ${f}px "Host Grotesk",Arial`;const m=o.measureText(t).width;if(m>bw){f*=bw/m;o.font=`600 ${f}px "Host Grotesk",Arial`}
      o.textBaseline='alphabetic';o.fillText(t,-f*.03,bh*.5+f*.355);const D=o.getImageData(0,0,o.canvas.width,o.canvas.height).data,pt=[];
      for(let y=step/2;y<bh;y+=step)for(let x=step/2;x<bw;x+=step)if(D[((y|0)*o.canvas.width+(x|0))*4+3]>120)pt.push([x+ox,y+oy]);
      for(let i=pt.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pt[i],pt[j]]=[pt[j],pt[i]]}return pt});
    const n=Math.max(...sets.map(s=>s.length));
    P=Array.from({length:n},()=>{const x=rnd(0,W),y=rnd(oy-bh*.1,H);return{x,y,vx:0,vy:0,hx:rnd(0,W),hy:rnd(oy-10,H),r:0,a:rnd(0,6.28),s:rnd(.05,.11)}})};
  const PER=4600;
  const frame=t=>{const i=Math.floor(t/PER)%sets.length,loose=t%PER>PER-650;if(i!==cur){cur=i;cap.forEach((l,j)=>l.classList.toggle('on',j===i))}
    const S=sets[i];cx.clearRect(0,0,W,H);cx.fillStyle=i===1?'#FFF8EE':'#141615';cx.beginPath();
    for(let k=0;k<P.length;k++){const p=P[k],q=S[k],free=loose||!q;const tx=free?p.hx+Math.cos(p.a+t*.0004)*16:q[0],ty=free?p.hy+Math.sin(p.a+t*.0005)*16:q[1];
      const s=free?p.s*.35:p.s;p.vx+=(tx-p.x)*s*.16;p.vy+=(ty-p.y)*s*.16;
      const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;if(d2<9000){const f=(1-d2/9000)*1.5,l=Math.sqrt(d2)||1;p.vx+=dx/l*f;p.vy+=dy/l*f}
      p.vx*=.84;p.vy*=.84;p.x+=p.vx;p.y+=p.vy;p.r+=((free?rad*.42:rad)-p.r)*.08;cx.moveTo(p.x+p.r,p.y);cx.arc(p.x,p.y,p.r,0,6.283)}
    cx.fill()};
  const still=()=>{cur=1;cap.forEach((l,j)=>l.classList.toggle('on',j===1));cx.clearRect(0,0,W,H);cx.fillStyle='#FFF8EE';cx.beginPath();sets[1].forEach(([x,y])=>{cx.moveTo(x+rad,y);cx.arc(x,y,rad,0,6.283)});cx.fill()};
  if(matchMedia('(hover:hover)').matches){host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});host.addEventListener('pointerleave',()=>{mx=my=-999})}
  host.classList.add('js');
  Promise.race([document.fonts.load('600 100px "Host Grotesk"','0123456789 Ft'),new Promise(r=>setTimeout(r,1500))]).then(()=>{build();if(calm)still();else clock(host,frame);
    let w=innerWidth;addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;build();if(calm)still()})})}

/* one enquiry running through the connected tools */
const fl=$('.flow');
if(fl){const sv=$('svg',fl),[bg,fg]=$$('path',sv),dot=$('circle',sv),li=$$('li',fl);let L=1,at=[];
  const lay=()=>{const r=sv.getBoundingClientRect(),c=li.map(l=>{const b=l.getBoundingClientRect();return[b.left-r.left+b.width/2,b.top-r.top+b.height/2]}),v=r.width<821;
    sv.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);
    const pts=v?[[c[0][0],-20],...c,[c[5][0],r.height+20]]:[[-40,c[1][1]],...c,[r.width+40,c[4][1]]];let d='M'+pts[0];
    for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[x,y]=pts[i];d+=v?`L${x} ${y}`:`C${(a+x)/2} ${b} ${(a+x)/2} ${y} ${x} ${y}`}
    bg.setAttribute('d',d);fg.setAttribute('d',d);L=bg.getTotalLength();fg.style.strokeDasharray=L;
    let k=0;at=c.map(([x,y])=>{let best=1e9,bi=k;for(let s=k;s<=L;s+=4){const q=bg.getPointAtLength(s),e=(q.x-x)**2+(q.y-y)**2;if(e<best){best=e;bi=s}}k=bi;return bi})};
  const T=15000,RUN=.84;
  const show=s=>{fg.style.strokeDashoffset=L-s;const q=bg.getPointAtLength(s);dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y);
    let now=-1;at.forEach((a,i)=>{if(s>=a-50)now=i});li.forEach((l,i)=>{l.classList.toggle('on',i===now&&s<L-4);l.classList.toggle('ok',i<now||(i===now&&s>=L-4))})};
  /* on a phone the page travels down with the enquiry, until the last card or until the visitor touches the screen */
  let ride=false,touched=false,done=false,lap=-1,pos=0,off=0;
  const stop=e=>{if(e.target.closest&&e.target.closest('.ck'))return;touched=true;ride=false};['touchstart','wheel','keydown','pointerdown'].forEach(e=>addEventListener(e,stop,{passive:true}));
  const travel=(t,s)=>{const n=Math.floor(t/T);if(n!==lap){lap=n;ride=!touched&&innerWidth<821&&scrollY<8&&!document.querySelector('.ck');pos=scrollY}
    if(!ride)return;if(Math.abs(scrollY-pos)>12){ride=false;return}
    const y=sv.getBoundingClientRect().top+scrollY+bg.getPointAtLength(s).y-innerHeight*.5;if(y>pos){pos+=(y-pos)*.07;scrollTo({top:pos,behavior:'instant'})}
    if(s>=L&&y-pos<1){ride=false;done=true}};
  const start=()=>{lay();if(calm)show(L);else clock(fl,t=>{/* after the ride the finished row stays; it starts again from the top of the page */
    if(done){if(scrollY>8)return;done=false;off=t;lap=-1}t-=off;const s=Math.min(1,(t%T)/(T*RUN))*L;show(s);travel(t,s)});let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;lay();if(calm)show(L)}})};
  (document.fonts?document.fonts.ready:Promise.resolve()).then(start)}

})();
