import type { Cena } from './estado'

interface Nave { x: number; y: number; vx: number; fase: number; vida: number; cor: string }

const CORES = ['#3dffb5', '#35d9ff', '#c58bff']
let naves: Nave[] = []
let espera = 1
let pontos = 0

const tamanho = (s: Cena) => Math.max(14, s.u * 2.2)

export function desenharNaves(s: Cena) {
  const { ctx, W, H, t } = s
  const limite = W < 700 ? 3 : 6
  espera -= 0.016
  if (espera <= 0 && naves.length < limite) {
    espera = 0.6 + Math.random()
    naves.push({
      x: W * (0.1 + Math.random() * 0.8), y: H * (0.3 + Math.random() * 0.5),
      vx: (Math.random() - 0.5) * 1.6, fase: Math.random() * 6, vida: 1,
      cor: CORES[Math.floor(Math.random() * CORES.length)],
    })
  }
  naves = naves.filter((n) => (n.vida -= 0.0028) > 0)
  const r = tamanho(s)
  for (const n of naves) {
    n.x += n.vx
    n.y += Math.sin(t * 3 + n.fase) * 0.7
    // surge e some suavemente
    ctx.globalAlpha = Math.min(1, n.vida * 5, (1 - n.vida) * 8)
    ctx.strokeStyle = n.cor
    ctx.fillStyle = '#0b1233'
    ctx.lineWidth = 2
    ctx.beginPath(); ctx.ellipse(n.x, n.y - r * 0.2, r * 0.45, r * 0.45, 0, Math.PI, 0); ctx.fill(); ctx.stroke()
    ctx.beginPath(); ctx.ellipse(n.x, n.y, r, r * 0.35, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke()
    ctx.fillStyle = n.cor
    for (let i = -1; i <= 1; i++) ctx.fillRect(n.x + i * r * 0.5 - 2, n.y - 2, 4, 4)
  }
  // placar discreto, só aparece depois do primeiro abate
  if (pontos) {
    ctx.globalAlpha = 0.55
    ctx.font = '14px monospace'
    ctx.textAlign = 'right'
    ctx.textBaseline = 'top'
    ctx.fillStyle = '#eafff7'
    ctx.fillText(`◆ ${pontos}`, W - 18, 18)
    ctx.textAlign = 'left'
    ctx.textBaseline = 'alphabetic'
  }
  ctx.globalAlpha = 1
}

/** Remove e devolve a nave tocada, se houver. */
export function abater(s: Cena, x: number, y: number): Nave | undefined {
  const alcance = Math.max(30, tamanho(s) * 1.5)
  const i = naves.findIndex((n) => Math.hypot(n.x - x, n.y - y) < alcance)
  if (i < 0) return undefined
  pontos++
  return naves.splice(i, 1)[0]
}
