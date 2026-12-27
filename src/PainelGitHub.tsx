import { useEffect, useState } from 'react'
import { buscarResumo, type Resumo } from './dados/github'

export default function PainelGitHub({ usuario }: { usuario: string }) {
  const [dados, setDados] = useState<Resumo | null>(null)
  useEffect(() => {
    const controle = new AbortController()
    buscarResumo(usuario, controle.signal).then(setDados).catch(() => setDados(null))
    return () => controle.abort()
  }, [usuario])
  if (!dados) return null // sem dados, o site continua normal
  return (
    <details className="painel">
      <summary>&lt;/&gt; {dados.total} repos</summary>
      {dados.linguagens.map((l) => (
        <div key={l.nome}>
          {l.nome} <b>{l.pct}%</b>
          <i style={{ width: `${l.pct}%` }} />
        </div>
      ))}
      <a href={`https://github.com/${usuario}`} target="_blank" rel="noreferrer">GitHub ↗</a>
    </details>
  )
}
