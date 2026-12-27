import type { Cena } from './estado'

// arte vetorial do personagem
const arte=(corpo: string): HTMLImageElement=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -15 24 28" width="480" height="560"><defs>'+
'<linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#33406b"/><stop offset=".5" stop-color="#151c38"/><stop offset="1" stop-color="#070a18"/></linearGradient>'+
'<linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7d8fc4"/><stop offset="1" stop-color="#222b4d"/></linearGradient>'+
'<linearGradient id="n" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#3dffb5"/><stop offset=".5" stop-color="#35d9ff"/><stop offset="1" stop-color="#a97bff"/></linearGradient>'+
'<linearGradient id="p" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#f6cdae"/><stop offset="1" stop-color="#cf9270"/></linearGradient>'+
'<linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#9a5f36"/><stop offset="1" stop-color="#32190c"/></linearGradient></defs>'+corpo+'</svg>');return i};
const perna=(l: number)=>arte('<g transform="scale('+l+',1)"><path d="M.2 2.6Q2 2.2 3 3L2.700 6.200L2.500 8.400H.9L.5 5.800Z" fill="url(#c)"/><path d="M.8 5.200L2.800 5L2.500 6.800L1.600 7.400L.9 6.700Z" fill="url(#a)"/><path d="M.7 7.700Q1.700 7.300 2.800 7.700L3 9.800Q4 10.200 3.900 11.100H.5Z" fill="url(#a)"/><path d="M.5 10.800H3.900V11.400H.5Z" fill="url(#n)"/><path d="M1.700 8V10.200" stroke="#35d9ff" stroke-width=".18"/></g>');
export const pernaE=perna(-1),pernaD=perna(1);
const braco=(l: number)=>arte('<g transform="scale('+l+',1)"><path d="M4-2.800Q6.200-2.800 6.400-.8L6.500 1.300L5 1.600L4.200-.6Z" fill="url(#c)"/><path d="M5 1.200L6.600 1L6.800 4.200Q6.100 5 5.300 4.500Z" fill="url(#a)"/><path d="M5.500 1.800L5.900 3.900" stroke="#35d9ff" stroke-width=".2"/><path d="M5.400 4.500Q6.200 4.200 6.800 4.600L6.700 5.900Q6 6.500 5.500 5.900Z" fill="#10162c"/><path d="M3.300-3.800Q5.800-5.300 7.300-3Q7.900-1.900 7.500-.9Q6.200-2 4.300-1.600Z" fill="url(#a)"/><path d="M3.500-3.800Q5.800-5 7.200-2.900" fill="none" stroke="url(#n)" stroke-width=".3"/></g>');
export const bracoE=braco(-1),bracoD=braco(1);
export const capa=arte('<path d="M-4.500-3H4.500Q5.500 3 8.200 9.500L5 8.200L3.500 10L0 8.500L-3.500 10L-5 8.200L-8.200 9.500Q-5.500 3-4.500-3Z" fill="url(#c)" opacity=".95"/><path d="M-8.200 9.500L-5 8.200L-3.500 10L0 8.500L3.500 10L5 8.200L8.200 9.500" fill="none" stroke="url(#n)" stroke-width=".22"/>');
const peito='<path d="M.2-3L4.300-3.500Q4.300-.6 2.800.6L.2 1.200Z" fill="url(#a)"/><path d="M.8-2.500L3.600-2.900" stroke="#c4d2ff" stroke-width=".15" opacity=".7"/><path d="M.4 1.700L2.600 1.200L2.300 2.200L.4 2.600Z" fill="#2b3660"/>';
export const tronco=arte('<path d="M-4.800-3.600Q0-4.800 4.800-3.600L3.200 1.500L2.800 3.800H-2.800L-3.200 1.500Z" fill="url(#c)"/><g>'+peito+'</g><g transform="scale(-1,1)">'+peito+'</g>'+
'<circle cy="-1" r="1.500" fill="#35d9ff" opacity=".3"/><path d="M0-2.100L.95-1.550V-.45L0 .1L-.95-.45V-1.550Z" fill="#dffcff" stroke="#35d9ff" stroke-width=".25"/>'+
'<path d="M-3 2.800H3L2.800 4H-2.800Z" fill="#05070f"/><path d="M-.8 3H.8V3.800H-.8Z" fill="url(#n)"/>'+
'<path d="M-1.300-5.800H1.300L1.500-3.400H-1.500Z" fill="#c48765"/>'+
'<path d="M-1.100-3.300L-2.800-6.200L-4-3.700L-2-2.700ZM1.100-3.300L2.800-6.200L4-3.700L2-2.700Z" fill="url(#c)" stroke="url(#n)" stroke-width=".18"/>'+
'<ellipse cx="-2.900" cy="-8" rx=".55" ry=".9" fill="#dca07e"/><ellipse cx="2.900" cy="-8" rx=".55" ry=".9" fill="#c98e6b"/>'+
'<path d="M-2.900-10Q-2.800-11.800 0-11.800Q2.800-11.800 2.900-10L2.800-7.500Q2.600-6.200 1.400-5.100Q0-4.300-1.400-5.100Q-2.600-6.200-2.800-7.500Z" fill="url(#p)"/>'+
'<path d="M-2.600-6.900Q-1.800-4.900 0-4.850Q1.800-4.900 2.600-6.900Q1.600-5.900 0-6Q-1.600-5.900-2.600-6.900Z" fill="#7a4a30" opacity=".35"/>'+
'<path d="M-3-8Q-3.900-10.600-3-11.900Q-2.600-13 -1-13Q.4-14.300 2.600-13.600Q4.600-13.500 4.100-12.400Q3.500-12.500 3.100-12.300Q3.700-11 3.100-8.200L2.700-9.900Q2.300-10.700 1.500-10.900Q0-9.900-2.400-9.800Z" fill="url(#h)"/>'+
'<path d="M-2.400-11.400Q-.5-13.300 2.900-13.100M-2-10.700Q.3-11.200 2-12.400M-2.700-10.200Q-2.900-11.200-2.200-12" fill="none" stroke="#c78a5c" stroke-width=".17" stroke-linecap="round"/>'+
'<path d="M-2.400-9.200L-.5-8.900M2.400-9.200L.5-8.900" stroke="#3a1d0e" stroke-width=".32" stroke-linecap="round"/>'+
'<path d="M-3.100-8.500Q0-9 3.100-8.500L2.900-7.500Q2.200-6.900 1-7.100L0-7.700L-1-7.100Q-2.200-6.900-2.900-7.500Z" fill="url(#n)" stroke="#eaffff" stroke-width=".14"/>'+
'<path d="M-2.600-8.400Q-1.500-8.650-.6-8.500" stroke="#fff" stroke-width=".18" fill="none" opacity=".8"/>'+
'<path d="M-.1-7.200L-.4-6.350Q0-6.100.4-6.350" fill="none" stroke="#a96e50" stroke-width=".18"/><path d="M-.9-5.550Q0-5.700 1-5.650" fill="none" stroke="#8a4b39" stroke-width=".26" stroke-linecap="round"/>');

