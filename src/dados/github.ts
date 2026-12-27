export interface Repo { language: string | null; fork: boolean }
export interface Resumo { total: number; linguagens: { nome: string; pct: number }[] }

export function resumir(repos: Repo[]): Resumo {
  const proprios = repos.filter((r) => !r.fork)
  const contagem = new Map<string, number>()
  for (const { language } of proprios) {
    if (language) contagem.set(language, (contagem.get(language) ?? 0) + 1)
  }
  const soma = [...contagem.values()].reduce((a, b) => a + b, 0)
  const linguagens = [...contagem]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([nome, n]) => ({ nome, pct: Math.round((n / soma) * 100) }))
  return { total: proprios.length, linguagens }
}

export async function buscarResumo(usuario: string, signal: AbortSignal): Promise<Resumo> {
  const resposta = await fetch(`https://api.github.com/users/${usuario}/repos?per_page=100`, { signal })
  if (!resposta.ok) throw new Error(`GitHub respondeu ${resposta.status}`)
  return resumir(await resposta.json())
}
