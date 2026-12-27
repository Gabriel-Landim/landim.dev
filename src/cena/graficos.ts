import { quad, type Cena } from './estado'

export function dados(s: Cena) {
  const { ctx: x, W, H, t, px, py, rx, ry } = s
  const m=Math.max(.55,Math.min(1.3,Math.min(W,H)/800)),L=Math.min(W*.28,220*m),base=H-26;
  x.font=12*m+'px monospace';x.fillStyle='#35d9ff';
  for(let i=0,n=Math.floor(W/70);i<n;i++)for(let j=0;j<5;j++){
    x.globalAlpha=.06+j*.05;x.fillText((i*7+j+Math.floor(t*2))%3?'1':'0',i*70+20,((t*(30+i%4*14)+i*97+j*16)%(H+80))-40);}
  x.globalAlpha=.85;x.lineWidth=2;
  for(let i=0;i<9;i++){const h=(30+55*Math.abs(Math.sin(t*.9+i*.8)))*m+Math.max(0,60-Math.abs(px-(18+i*L/9)))*(py>H*.7?1:0),w=L/9;
    x.fillStyle=i%3===2?'#a97bff':i%3?'#35d9ff':'#3dffb5';x.fillRect(18+i*w,base-h,w*.65,h)}
  const gx=W-L-18,pt=(i: number): [number, number] => [gx+i*L/8,base-(45+28*Math.sin(t+i*.9)+i*4)*m];
  x.strokeStyle='#3dffb5';x.beginPath();for(let i=0;i<9;i++)x[i?'lineTo':'moveTo'](...pt(i));x.stroke();
  for(let i=0;i<9;i++)quad(s,pt(i)[0]-3,pt(i)[1]-3,6,'#eafff7',.9);
  [W*.1,W*.9].forEach((cx,k)=>{const cy=H*.45,r=30*m,a=r*.35;
    x.strokeStyle=k?'#a97bff':'#35d9ff';x.globalAlpha=.8;
    for(let i=0;i<3;i++){x.beginPath();x.ellipse(cx,cy+i*r*.6,r,a,0,0,6.283);x.stroke()}
    x.beginPath();x.moveTo(cx-r,cy);x.lineTo(cx-r,cy+r*1.2);x.moveTo(cx+r,cy);x.lineTo(cx+r,cy+r*1.2);x.stroke();
    const ix=cx+(k?-r:r),iy=cy+r*.6;
    x.globalAlpha=.25;x.beginPath();x.moveTo(ix,iy);x.lineTo(rx,ry);x.stroke();
    for(let i=0;i<4;i++){let v=(t*.45+i/4)%1;if(k)v=1-v;quad(s,ix+(rx-ix)*v-3,iy+(ry-iy)*v-3,6,String(x.strokeStyle),.9)}
  });
  x.globalAlpha=1;
}
