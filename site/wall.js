/* Home hero: a curved wall of site designs seen from the inside of a cylinder. WebGL2, no library. */
(()=>{
const sec=document.querySelector('.hv'),cv=sec.querySelector('canvas'),gap=sec.querySelector('.gap'),pb=sec.querySelector('.stp');
const base=sec.dataset.img,D=sec.dataset.d.split(','),M=sec.dataset.m.split(','),G=sec.dataset.g.split(',');
const opt={antialias:true,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'};
/* without a real GPU the wall is drawn as a still picture */
const gl=cv.getContext('webgl2',opt),ri=gl&&gl.getExtension('WEBGL_debug_renderer_info'),soft=!!ri&&/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(ri.UNMASKED_RENDERER_WEBGL));
const calm=soft||matchMedia('(prefers-reduced-motion:reduce)').matches;
const flat=()=>{sec.classList.add('flat');pb.remove();gap.innerHTML=innerWidth<600?M.slice(0,3).map(n=>`<img src="${base}${n}-m-560.webp" alt="" width="560" height="1212">`).join(''):D.slice(0,3).map(n=>`<img src="${base}${n}-800.webp" alt="" width="800" height="500">`).join('')};
if(!gl){flat();return}
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,`#version 300 es
in vec2 p;uniform float a0,da,R,P,h,cy;uniform vec2 v;out vec2 uv;out float sd;
void main(){float a=a0+da*p.x;float X=R*sin(a),Z=R-R*cos(a);float w=(P-Z)/P;uv=p;sd=abs(a);
gl_Position=vec4(X/(v.x*.5),((.5-p.y)*h)/(v.y*.5)+cy*w,0.,w);}`));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 uv;in float sd;uniform sampler2D t;uniform vec2 sz;uniform float rad,al;out vec4 o;
void main(){vec2 q=abs((uv-.5)*sz)-sz*.5+rad;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-rad;
float aa=fwidth(d);float m=(1.-smoothstep(-aa,aa*.5,d))*al;vec3 c=texture(t,uv,-.7).rgb*mix(1.,.6,smoothstep(.45,1.1,sd));c=mix(c,vec3(.96,.94,.9),.2*smoothstep(-1.6,-.6,d));o=vec4(c*m,m);}`));
gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){flat();return}
gl.useProgram(pr);
const U=n=>gl.getUniformLocation(pr,n),u={};['a0','da','R','P','h','cy','v','t','sz','rad','al'].forEach(n=>u[n]=U(n));
const N=28,vs=[];for(let i=0;i<=N;i++)vs.push(i/N,0,i/N,1);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vs),gl.STATIC_DRAW);
const at=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const an=gl.getExtension('EXT_texture_filter_anisotropic');
let cap=3,slow=0,fr=0,W=0,H=0,dpr=1,cy=0,h=0,R=1,items=[],rot=0,vel=0,drag=null,t0=0,last=0,seen=true,play=!calm,raf=0,small=null;
const cache={};
const tex=(n,ar)=>cache[n]||(cache[n]={n,ar,on:0,t:null,load(){if(this.im)return;const im=this.im=new Image;im.decoding='async';im.src=base+n+'.webp';
  im.decode().then(()=>self.createImageBitmap?createImageBitmap(im):im).then(px=>{this.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,px);if(px.close)px.close();gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    if(an&&!soft)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);this.on=performance.now();kick()}).catch(()=>{})}});
const size=()=>{const r=sec.getBoundingClientRect(),g=gap.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,soft?1:cap);
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);gl.viewport(0,0,cv.width,cv.height);
  h=g.height;cy=1-2*((g.top-r.top+h/2)/H);
  const s=W<600;if(s!==small){small=s;
    /* phones see phone designs only; the list runs round twice so the curve stays gentle */
    const names=s?[...M,...M].map(n=>[n+'-m-560',390/844]):D.flatMap((n,i)=>[[n+(W*dpr>1500?'-1600':'-800'),1.6],G[i]?[G[i]+'-m-560',390/844]:null]).filter(Boolean);
    items=names.map(([n,ar])=>({x:tex(n,ar),ar}))}
  const gp=s?12:26,tot=items.reduce((a,i)=>a+i.ar*h+gp,0);R=tot/(2*Math.PI);let a=s?-items[0].ar*h/2/R:-items[0].ar*h/2/R;
  items.forEach(i=>{i.a=a;i.da=i.ar*h/R;a+=i.da+gp/R});
  // nearest first, so the visible part appears soonest
  [...items].sort((p,q)=>Math.abs(nrm(p.a+p.da/2))-Math.abs(nrm(q.a+q.da/2))).forEach((i,k)=>{if(!soft||k<(s?3:5)||Math.abs(nrm(i.a+i.da/2))-i.da/2<Math.atan(W/2/R)+.05)setTimeout(()=>i.x.load(),k<5?0:600)});kick()};
const nrm=a=>{a%=2*Math.PI;return a>Math.PI?a-2*Math.PI:a<-Math.PI?a+2*Math.PI:a};
const ease=x=>x>=1?1:1-Math.pow(2,-10*x);
function draw(now){raf=0;const gapMs=last?now-last:0,dt=Math.min(50,gapMs||16);last=now;
  /* too slow for this device: first fewer pixels, then no automatic motion */
  if(gapMs&&!calm&&play&&t0&&now-t0>2500){slow+=gapMs;if(++fr===50){if(slow/50>36){if(cap>2){cap=2;setTimeout(size)}else pb.click()}slow=fr=0}}
  if(!t0&&items.some(i=>i.x.on))t0=now;
  const q=calm?1:t0?ease((now-t0)/2200):0;
  if(!drag){vel*=Math.pow(.95,dt/16);rot+=vel*dt+(play?-dt*(small?.000032:.000042):0)}
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(u.v,W,H);gl.uniform1f(u.R,R);gl.uniform1f(u.P,R*1.04);gl.uniform1f(u.h,h*(.86+.14*q));gl.uniform1f(u.cy,cy);gl.uniform1f(u.rad,small?13:14);gl.uniform1i(u.t,0);
  let fade=false;
  for(const i of items){if(!i.x.t)continue;let a=nrm(i.a+i.da/2+rot+(1-q)*1.5);if(Math.abs(a)-i.da/2>1.45)continue;
    const al=calm?1:Math.min(1,(now-i.x.on)/500);if(al<1)fade=true;
    gl.bindTexture(gl.TEXTURE_2D,i.x.t);gl.uniform1f(u.a0,a-i.da/2);gl.uniform1f(u.da,i.da);gl.uniform2f(u.sz,i.ar*h,h);gl.uniform1f(u.al,al);gl.drawArrays(gl.TRIANGLE_STRIP,0,vs.length/2)}
  if(seen&&(play||q<1||fade||drag||Math.abs(vel)>1e-6))kick()}
const kick=()=>{if(!raf&&seen)raf=requestAnimationFrame(draw)};
new IntersectionObserver(([e])=>{seen=e.isIntersecting;last=0;kick()}).observe(sec);
/* drag with the mouse or a finger; vertical swipes still scroll the page */
cv.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,t:e.timeStamp};vel=0;cv.setPointerCapture(e.pointerId);sec.classList.add('gr');kick()});
cv.addEventListener('pointermove',e=>{if(!drag)return;const d=(e.clientX-drag.x)/R,t=Math.max(1,e.timeStamp-drag.t);rot+=d;vel=vel*.5+d/t*.5;drag={x:e.clientX,t:e.timeStamp};kick()});
const up=()=>{if(!drag)return;drag=null;if(calm)vel=0;sec.classList.remove('gr');kick()};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
pb.addEventListener('click',()=>{play=!play;pb.setAttribute('aria-pressed',!play);pb.setAttribute('aria-label',(s=>(window.AC_T||{})[s]||s)(play?'Mozgás megállítása':'Mozgás indítása'));kick()});
if(calm)pb.remove();
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);flat()});
let w0=0;const rs=()=>{if(innerWidth===w0)return;w0=innerWidth;size()};rs();addEventListener('resize',rs);
if(document.fonts)document.fonts.ready.then(size);
})();
