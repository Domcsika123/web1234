/* CRM hero: a storm of loose papers that files itself into one perfect row. WebGL2, no library. */
(()=>{
const sec=document.querySelector('.pv'),cv=sec.querySelector('canvas'),pb=sec.querySelector('.stp');
const gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'});
const flat=()=>{sec.classList.add('flat');pb.remove()};
if(!gl){flat();return}
const ri=gl.getExtension('WEBGL_debug_renderer_info'),soft=!!ri&&/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(ri.UNMASKED_RENDERER_WEBGL));
const calm=soft||matchMedia('(prefers-reduced-motion:reduce)').matches;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const link=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null};
const P=link(`#version 300 es
layout(location=0) in vec2 p;layout(location=1) in vec4 pos;layout(location=2) in vec4 rot;layout(location=3) in vec4 inf;
uniform mat4 vp;uniform vec2 sz;out vec2 uv;out vec3 n;out float fog;flat out vec4 fi;out float hy;
vec3 q(vec4 r,vec3 v){return v+2.*cross(r.xyz,cross(r.xyz,v)+r.w*v);}
void main(){vec2 c=p-.5;float b=inf.z,k=3.+inf.w;vec3 l=vec3(c*sz,0.);l.z=b*(sin(c.x*k+inf.w*7.)+.6*sin(c.y*k*.8+c.x+inf.w*3.))*.3;
vec3 m=normalize(vec3(-b*.3*(k*cos(c.x*k+inf.w*7.)+.6*cos(c.y*k*.8+c.x+inf.w*3.))/sz.x,-b*.3*.48*k*cos(c.y*k*.8+c.x+inf.w*3.)/sz.y,1.));
vec3 w=q(rot,l)*pos.w+pos.xyz;n=q(rot,m);gl_Position=vp*vec4(w,1.);uv=vec2(p.x,1.-p.y);fi=inf;hy=p.y;fog=gl_Position.w;}`,
`#version 300 es
precision highp float;in vec2 uv;in vec3 n;in float fog;in float hy;flat in vec4 fi;uniform sampler2D t;uniform vec2 sz,fr;uniform vec3 bg;uniform float od;out vec4 o;
vec3 cell(float i,vec2 u){vec2 g=vec2(mod(i,4.),floor(i/4.));u=clamp(u,.004,.996);return texture(t,(g+u)/vec2(4.,3.)).rgb;}
void main(){vec2 d=abs((uv-.5)*sz)-sz*.5+.06;float r=length(max(d,0.))+min(max(d.x,d.y),0.)-.06;float a=1.-smoothstep(-fwidth(r),fwidth(r)*.3,r);if(a<.02)discard;
vec2 u=uv;vec3 N=normalize(n);bool bk=!gl_FrontFacing;if(bk){N=-N;u.x=1.-u.x;}
float v=floor(fi.x/16.),id=floor(fi.x)-v*16.,q=fract(fi.x)*1.0101;vec3 c=mix(cell(id,u),cell(7.+v,u),smoothstep(.35,.9,q));if(bk)c=mix(c,vec3(.985,.97,.94),.86);
float hl=fi.y;float ink=1.-dot(c,vec3(.333));c=mix(c,mix(vec3(.072,.078,.075),vec3(.98,.96,.92),clamp(ink*1.5,0.,1.)),hl);
vec3 L=normalize(vec3(.5,.62,.75));float df=max(dot(N,L),0.);c*=mix(vec3(.72,.66,.60),vec3(1.05,1.04,1.025),smoothstep(0.,.9,df));
c*=mix(1.,mix(.84,1.,smoothstep(0.,.6,hy))*mix(1.,.80,smoothstep(.02,.34,uv.x)),q*od*(1.-fi.y));
c=mix(c,bg,smoothstep(fr.x,fr.y,fog));o=vec4(c*a,a);}`);
const G=link(`#version 300 es
layout(location=0) in vec2 p;uniform mat4 vp;uniform vec3 ga,gb;uniform float gy;out vec2 w;void main(){w=(p-.5)*vec2(60.,40.);gl_Position=vp*vec4(w.x,gy,w.y,1.);}`,
`#version 300 es
precision highp float;in vec2 w;uniform vec3 ga,gb;uniform float od;out vec4 o;void main(){vec2 a=ga.xz,b=gb.xz,d=normalize(b-a),n=vec2(-d.y,d.x);float k=dot(w-a,n);
float s=exp(-pow(max(abs(k+.18)-.34,0.)*1.9,2.))*.30+exp(-pow((k-.75)*1.0,2.))*.12;o=vec4(vec3(.20,.13,.07)*s*od,s*od);}`);
if(!P||!G){flat();return}
/* what is written on the papers */
const L10=s=>(window.AC_T||{})[s]||s;
const sheet=()=>{const c=document.createElement('canvas');c.width=2048;c.height=2112;const x=c.getContext('2d'),F='"Host Grotesk",Arial,sans-serif',I='#1b1d1c',S='#8a8c86';
  const cell=(i,bg,f)=>{x.save();x.translate((i%4)*512,(i>>2)*704);x.beginPath();x.rect(0,0,512,704);x.clip();x.fillStyle=bg;x.fillRect(0,0,512,704);f();x.restore()};
  const t=(s,a,b,z,w=500,col=I,al='left')=>{s=L10(s);x.fillStyle=col;x.font=`${w} ${z}px ${F}`;x.textAlign=al;x.fillText(s,a,b)},ln=(a,b,w,col='#d9d6ce',h=3)=>{x.fillStyle=col;x.fillRect(a,b,w,h)},bar=(a,b,w,h=14,col='#dcd9d1')=>{x.fillStyle=col;x.beginPath();x.roundRect(a,b,w,h,h/2);x.fill()};
  cell(0,'#fffdf8',()=>{t('Számla',44,92,52,600);t('2026/0417',468,90,24,400,S,'right');[0,1,2,3].forEach(i=>{const y=190+i*72;ln(44,y-40,424);bar(44,y-16,[190,240,150,210][i]);t(['48 000','92 500','14 000','30 000'][i],468,y,26,400,I,'right')});ln(44,450,424,I,4);t('184 500 Ft',468,520,46,600,I,'right');bar(44,600,260);bar(44,632,180)});
  cell(1,'#ffffff',()=>{x.fillStyle='#e9efe4';x.fillRect(0,0,512,62);for(let i=0;i<12;i++)ln(0,62+i*58,512,'#cfd3cb',2);[96,236,376].forEach(a=>{x.fillStyle='#cfd3cb';x.fillRect(a,0,2,704)});['Név','Tel.','Ár'].forEach((s,i)=>t(s,110+i*140,42,26,600));for(let r=0;r<10;r++){t(String(r+1),48,104+r*58,24,400,S,'center');t(['Kovács','Nagy','Szabó','Tóth','Kiss','Varga','Balla','Papp','Rácz','Fehér'][r],110,104+r*58,25,400);if(r%3)bar(250,90+r*58,100,12);t(['12','8','?','31','19','5','44','?','27','16'][r]+' e',392,104+r*58,25,400,r===2||r===7?'#c2401a':I)}});
  cell(2,'#ffe3a6',()=>{x.save();x.rotate(-.05);x.fillStyle=I;x.font='italic 400 84px "Instrument Serif",serif';['Visszahívni!','Szabóné,','csütörtök','10 előtt'].forEach((s,i)=>x.fillText(L10(s),40,170+i*112));ln(40,190,400,'#c2401a',6);x.restore()});
  cell(3,'#fffdf8',()=>{t('Ajánlat',44,100,56,600);bar(44,140,210);for(let i=0;i<11;i++)bar(44,214+i*34,[420,400,424,310,0,424,380,412,250,0,330][i]||1,13);t('3. verzió, javított',44,640,26,500,'#c2401a')});
  cell(4,'#f6f3ec',()=>{t('Re: Re: Fwd:',44,86,34,600);t('árajánlat kérdés',44,130,34,600);ln(44,162,424);[0,1,2].forEach(i=>{const y=214+i*152;x.fillStyle=['#e7d9c6','#dfe3da','#ffd2c2'][i];x.beginPath();x.roundRect(44+i*26,y-22,424-i*26,118,18);x.fill();bar(70+i*26,y+6,300,12,'#fffdf8');bar(70+i*26,y+34,220,12,'#fffdf8');bar(70+i*26,y+62,260,12,'#fffdf8')})});
  cell(5,'#ffd9ca',()=>{t('Határidők',44,100,50,600);for(let r=0;r<5;r++)for(let k=0;k<5;k++){x.fillStyle=(r*5+k)%7===3?'#ff6a3d':'#fff6f0';x.beginPath();x.roundRect(44+k*86,160+r*96,76,84,10);x.fill();t(String(r*5+k+1),58+k*86,194+r*96,22,500,'#6b4a3c')}});
  cell(6,'#ffffff',()=>{t('Munkalap',44,92,48,600);for(let i=0;i<7;i++){const y=158+i*72;x.strokeStyle=I;x.lineWidth=4;x.strokeRect(46,y,32,32);if(i<4&&i!==2){x.beginPath();x.moveTo(52,y+16);x.lineTo(61,y+26);x.lineTo(82,y-4);x.stroke()}bar(104,y+10,[260,310,190,280,330,220,290][i])}});
  [['Minta Kft.','Weboldal és hirdetés','elfogadva','március 12.','Anna','kiállítva','Folyamatban'],['Példa Stúdió','Online foglalás','elküldve','április 2.','Bence','később','Ajánlat kint'],['Teszt Szerviz','Ügyfélportál','elfogadva','február 20.','Anna','fizetve','Kész'],['Minta Bisztró','Asztalfoglalás','elfogadva','március 28.','Dóra','kiállítva','Folyamatban'],['Példa Kert','Webshop','készül','április 15.','Bence','később','Új érdeklődő']].forEach((r,n)=>cell(7+n,'#fffdf8',()=>{t(r[0],40,104,58,600);t(r[1],40,150,30,400,S);ln(40,196,432,I,4);['Ajánlat','Határidő','Felelős','Számla'].forEach((a,i)=>{t(a,40,264+i*84,32,400,S);t(r[i+2],472,264+i*84,32,600,I,'right');ln(40,292+i*84,432)});t(r[6],40,650,40,600)}));
  return c};
