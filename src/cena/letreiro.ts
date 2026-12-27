import { quad, type Cena } from './estado'

interface Ponto { hx: number; hy: number; x: number; y: number; vx: number; vy: number; c: string }
let letras: Ponto[] = [], lado = 4, faixa = 0
export function montar(s: Cena) {
  const { W, H, u } = s
  const o=document.createElement('canvas'),q=o.getContext('2d',{willReadFrequently:true})!,f='800 100px "Oxanium",Arial,sans-serif';
  q.font=f;const tw=Math.ceil(q.measureText('Landim.dev').width)||500;o.width=tw;o.height=130;
  q.font=f;q.textBaseline='middle';q.fillText('Landim.dev',0,65);
  const im=q.getImageData(0,0,tw,130).data,k=Math.min(W*.92,1000)/tw,x0=(W-tw*k)/2,y0=H*.18-65*k;
  letras=[];lado=Math.max(1.6,4*k*.86);faixa=H*.18+52*k;
  for(let b=2;b<130;b+=4)for(let a=2;a<tw;a+=4)if(im[(b*tw+a)*4+3]>128)
    letras.push({hx:x0+a*k,hy:y0+b*k,x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,c:['#3dffb5','#35d9ff','#a97bff'][Math.min(2,Math.floor(a/tw*3))]});
}
export function nome(s: Cena) {
  const { ctx: x, W, H, u, t, px, py, ondas } = s
  const raio=Math.max(55,u*8),luz=(t*260)%(W+400)-200;
  for(const p of letras){
    const dx=p.x-px,dy=p.y-py,d=Math.hypot(dx,dy)||1;
    if(d<raio){const f=(1-d/raio)*4;p.vx+=dx/d*f;p.vy+=dy/d*f}
    for(const o of ondas){const ax=p.x-o.x,ay=p.y-o.y,r=Math.hypot(ax,ay)||1;if(Math.abs(r-o.r)<12){p.vx+=ax/r*o.v*2;p.vy+=ay/r*o.v*2}}
    p.vx=(p.vx+(p.hx-p.x)*.045)*.82;p.vy=(p.vy+(p.hy-p.y)*.045)*.82;p.x+=p.vx;p.y+=p.vy;
    x.fillStyle=Math.abs(p.hx-luz)<40?'#ffffff':p.c;x.fillRect(p.x-lado/2,p.y-lado/2,lado,lado);
  }
  const larg=Math.min(W*.92,1000),bx=(W-larg)/2;
  for(let i=0;i<24;i++)quad(s,bx+i*larg/24,faixa,Math.max(3,larg/100),'#35d9ff',Math.floor(t*14)%24===i?1:.25);
}
