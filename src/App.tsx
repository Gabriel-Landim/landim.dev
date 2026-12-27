import { useEffect, useRef } from 'react'
import { iniciar } from './motor'
import PainelGitHub from './PainelGitHub'

export default function App() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => iniciar(ref.current!), [])
  return (
    <>
      <canvas ref={ref} role="img" aria-label="Landim.dev, animação interativa sobre dados" />
      <PainelGitHub usuario="Gabriel-Landim" />
    </>
  )
}
