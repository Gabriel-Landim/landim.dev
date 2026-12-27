"""Coleta os repositórios do GitHub, agrega com SQL (DuckDB) e gera public/dados.json."""

import json
import os
import urllib.request
from pathlib import Path

import duckdb

USUARIO = "Gabriel-Landim"
RAIZ = Path(__file__).resolve().parent.parent
SQL = (RAIZ / "pipeline" / "agregar.sql").read_text(encoding="utf-8")


def coletar(usuario: str) -> list[dict]:
    repos: list[dict] = []
    pagina = 1
    while True:
        url = f"https://api.github.com/users/{usuario}/repos?per_page=100&page={pagina}"
        pedido = urllib.request.Request(url, headers={"Accept": "application/vnd.github+json"})
        if token := os.getenv("GITHUB_TOKEN"):
            pedido.add_header("Authorization", f"Bearer {token}")
        with urllib.request.urlopen(pedido, timeout=30) as resposta:
            lote = json.load(resposta)
        repos += [{"linguagem": r["language"], "fork": r["fork"]} for r in lote]
        if len(lote) < 100:
            return repos
        pagina += 1


def transformar(repos: list[dict]) -> dict:
    banco = duckdb.connect()
    banco.execute("CREATE TABLE repos (linguagem VARCHAR, fork BOOLEAN)")
    if repos:
        banco.executemany("INSERT INTO repos VALUES (?, ?)", [(r["linguagem"], r["fork"]) for r in repos])
    total = banco.execute("SELECT count(*) FROM repos WHERE NOT fork").fetchone()[0]
    linhas = banco.execute(SQL).fetchall()
    return {"total": total, "linguagens": [{"nome": n, "pct": p} for n, p in linhas]}


if __name__ == "__main__":
    resumo = transformar(coletar(USUARIO))
    saida = RAIZ / "public" / "dados.json"
    saida.parent.mkdir(exist_ok=True)
    saida.write_text(json.dumps(resumo, ensure_ascii=False), encoding="utf-8")
    print(resumo)
