import type { Cena } from './estado'

// raios elétricos
interface Raio { ax: number; ay: number; bx: number; by: number; v: number }
let raios: Raio[] = []
export function descarga(ax: number, ay: number, bx: number, by: number) {raios.push({ax,ay,bx,by,v:1})}
export function eletrico(s: Cena) {
  const { ctx: x, u, rx, ry, pulo, calmo } = s
  if(!calmo&&Math.random()<.03){const a=Math.random()*6.283;descarga(rx,ry-u*.5-pulo,rx+Math.cos(a)*u*14,ry+Math.sin(a)*u*14)}
  x.lineJoin='round';
  raios=raios.filter(r=>(r.v-=.08)>0);
  for(const r of raios){
    const pts=Array.from({length:11},(_,i): [number, number]=>{const k=i/10,j=i%10?26:0;return[r.ax+(r.bx-r.ax)*k+(Math.random()-.5)*j,r.ay+(r.by-r.ay)*k+(Math.random()-.5)*j]});
    for(const [c2,l] of ([['#35d9ff',7],['#ffffff',2]] as const)){x.globalAlpha=r.v*(l>2?.35:1);x.strokeStyle=c2;x.lineWidth=l;x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.stroke()}
  }
  x.globalAlpha=1;
}
