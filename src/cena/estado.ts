export interface Onda { x: number; y: number; r: number; v: number }
export interface Cena {
  ctx: CanvasRenderingContext2D
  W: number; H: number; u: number; t: number
  px: number; py: number; rx: number; ry: number
  pulo: number; calmo: boolean; ondas: Onda[]
}
export function quad(s: Cena, a: number, b: number, lado: number, cor: string, alfa = 1) {
  s.ctx.globalAlpha = alfa; s.ctx.fillStyle = cor; s.ctx.fillRect(a, b, lado, lado); s.ctx.globalAlpha = 1
}
