import { quad, type Cena } from './estado'

export function rede(s: Cena) {
  const { ctx: x, W, H, u, t, px, py, rx, ry, pulo, ondas } = s
  x.globalCompositeOperation='lighter';
  const tons=['#00ffa8','#00d5ff','#4d7cff','#9b5cff'];
  x.lineCap='round';
  for(let i=0;i<7;i++){
    const v=(t*(.08+i%5*.025)+i*.137)%1,a=v*(W+500)-250,b=H*((i*.618)%1),c2=tons[i%4];
    const gr=x.createLinearGradient(a-200,b+80,a,b);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,c2);
    x.strokeStyle=gr;x.lineWidth=1.5+i%3;x.beginPath();x.moveTo(a-200,b+80);x.lineTo(a,b);x.stroke()}
  const nos=Array.from({length:W<700?18:32},(_,i): [number, number]=>[(i*.7548%1)*W+Math.sin(t*.5+i)*30,(i*.5698%1)*H+Math.cos(t*.4+i*1.7)*30]);
  nos.forEach(([a,b],i)=>{
    const perto=Math.hypot(a-px,b-py)<150;
    for(let j=i+1;j<nos.length;j++){const d=Math.hypot(a-nos[j][0],b-nos[j][1]);
      if(d<130){x.globalAlpha=(1-d/130)*.45;x.strokeStyle=tons[i%3];x.lineWidth=1;x.beginPath();x.moveTo(a,b);x.lineTo(nos[j][0],nos[j][1]);x.stroke()}}
    x.globalAlpha=1;
    if(perto){x.strokeStyle=tons[i%4];x.beginPath();x.moveTo(a,b);x.lineTo(px,py);x.stroke()}
    quad(s,a-2,b-2,perto?7:4,tons[i%4],.9)});
  [9,12,15].forEach((r,i)=>{x.strokeStyle=tons[i];x.lineWidth=2;x.globalAlpha=.55-i*.12;
    for(let k=0;k<3;k++){const a=t*(i%2?-.7:.5)+k*2.094;x.beginPath();x.arc(rx,ry-pulo,u*r,a,a+1.3);x.stroke()}});
  x.globalAlpha=1;
  const halo=x.createRadialGradient(rx,ry,0,rx,ry,u*14);halo.addColorStop(0,'rgba(0,210,255,.35)');halo.addColorStop(1,'rgba(0,210,255,0)');
  x.fillStyle=halo;x.fillRect(rx-u*14,ry-u*14,u*28,u*28);
  for(const o of ondas){x.globalAlpha=o.v;x.strokeStyle='#00ffd0';x.lineWidth=3;x.beginPath();x.arc(o.x,o.y,o.r,0,6.283);x.stroke()}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';
}