export function personagem(s: Cena, anda: boolean) {
  const { ctx: x, u, t, rx, ry, pulo } = s
  const passo=anda?Math.sin(t*12):0,y=Math.sin(t*2)*.3;
  const peca=(img: HTMLImageElement,dy: number,giro=0,ox=0,oy=0,ex=1)=>{x.save();x.translate(rx+ox*u,ry+(oy+dy)*u-pulo);x.rotate(giro);x.scale(ex,1);x.drawImage(img,(-12-ox)*u,(-15-oy)*u,24*u,28*u);x.restore()};
  peca(capa,y,0,0,-3,1+Math.sin(t*(anda?9:2))*(anda?.09:.03));
  peca(pernaE,Math.min(0,passo));peca(pernaD,Math.min(0,-passo));
  peca(tronco,y);
  const giro=anda?passo*.09:Math.sin(t*2)*.02;
  peca(bracoE,y,pulo?.5:giro,-5,-2.5);peca(bracoD,y,pulo?-.5:giro,5,-2.5);
  const g=(t*.45%1)*9-4.5;
  if(Math.abs(g)<2.8){x.fillStyle='#fff';x.globalAlpha=.8;x.fillRect(rx+g*u,ry+(y-8.5)*u-pulo,.35*u,1.1*u);x.globalAlpha=1}
}
