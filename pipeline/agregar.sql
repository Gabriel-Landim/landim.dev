-- Participação de cada linguagem principal nos repositórios próprios (sem forks)
SELECT
    linguagem,
    CAST(round(100.0 * count(*) / sum(count(*)) OVER ()) AS INTEGER) AS pct
FROM repos
WHERE NOT fork AND linguagem IS NOT NULL
GROUP BY linguagem
ORDER BY count(*) DESC, linguagem
LIMIT 4;
