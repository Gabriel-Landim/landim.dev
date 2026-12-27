# Landim.dev

Portfólio interativo com um pipeline de dados próprio, publicado em [landim.dev](https://landim.dev).

## Pipeline

```mermaid
flowchart LR
  A[API do GitHub] --> B[Python: coleta] --> C[SQL no DuckDB] --> D[dados.json] --> E[Painel React]
```

Roda no GitHub Actions a cada envio para `main`, uma vez por dia e sob demanda.

- **Coleta:** repositórios públicos, com paginação
- **Transformação:** remove forks e calcula a participação das 4 principais linguagens
- **Entrega:** arquivo estático, sem consultas à API pelo visitante

## Tecnologias

Python, SQL (DuckDB), TypeScript, React, Canvas, WebGL, Vite e GitHub Actions.

## Como rodar

```bash
pip install -r pipeline/requirements.txt
python pipeline/coletar.py
npm install
npm run dev
```