/* geometry */
const K=8,vs=[];for(let y=0;y<K;y++)for(let x=0;x<K;x++){const a=x/K,b=y/K,c=(x+1)/K,d=(y+1)/K;vs.push(a,b,c,b,c,d,a,b,c,d,a,d)}
const va=gl.createVertexArray();gl.bindVertexArray(va);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vs),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const MAX=150,D=new Float32Array(MAX*12),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,D.byteLength,gl.DYNAMIC_DRAW);
[1,2,3].forEach((l,i)=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(l,1)});
const U=(p,...n)=>Object.fromEntries(n.map(k=>[k,gl.getUniformLocation(p,k)])),u=U(P,'vp','sz','t','fr','bg','od'),g=U(G,'vp','ga','gb','gy','od');
const SW=1,SH=1.375;
/* small maths */
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const eul=(x,y,z)=>{const a=Math.cos(x/2),b=Math.sin(x/2),c=Math.cos(y/2),d=Math.sin(y/2),e=Math.cos(z/2),f=Math.sin(z/2);return[b*c*e+a*d*f,a*d*e-b*c*f,a*c*f+b*d*e,a*c*e-b*d*f]};
const slerp=(a,b,t)=>{let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],s=d<0?-1:1;const r=[0,1,2,3].map(i=>a[i]*(1-t)+b[i]*s*t),l=Math.hypot(...r)||1;return r.map(v=>v/l)};
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(x*(6*x-15)+10)};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
let W=0,H=0,cap=2,vp,N=0,S=[],dx,dz,ry,yy,sc,port,focus=.5,want=null,raf=0,seen=true,play=!calm,last=0,T=0,slow=0,fr=0,pr=[];
const setup=()=>{const r=sec.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,soft?1:cap);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;gl.viewport(0,0,cv.width,cv.height);
  port=W/H<.9;const as=W/H,fov=port?.6:.5,f=1/Math.tan(fov/2),n=.5,z=60;
  /* lens shift moves the row down, below the text */
  const shy=port?-.66:-.52,shx=0,pm=new Float32Array([f/as,0,0,0,0,f,0,0,-shx,-shy,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0]);
  const cy=port?2.1:2.3,cz=port?11.5:10.5,tx=Math.atan2(cy-.35,cz),c=Math.cos(tx),s=Math.sin(tx);
  const vm=new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,-(c*cy-s*cz),-(s*cy+c*cz),1]);vp=mul(pm,vm);
  N=port?84:140;dx=port?.165:.175;dz=port?.14:.11;ry=port?.92:1.0;sc=port?1.42:1.5;yy=SH*sc/2;
  seed=7;S=Array.from({length:N},()=>({a:rnd()*6.283,r:.8+Math.pow(rnd(),.7)*(port?3.2:6.6),y:rnd(),z:-5+rnd()*9.5,w:.35+rnd()*.5,rx:rnd()*6.283,ry:rnd()*6.283,rz:rnd()*6.283,vx:.4+rnd()*1.1,vy:.3+rnd()*.9,id:Math.floor(rnd()*7),b:.35+rnd()*.5,p:rnd(),d:rnd()}));
  /* where each filed sheet stands on the screen, for the pointer */
  pr=S.map((_,i)=>{const[x,y,z]=slot(i),w=vp[3]*x+vp[7]*y+vp[11]*z+vp[15];return((vp[0]*x+vp[4]*y+vp[8]*z+vp[12])/w*.5+.5)})};
