# cypress-serverest

Testes automatizados end-to-end com [Cypress](https://www.cypress.io/) para a
aplicação [ServeRest](https://serverest.dev/), cobrindo tanto a **API**
(`/login`, `/usuarios`, `/produtos`, `/carrinhos`) quanto a **UI**
([front.serverest.dev](https://front.serverest.dev)): cadastro público,
área administrativa (usuários e produtos), loja do cliente e logout.

## Stack

- [Cypress](https://www.cypress.io/) `15`: runner E2E (API e UI)
- [cypress-plugin-api](https://github.com/filiphric/cypress-plugin-api) `2`: requisições e visualização de API (`cy.api`)
- [cypress-mochawesome-reporter](https://github.com/LironEr/cypress-mochawesome-reporter) `4`: relatório HTML das execuções
- [ESLint](https://eslint.org/) `10` (flat config) + [eslint-plugin-cypress](https://github.com/cypress-io/eslint-plugin-cypress) + [eslint-config-prettier](https://github.com/prettier/eslint-config-prettier)
- [Prettier](https://prettier.io/) `3`
- [husky](https://typicode.github.io/husky/) `9` + [lint-staged](https://github.com/lint-staged/lint-staged) `17`: hooks de pré-commit
- [GitHub Actions](https://docs.github.com/actions): CI (lint/format + E2E)
- [Node.js](https://nodejs.org/) `20+` e npm

## Requisitos

- Node.js 20+
- npm

## Instalação

```bash
npm ci
```

## Executando os testes

```bash
npm test          # roda toda a suíte em modo headless (cypress run)
npm run cy:run    # idem
npm run cy:open   # abre o Cypress em modo interativo
```

## Relatório HTML

Todo `cypress run` gera um relatório HTML (via `cypress-mochawesome-reporter`) em
`cypress/reports/html/index.html`, com resultado por spec, screenshots dos erros
e vídeos das execuções.

> Os vídeos ficam em `cypress/reports/html/videos/` e são referenciados por
> caminho relativo. Para compartilhar, leve a pasta `html/` inteira (ou um zip),
> não apenas o `index.html`.

## Qualidade de código

```bash
npm run lint
npm run lint:fix
npm run format
npm run format:check
```

O lint e a formatação também rodam automaticamente em cada commit via
[husky](https://typicode.github.io/husky/) + [lint-staged](https://github.com/lint-staged/lint-staged),
e no CI a cada push/PR (ver `.github/workflows/ci.yml`).

## Integração contínua (CI)

O workflow `.github/workflows/ci.yml` roda a cada push na `main` e em cada Pull
Request (aberto, atualizado ou reaberto), sempre sobre a **branch do PR** (head),
e não sobre o merge commit. São dois jobs:

- **Lint & Format**: `npm run lint` e `npm run format:check`.
- **Cypress E2E**: executa toda a suíte e publica como artefatos o relatório
  HTML, os vídeos e, em caso de falha, os screenshots.

## Configuração de ambiente

A URL da API é lida de `Cypress.env("apiUrl")` e pode ser sobrescrita sem alterar o código:

```bash
CYPRESS_apiUrl=https://sua-api.exemplo.dev npm test
```

| Chave     | Padrão                        | Descrição           |
| --------- | ----------------------------- | ------------------- |
| `apiUrl`  | `https://serverest.dev`       | Base da API testada |
| `baseUrl` | `https://front.serverest.dev` | Front-end (config)  |

## Estrutura

```
cypress/
├── e2e/
│   ├── api/                       # testes de API (cy.api_*)
│   │   ├── login/                 # login.cy.js
│   │   ├── usuarios/              # cadastrar-usuario.cy.js
│   │   ├── produtos/              # cadastrar-produto.cy.js
│   │   └── carrinhos/             # cadastrar-carrinho.cy.js
│   └── ui/                        # testes de UI (cy.ui_*)
│       ├── auth/                  # cadastro público (auto-registro) e logout
│       ├── admin/                 # cadastro admin de usuários e produtos
│       └── loja/                  # lista de compras (cliente não admin)
├── fixtures/                      # dados-base estáticos (usuario.json, produto.json)
└── support/
    ├── commands/
    │   ├── api/                   # camada de serviço HTTP (cy.api_*)
    │   ├── setup/                 # pré-condições (seed) e limpeza de massa
    │   └── ui/                    # camada de interação com a UI (cy.ui_*)
    ├── factories/                 # geração de dados (gerarUsuario, gerarProduto, gerarCarrinho)
    ├── commands.js                # agrega as camadas de commands (api/setup/ui)
    ├── config.js                  # fonte única da apiUrl
    └── e2e.js                     # setup global (limpeza de massa antes dos testes)
```

### Convenção de nomes dos custom commands

- `cy.api_*`: transporte HTTP puro (ex.: `api_Login`, `api_CriarUsuario`, `api_CriarProduto`).
- `cy.ui_*`: interação com a interface (ex.: `ui_Login`, `ui_CadastrarUsuario`, `ui_PesquisarProduto`).
- Comandos de **setup** (estado conhecido) não usam prefixo: `criarUsuario`,
  `criarProduto`, `autenticarViaApi`, `limparUsuarios`, `limparProdutos`, `limparCarrinhos`.

### Camadas

O fluxo parte de `fixtures` (dado base) para `factories` (variação e unicidade do
dado), depois para `commands/api` e `commands/ui` (transporte HTTP e interação com
a UI), em seguida para `commands/setup` (estado conhecido: `criarUsuario`,
`criarProduto`, `autenticarViaApi`) e, por fim, para os `specs` (comportamento).

Rotas protegidas (`/produtos` e `/carrinhos` em escrita) exigem token de
administrador. O comando `cy.autenticarViaApi()` cria um usuário, autentica e
devolve `{ user, token }` pronto para uso. É uma pré-condição de **API**. A
contraparte de UI é `cy.autenticarViaUi()`, que cria um usuário e autentica pela
tela de login (`cy.ui_Login()`), devolvendo o usuário criado.

## Massa de teste

Usuários e produtos criados usam o prefixo `cypress-serverest-challenge` (no email
e no nome, respectivamente) e são removidos **antes** de cada execução
(`before` em `support/e2e.js`), garantindo base limpa mesmo que um run anterior
tenha falhado no meio. O filtro é por prefixo (namespace pessoal) para não afetar
dados de terceiros na base compartilhada do ServeRest.

A limpeza roda em ordem (`limparCarrinhos`, depois `limparProdutos` e por fim
`limparUsuarios`) porque o ServeRest não permite excluir um usuário que ainda
possui carrinho. `limparCarrinhos` faz login como cada usuário do namespace que
tenha carrinho (a senha vem na própria listagem) e cancela a compra, liberando o
usuário para exclusão e devolvendo os produtos ao estoque.
