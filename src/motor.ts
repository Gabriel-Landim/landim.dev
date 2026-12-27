// @ts-nocheck
// Motor de animação em Canvas, isolado do React
import { pernaE, pernaD, bracoE, bracoD, capa, tronco } from './cena/personagem'

export function iniciar(c: HTMLCanvasElement) {

const x=c.getContext('2d');
let vivo=true,id=0;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,u,px=-999,py=-999,rx,ry,alvo,pulo=0,t=0,col=[],fx=[],ondas=[],cor={tile:'#1fbf5f',hi:'#2dffb0',body:'#eafff7',eye:'#052b14'},neb=document.createElement('canvas');
function pintar(){
  const w=neb.width=Math.ceil(W/8),h=neb.height=Math.ceil(H/8),q=neb.getContext('2d'),R=Math.max(w,h)*.5;
  q.fillStyle='#050718';q.fillRect(0,0,w,h);
  [['0,230,160',.2,.3],['0,150,255',.8,.25],['110,60,255',.7,.82],['180,60,255',.15,.85]].forEach(([k,a,b])=>{
    const gr=q.createRadialGradient(w*a,h*b,0,w*a,h*b,R);gr.addColorStop(0,'rgba('+k+',.38)');gr.addColorStop(1,'rgba('+k+',0)');q.fillStyle=gr;q.fillRect(0,0,w,h)});
}
function medir(){
  const d=Math.min(devicePixelRatio||1,W>0&&innerWidth<700?1.5:1);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
  u=Math.max(7,Math.min(W,H)/70);rx=W/2;ry=H*.6;alvo=null;pintar();montar();
}
let letras=[],lado=4,faixa=0;
function montar(){
  const o=document.createElement('canvas'),q=o.getContext('2d',{willReadFrequently:true}),f='800 100px "Oxanium",Arial,sans-serif';
  q.font=f;const tw=Math.ceil(q.measureText('Landim.dev').width)||500;o.width=tw;o.height=130;
  q.font=f;q.textBaseline='middle';q.fillText('Landim.dev',0,65);
  const im=q.getImageData(0,0,tw,130).data,k=Math.min(W*.92,1000)/tw,x0=(W-tw*k)/2,y0=H*.18-65*k;
  letras=[];lado=Math.max(1.6,4*k*.86);faixa=H*.18+52*k;
  for(let b=2;b<130;b+=4)for(let a=2;a<tw;a+=4)if(im[(b*tw+a)*4+3]>128)
    letras.push({hx:x0+a*k,hy:y0+b*k,x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,c:['#3dffb5','#35d9ff','#a97bff'][Math.min(2,Math.floor(a/tw*3))]});
}
function nome(){
  const raio=Math.max(55,u*8),luz=(t*260)%(W+400)-200;
  for(const p of letras){
    const dx=p.x-px,dy=p.y-py,d=Math.hypot(dx,dy)||1;
    if(d<raio){const f=(1-d/raio)*4;p.vx+=dx/d*f;p.vy+=dy/d*f}
    for(const o of ondas){const ax=p.x-o.x,ay=p.y-o.y,r=Math.hypot(ax,ay)||1;if(Math.abs(r-o.r)<12){p.vx+=ax/r*o.v*2;p.vy+=ay/r*o.v*2}}
    p.vx=(p.vx+(p.hx-p.x)*.045)*.82;p.vy=(p.vy+(p.hy-p.y)*.045)*.82;p.x+=p.vx;p.y+=p.vy;
    x.fillStyle=Math.abs(p.hx-luz)<40?'#ffffff':p.c;x.fillRect(p.x-lado/2,p.y-lado/2,lado,lado);
  }
  const larg=Math.min(W*.92,1000),bx=(W-larg)/2;
  for(let i=0;i<24;i++)quad(bx+i*larg/24,faixa,Math.max(3,larg/100),'#35d9ff',Math.floor(t*14)%24===i?1:.25);
}
// elementos de dados: bancos, fluxo, barras, linha e bits
function dados(){
  const m=Math.max(.55,Math.min(1.3,Math.min(W,H)/800)),L=Math.min(W*.28,220*m),base=H-26;
  x.font=12*m+'px monospace';x.fillStyle='#35d9ff';
  for(let i=0,n=Math.floor(W/70);i<n;i++)for(let j=0;j<5;j++){
    x.globalAlpha=.06+j*.05;x.fillText((i*7+j+Math.floor(t*2))%3?'1':'0',i*70+20,((t*(30+i%4*14)+i*97+j*16)%(H+80))-40);}
  x.globalAlpha=.85;x.lineWidth=2;
  for(let i=0;i<9;i++){const h=(30+55*Math.abs(Math.sin(t*.9+i*.8)))*m+Math.max(0,60-Math.abs(px-(18+i*L/9)))*(py>H*.7?1:0),w=L/9;
    x.fillStyle=i%3===2?'#a97bff':i%3?'#35d9ff':'#3dffb5';x.fillRect(18+i*w,base-h,w*.65,h)}
  const gx=W-L-18,pt=i=>[gx+i*L/8,base-(45+28*Math.sin(t+i*.9)+i*4)*m];
  x.strokeStyle='#3dffb5';x.beginPath();for(let i=0;i<9;i++)x[i?'lineTo':'moveTo'](...pt(i));x.stroke();
  for(let i=0;i<9;i++)quad(pt(i)[0]-3,pt(i)[1]-3,6,'#eafff7',.9);
  [W*.1,W*.9].forEach((cx,k)=>{const cy=H*.45,r=30*m,a=r*.35;
    x.strokeStyle=k?'#a97bff':'#35d9ff';x.globalAlpha=.8;
    for(let i=0;i<3;i++){x.beginPath();x.ellipse(cx,cy+i*r*.6,r,a,0,0,6.283);x.stroke()}
    x.beginPath();x.moveTo(cx-r,cy);x.lineTo(cx-r,cy+r*1.2);x.moveTo(cx+r,cy);x.lineTo(cx+r,cy+r*1.2);x.stroke();
    const ix=cx+(k?-r:r),iy=cy+r*.6;
    x.globalAlpha=.25;x.beginPath();x.moveTo(ix,iy);x.lineTo(rx,ry);x.stroke();
    for(let i=0;i<4;i++){let v=(t*.45+i/4)%1;if(k)v=1-v;quad(ix+(rx-ix)*v-3,iy+(ry-iy)*v-3,6,x.strokeStyle,.9)}
  });
  x.globalAlpha=1;
}
// raios elétricos
let raios=[];
function descarga(ax,ay,bx,by){raios.push({ax,ay,bx,by,v:1})}
function eletrico(){
  if(!calmo&&Math.random()<.03){const a=Math.random()*6.283;descarga(rx,ry-u*.5-pulo,rx+Math.cos(a)*u*14,ry+Math.sin(a)*u*14)}
  x.lineJoin='round';
  raios=raios.filter(r=>(r.v-=.08)>0);
  for(const r of raios){
    const pts=[...Array(11)].map((_,i)=>{const k=i/10,j=i%10?26:0;return[r.ax+(r.bx-r.ax)*k+(Math.random()-.5)*j,r.ay+(r.by-r.ay)*k+(Math.random()-.5)*j]});
    for(const [c2,l] of [['#35d9ff',7],['#ffffff',2]]){x.globalAlpha=r.v*(l>2?.35:1);x.strokeStyle=c2;x.lineWidth=l;x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.stroke()}
  }
  x.globalAlpha=1;
}
// fundo em shader (WebGL)
const fx2=document.createElement('canvas'),gl=fx2.getContext('webgl');
if(c.before)c.before(fx2);
let uT;
if(gl){
  const prog=gl.createProgram();
  [[gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'],
   [gl.FRAGMENT_SHADER,`precision mediump float;uniform float t;uniform vec2 r;
void main(){vec2 p=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);vec2 q=p;
for(float i=1.;i<4.;i++){q.x+=.55/i*sin(i*1.7*q.y+t*.35);q.y+=.45/i*cos(i*1.5*q.x+t*.27);}
vec3 c=vec3(.015,.02,.08);
c+=vec3(0.,.75,.5)*pow(.5+.5*sin(q.x*2.+q.y),6.)*.55;
c+=vec3(.05,.45,1.)*pow(.5+.5*sin(q.y*2.3-t*.2),5.)*.55;
c+=vec3(.5,.15,.95)*pow(.5+.5*cos(q.x*1.6-q.y*1.4+t*.15),5.)*.55;
c*=1.-.28*dot(p,p)*.35;gl_FragColor=vec4(c,1.);}`]].forEach(([tipo,fonte])=>{const sh=gl.createShader(tipo);gl.shaderSource(sh,fonte);gl.compileShader(sh);gl.attachShader(prog,sh)});
  gl.linkProgram(prog);gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  uT=gl.getUniformLocation(prog,'t');
}
function aurora(){
  if(!gl){x.drawImage(neb,0,0,W,H);return}
  const w=Math.ceil(W*.4),h=Math.ceil(H*.4),p=gl.getParameter(gl.CURRENT_PROGRAM);
  if(fx2.width!==w||fx2.height!==h){fx2.width=w;fx2.height=h;gl.viewport(0,0,w,h)}
  gl.uniform2f(gl.getUniformLocation(p,'r'),w,h);gl.uniform1f(uT,t);gl.drawArrays(gl.TRIANGLES,0,3);
}
function quad(a,b,s,f,al=1){x.globalAlpha=al;x.fillStyle=f;x.fillRect(a,b,s,s);x.globalAlpha=1}
const novo=()=>({x:W*(.1+Math.random()*.8),y:H*(.4+Math.random()*.48)});
function explode(a,b){for(let i=0;i<10;i++)fx.push({x:a,y:b,vx:(Math.random()-.5)*9,vy:(Math.random()-.7)*9,v:1})}
let vp=0;
let ult=0;
function quadro(agora){
  if(agora&&agora-ult<15){(vivo&&(id=requestAnimationFrame(quadro)));return}
  ult=agora||0;
  t+=.016;
  x.clearRect(0,0,W,H);
  // fundo: nebulosa, fluxos de luz, rede de partículas e holograma
  aurora();
  x.globalCompositeOperation='lighter';
  const tons=['#00ffa8','#00d5ff','#4d7cff','#9b5cff'];
  x.lineCap='round';
  for(let i=0;i<7;i++){
    const v=(t*(.08+i%5*.025)+i*.137)%1,a=v*(W+500)-250,b=H*((i*.618)%1),c2=tons[i%4];
    const gr=x.createLinearGradient(a-200,b+80,a,b);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,c2);
    x.strokeStyle=gr;x.lineWidth=1.5+i%3;x.beginPath();x.moveTo(a-200,b+80);x.lineTo(a,b);x.stroke()}
  const nos=[...Array(W<700?18:32)].map((_,i)=>[(i*.7548%1)*W+Math.sin(t*.5+i)*30,(i*.5698%1)*H+Math.cos(t*.4+i*1.7)*30]);
  nos.forEach(([a,b],i)=>{
    const perto=Math.hypot(a-px,b-py)<150;
    for(let j=i+1;j<nos.length;j++){const d=Math.hypot(a-nos[j][0],b-nos[j][1]);
      if(d<130){x.globalAlpha=(1-d/130)*.45;x.strokeStyle=tons[i%3];x.lineWidth=1;x.beginPath();x.moveTo(a,b);x.lineTo(...nos[j]);x.stroke()}}
    x.globalAlpha=1;
    if(perto){x.strokeStyle=tons[i%4];x.beginPath();x.moveTo(a,b);x.lineTo(px,py);x.stroke()}
    quad(a-2,b-2,perto?7:4,tons[i%4],.9,10)});
  [9,12,15].forEach((r,i)=>{x.strokeStyle=tons[i];x.lineWidth=2;x.globalAlpha=.55-i*.12;
    for(let k=0;k<3;k++){const a=t*(i%2?-.7:.5)+k*2.094;x.beginPath();x.arc(rx,ry-pulo,u*r,a,a+1.3);x.stroke()}});
  x.globalAlpha=1;
  const halo=x.createRadialGradient(rx,ry,0,rx,ry,u*14);halo.addColorStop(0,'rgba(0,210,255,.35)');halo.addColorStop(1,'rgba(0,210,255,0)');
  x.fillStyle=halo;x.fillRect(rx-u*14,ry-u*14,u*28,u*28);
  for(const o of ondas){x.globalAlpha=o.v;x.strokeStyle='#00ffd0';x.lineWidth=3;x.beginPath();x.arc(o.x,o.y,o.r,0,6.283);x.stroke()}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';
  ondas=ondas.filter(o=>(o.r+=9,o.v-=.015)>0);
  dados();
  nome();
  eletrico();
  if(!alvo)alvo=novo();
  const dx=alvo.x-rx,dy=alvo.y-ry,d=Math.hypot(dx,dy),anda=d>u*2;
  if(anda){const v=Math.min(d,u*(calmo?.12:.3));rx+=dx/d*v;ry+=dy/d*v}
  else{explode(alvo.x,alvo.y);ondas.push({x:alvo.x,y:alvo.y,r:0,v:.8});col.push(1);if(col.length>12)col=[];alvo=novo();pulo=1;vp=u*.9}
  quad(alvo.x-u*1.3,alvo.y-u*1.3,u*2.6,cor.hi,.7+.3*Math.sin(t*6),24);
  if(pulo>0||vp>0){pulo=Math.max(0,pulo+vp);vp-=u*.07}
  // personagem
  const passo=anda?Math.sin(t*12):0,y=Math.sin(t*2)*.3;
  const peca=(img,dy,giro=0,ox=0,oy=0,ex=1)=>{x.save();x.translate(rx+ox*u,ry+(oy+dy)*u-pulo);x.rotate(giro);x.scale(ex,1);x.drawImage(img,(-12-ox)*u,(-15-oy)*u,24*u,28*u);x.restore()};
  peca(capa,y,0,0,-3,1+Math.sin(t*(anda?9:2))*(anda?.09:.03));
  peca(pernaE,Math.min(0,passo));peca(pernaD,Math.min(0,-passo));
  peca(tronco,y);
  const giro=anda?passo*.09:Math.sin(t*2)*.02;
  peca(bracoE,y,pulo?.5:giro,-5,-2.5);peca(bracoD,y,pulo?-.5:giro,5,-2.5);
  const g=(t*.45%1)*9-4.5;
  if(Math.abs(g)<2.8){x.fillStyle='#fff';x.globalAlpha=.8;x.fillRect(rx+g*u,ry+(y-8.5)*u-pulo,.35*u,1.1*u);x.globalAlpha=1}
  col.forEach((_,i)=>{const a=t*1.2+i/col.length*6.283;const cc=['#27e0ff','#9b5cff',cor.hi][i%3];quad(rx+Math.cos(a)*u*11,ry+Math.sin(a)*u*4-pulo,u*1.2,cc,.9,12)});
  fx=fx.filter(p=>(p.x+=p.vx,p.y+=p.vy,p.vy+=.2,p.v-=.022)>0);
  fx.forEach(p=>quad(p.x,p.y,u*.9,cor.hi,p.v));
  (vivo&&(id=requestAnimationFrame(quadro)));
}
c.onpointermove=e=>{px=e.clientX;py=e.clientY};
c.onpointerdown=e=>{
  px=e.clientX;py=e.clientY;ondas.push({x:px,y:py,r:0,v:1});
  for(let i=0;i<3;i++)descarga(rx,ry-pulo,px,py);
  if(Math.hypot(px-rx,py-ry)<u*9){vp=u*1.4;pulo=1;explode(rx,ry-u*5)}
  else alvo={x:px,y:py};
};
c.onpointerleave=c.onpointerup=e=>{if(e.pointerType!=='mouse'||e.type==='pointerleave')px=py=-999};
addEventListener('resize',medir);medir();quadro();
document.fonts&&document.fonts.load('800 100px "Oxanium"').then(montar,()=>{});

return () => { vivo=false; cancelAnimationFrame(id); removeEventListener('resize',medir); fx2.remove(); c.onpointermove=c.onpointerdown=c.onpointerleave=c.onpointerup=null; };
}