const slot=i=>{const s=i-(N-1)*(port?.42:.46);return[s*dx,yy,-s*dz]};
const LOOP=15000;
function draw(now){raf=0;const gap=last?now-last:0;last=now;if(play)T+=Math.min(50,gap);
  if(gap&&!calm&&play&&T>3000){slow+=gap;if(++fr===50){if(slow/50>36){if(cap>1.5){cap=1.5;setup()}else if(T%LOOP>6000&&T%LOOP<12000)pb.click()}slow=fr=0}}
  const t=T/1000,l=calm?7000:T%LOOP,od=calm?1:sm((l-1500)/2600)*(1-sm((l-12900)/1500));
  const auto=.5+.33*Math.sin(t*.55);focus+=((want??auto)-focus)*(want==null?.03:.14);
  let fi=0,bd=9;for(let i=0;i<N;i++){const e=Math.abs(pr[i]-focus);if(e<bd){bd=e;fi=i+(0)}}
  const mid=S.map((_,i)=>i);let o=0;
  for(const i of mid){const s=S[i],st=Math.abs(pr[i]-.1)*.0+i/N;
    const q=calm?1:sm((l-900-st*1700-s.d*500)/1700)*(1-sm((l-12300-s.d*900)/1500));
    const A=s.a+t*s.w,sx=Math.cos(A)*s.r,z0=s.z*.6+Math.sin(A)*s.r*.55,lim=port?2.3:1.95,sp=[sx,-.9+s.y*(lim+.9-Math.max(0,z0)*.16)+Math.sin(t*.7+s.a)*.25,z0];
    const sl=slot(i),df=(i-fi),lift=Math.exp(-df*df/(port?4:7))*.5*od,hot=Math.exp(-df*df/.35)*sm((od-.7)*4)*q*q;sl[1]+=lift*(port?.55:.35)+hot*(port?.3:.12);sl[2]+=hot*.55;sl[0]+=hot*.25+(df>0?1:df<0?-1:0)*lift*.5;
    const arc=Math.sin(q*Math.PI)*.25;
    const R=slerp(eul(s.rx+t*s.vx,s.ry+t*s.vy,s.rz+t*.3),eul(-.05,ry*(1-hot*.72),0),q);
    D[o++]=sp[0]*(1-q)+sl[0]*q;D[o++]=sp[1]*(1-q)+sl[1]*q+arc;D[o++]=sp[2]*(1-q)+sl[2]*q;D[o++]=(.72+s.p*.3)*(1-q)+sc*q;
    D[o++]=R[0];D[o++]=R[1];D[o++]=R[2];D[o++]=R[3];
    D[o++]=s.id+16*(i*3%5)+Math.min(.99,q*.99);D[o++]=hot;D[o++]=s.b*(1-q);D[o++]=s.p}
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.bindVertexArray(va);
  gl.disable(gl.DEPTH_TEST);gl.useProgram(G);gl.uniformMatrix4fv(g.vp,false,vp);const a=slot(0),b=slot(N-1);gl.uniform3f(g.ga,a[0],0,a[2]);gl.uniform3f(g.gb,b[0],0,b[2]);gl.uniform1f(g.gy,-.02);gl.uniform1f(g.od,od);gl.drawArrays(gl.TRIANGLES,0,vs.length/2);
  gl.enable(gl.DEPTH_TEST);gl.useProgram(P);gl.uniformMatrix4fv(u.vp,false,vp);gl.uniform2f(u.sz,SW,SH);gl.uniform2f(u.fr,port?13:12.5,port?21:22);gl.uniform3f(u.bg,.914,.882,.827);gl.uniform1f(u.od,od);gl.uniform1i(u.t,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,D,0,o);gl.drawArraysInstanced(gl.TRIANGLES,0,vs.length/2,N);
  if(seen&&(play||want!=null))kick()}
const kick=()=>{if(!raf&&seen)raf=requestAnimationFrame(draw)};
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
const fonts=document.fonts?Promise.race([Promise.all([document.fonts.load('600 40px "Host Grotesk"','áő'),document.fonts.load('italic 400 84px "Instrument Serif"','áő')]),new Promise(r=>setTimeout(r,1500))]):Promise.resolve();
fonts.catch(()=>{}).then(()=>{gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet());gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an&&!soft)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);
  setup();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;setup();kick()}});
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;last=0;kick()}).observe(sec);
  /* run a finger or the mouse along the row */
  const at=e=>{const r=sec.getBoundingClientRect();want=(e.clientX-r.left)/r.width;kick()},off=()=>{want=null};
  cv.addEventListener('pointermove',at);cv.addEventListener('pointerdown',at);['pointerleave','pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,e=>{if(n!=='pointerup'||e.pointerType!=='mouse')off()}));
  sec.classList.add('js')});
pb.addEventListener('click',()=>{play=!play;pb.setAttribute('aria-pressed',!play);pb.setAttribute('aria-label',L10(play?'Mozgás megállítása':'Mozgás indítása'));last=0;kick()});
if(calm)pb.remove();
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);flat()});
})();
