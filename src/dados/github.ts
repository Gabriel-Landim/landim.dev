export interface Resumo { total: number; linguagens: { nome: string; pct: number }[] }

// lê o arquivo gerado pelo pipeline (pipeline/coletar.py)
export async function buscarResumo(signal: AbortSignal): Promise<Resumo> {
  const resposta = await fetch('/dados.json', { signal })
  if (!resposta.ok) throw new Error(`dados.json respondeu ${resposta.status}`)
  return resposta.json()
}
