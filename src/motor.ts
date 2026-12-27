// Orquestra o ciclo de animação e a interação
import { criarAurora } from './cena/aurora'
import { quad, type Cena } from './cena/estado'
import { dados } from './cena/graficos'
import { abater, desenharNaves } from './cena/inimigos'
import { montar, nome } from './cena/letreiro'
import { personagem } from './cena/personagem'
import { descarga, eletrico } from './cena/raios'
import { rede } from './cena/rede'

interface Alvo { x: number; y: number }
interface Faisca { x: number; y: number; vx: number; vy: number; v: number }

export function iniciar(c: HTMLCanvasElement) {
  const ctx = c.getContext('2d')!
  const s: Cena = { ctx, W: 0, H: 0, u: 7, t: 0, px: -999, py: -999, rx: 0, ry: 0, pulo: 0, ondas: [],
    calmo: matchMedia('(prefers-reduced-motion:reduce)').matches }
  const aurora = criarAurora(c)
  let alvo: Alvo | null = null, faiscas: Faisca[] = [], coletados = 0, vp = 0, ult = 0, id = 0

  const medir = () => {
    s.W = innerWidth; s.H = innerHeight
    const d = Math.min(devicePixelRatio || 1, s.W < 700 ? 1.5 : 1)
    c.width = s.W * d; c.height = s.H * d; ctx.setTransform(d, 0, 0, d, 0, 0)
    s.u = Math.max(7, Math.min(s.W, s.H) / 70); s.rx = s.W / 2; s.ry = s.H * 0.6; alvo = null
    montar(s)
  }
  const novo = (): Alvo => ({ x: s.W * (0.1 + Math.random() * 0.8), y: s.H * (0.4 + Math.random() * 0.48) })
  const explode = (x: number, y: number) => {
    for (let i = 0; i < 10; i++) faiscas.push({ x, y, vx: (Math.random() - 0.5) * 9, vy: (Math.random() - 0.7) * 9, v: 1 })
  }

  const quadro = (agora = 0) => {
    id = requestAnimationFrame(quadro)
    if (agora && agora - ult < 15) return
    ult = agora; s.t += 0.016
    const { u, t } = s
    ctx.clearRect(0, 0, s.W, s.H)
    aurora.desenhar(s.W, s.H, t)
    rede(s)
    s.ondas = s.ondas.filter((o) => (o.r += 9, o.v -= 0.015) > 0)
    dados(s); nome(s); desenharNaves(s); eletrico(s)

    alvo ??= novo()
    const dx = alvo.x - s.rx, dy = alvo.y - s.ry, d = Math.hypot(dx, dy), anda = d > u * 2
    if (anda) {
      const v = Math.min(d, u * (s.calmo ? 0.12 : 0.3)); s.rx += (dx / d) * v; s.ry += (dy / d) * v
    } else {
      explode(alvo.x, alvo.y); s.ondas.push({ ...alvo, r: 0, v: 0.8 })
      coletados = (coletados + 1) % 13; alvo = novo(); s.pulo = 1; vp = u * 0.9
    }
    quad(s, alvo.x - u * 1.3, alvo.y - u * 1.3, u * 2.6, '#2dffb0', 0.7 + 0.3 * Math.sin(t * 6))
    if (s.pulo > 0 || vp > 0) { s.pulo = Math.max(0, s.pulo + vp); vp -= u * 0.07 }
    personagem(s, anda)
    for (let i = 0; i < coletados; i++) {
      const a = t * 1.2 + (i / coletados) * Math.PI * 2
      quad(s, s.rx + Math.cos(a) * u * 11, s.ry + Math.sin(a) * u * 4 - s.pulo, u * 1.2, ['#27e0ff', '#9b5cff', '#2dffb0'][i % 3], 0.9)
    }
    faiscas = faiscas.filter((p) => (p.x += p.vx, p.y += p.vy, p.vy += 0.2, p.v -= 0.022) > 0)
    for (const p of faiscas) quad(s, p.x, p.y, u * 0.9, '#2dffb0', p.v)
  }

  c.onpointermove = (e) => { s.px = e.clientX; s.py = e.clientY }
  c.onpointerdown = (e) => {
    s.px = e.clientX; s.py = e.clientY; s.ondas.push({ x: s.px, y: s.py, r: 0, v: 1 })
    const nave = abater(s, s.px, s.py)
    if (nave) {
      // dispara da mão mais próxima e não sai do lugar
      const mao = s.rx + (nave.x < s.rx ? -6 : 6) * s.u
      for (let i = 0; i < 2; i++) descarga(mao, s.ry + s.u * 4 - s.pulo, nave.x, nave.y)
      explode(nave.x, nave.y)
      return
    }
    for (let i = 0; i < 3; i++) descarga(s.rx, s.ry - s.pulo, s.px, s.py)
    if (Math.hypot(s.px - s.rx, s.py - s.ry) < s.u * 9) { vp = s.u * 1.4; s.pulo = 1; explode(s.rx, s.ry - s.u * 5) }
    else alvo = { x: s.px, y: s.py }
  }
  const sair = () => { s.px = s.py = -999 }
  c.onpointerleave = sair
  c.onpointerup = (e) => { if (e.pointerType !== 'mouse') sair() }
  addEventListener('resize', medir); medir(); quadro()
  let vivo = true
  document.fonts.load('800 100px "Oxanium"').then(() => { if (vivo) montar(s) }, () => {})

  return () => {
    vivo = false; cancelAnimationFrame(id); removeEventListener('resize', medir); aurora.remover()
    c.onpointermove = c.onpointerdown = c.onpointerleave = c.onpointerup = null
  }
}
