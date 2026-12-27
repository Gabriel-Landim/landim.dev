# Landim.dev

Portfólio interativo que coleta, transforma e visualiza dados do GitHub em uma interface animada.

**Acesse:** [landim.dev](https://landim.dev)

## Fluxo de dados

```mermaid
flowchart LR
  A[API do GitHub] --> B[Filtro: remove forks]
  B --> C[Agregação por linguagem]
  C --> D[Painel no site]
```

| Etapa | Regra |
|---|---|
| Coleta | Repositórios públicos, até 100 por consulta |
| Limpeza | Forks são descartados |
| Agregação | Conta a linguagem principal de cada repositório |
| Visualização | Total de repositórios e as 4 linguagens mais frequentes |
| Falhas | Se a API não responder, o painel fica oculto e o site segue funcionando |

## Tecnologias

- **React e TypeScript** em modo estrito
- **Canvas e WebGL** para animação e efeitos
- **SVG** para o personagem
- **Vite** para compilação
- **GitHub Actions e Pages** para publicação automática

## Estrutura

```text
src/
├── dados/github.ts     # coleta e agregação
├── PainelGitHub.tsx    # visualização
├── motor.ts            # ciclo de animação e interação
└── cena/               # fundo, letreiro, gráficos e personagem
```

## Como rodar

Requer Node.js 22.

```bash
npm install
npm run dev      # ambiente local
npm run build    # checagem de tipos e compilação
```

## Publicação

Cada envio para a branch `main` executa a checagem de tipos, compila e publica o site.
