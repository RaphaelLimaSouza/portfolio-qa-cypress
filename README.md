<h1 align="center">🧪 Portfólio QA · Cypress + TypeScript</h1>

<p align="center">
  Automação de testes <b>E2E</b> e de <b>API</b> com Cypress e TypeScript, collection <b>Postman/Newman</b><br/>
  e pipeline de CI no <b>Azure DevOps</b>, contra a aplicação pública <a href="https://serverest.dev">ServeRest</a>.
</p>

<p align="center">
  <a href="https://www.cypress.io"><img src="https://img.shields.io/badge/Cypress-171717?style=for-the-badge&logo=cypress&logoColor=FE6A00" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-171717?style=for-the-badge&logo=typescript&logoColor=FE6A00" /></a>
  <a href="https://www.postman.com"><img src="https://img.shields.io/badge/Postman-171717?style=for-the-badge&logo=postman&logoColor=FE6A00" /></a>
  <a href="https://azure.microsoft.com/products/devops/pipelines"><img src="https://img.shields.io/badge/Azure_Pipelines-171717?style=for-the-badge&logo=azurepipelines&logoColor=FE6A00" /></a>
  <a href="https://github.com/features/actions"><img src="https://img.shields.io/badge/GitHub_Actions-171717?style=for-the-badge&logo=githubactions&logoColor=FE6A00" /></a>
</p>

<p align="center">
  <a href="../../actions/workflows/testes.yml"><img src="../../actions/workflows/testes.yml/badge.svg" alt="Status dos testes" /></a>
</p>

---

## 🎯 O que este projeto mostra

| Competência | Onde ver |
|---|---|
| **Testes E2E** com Page Objects | `cypress/e2e/front` + `cypress/support/pages` |
| **Testes de API** (status, mensagens, contrato, tempo de resposta) | `cypress/e2e/api` |
| **Camada de serviço** para chamadas HTTP | `cypress/support/api/serverest.api.ts` |
| **Massa de dados dinâmica** com Faker (testes independentes e repetíveis) | `cypress/support/factories` |
| **Comandos customizados tipados** (setup via API, login sem passar pela tela) | `cypress/support/commands.ts` |
| **Postman/Newman** com fluxo encadeado e validação de JSON Schema | `postman/` |
| **CI/CD no Azure DevOps** com jobs paralelos, cache, aba *Tests* e artefatos | `azure-pipelines.yml` + `pipelines/templates/` |
| **CI no GitHub Actions** com regressão diária | `.github/workflows/testes.yml` |
| **Relatórios** HTML (Mochawesome / htmlextra) e JUnit | `reports/` (gerado na execução) |

## 🗺️ Cenários cobertos

<details open>
<summary><b>API · Cypress</b> (15 cenários)</summary>

- **/usuarios**: cadastro (201), e-mail duplicado (400), e-mail inválido (400), listagem com contrato, busca por id, id inexistente, alteração (PUT) e exclusão (DELETE)
- **/login**: login válido com token Bearer, senha incorreta (401), campos obrigatórios (400)
- **/produtos**: cadastro e exclusão por admin, sem token (401), usuário comum (403), nome duplicado (400)
</details>

<details open>
<summary><b>Front · E2E Cypress</b> (8 cenários)</summary>

- Login de admin e de cliente, senha incorreta, logout
- Cadastro de admin e de cliente, e-mail já utilizado
- Produto criado pela API e encontrado pela busca da loja (*arrange* pela API, *assert* pela interface)
</details>

<details open>
<summary><b>API · Postman/Newman</b> (11 requisições encadeadas)</summary>

Cria usuário → valida duplicidade → consulta → valida contrato (JSON Schema) → login inválido/válido → produtos com e sem permissão → limpeza dos dados.
</details>

## 🏗️ Arquitetura

```
├── cypress/
│   ├── e2e/
│   │   ├── api/            # usuarios, login, produtos
│   │   └── front/          # login, cadastro, loja
│   └── support/
│       ├── api/            # camada de serviço HTTP
│       ├── factories/      # massa de dados com Faker
│       ├── pages/          # Page Objects
│       └── commands.ts     # comandos customizados tipados
├── postman/                # collection + environment
├── pipelines/templates/    # templates reutilizáveis do pipeline
├── azure-pipelines.yml     # pipeline do Azure DevOps
└── .github/workflows/      # pipeline do GitHub Actions
```

### Decisões de projeto
- **Cada teste cria sua própria massa** via API, então nenhum teste depende de outro e a ordem não importa.
- **Setup pela API, validação pela interface**: o E2E testa só o que precisa de tela, deixando a suíte rápida e estável.
- **Seletores `data-testid`**: resistentes a mudanças de layout.
- **Retry só no modo CI** (`runMode: 1`) para absorver instabilidade de rede sem esconder bug local.

## ▶️ Como executar

```bash
npm ci

npm run cy:open        # modo interativo
npm test               # tudo (API + E2E)
npm run test:api       # só API (Cypress)
npm run test:front     # só E2E
npm run test:postman   # collection Postman via Newman
npm run typecheck      # checagem de tipos TypeScript
```

Os relatórios ficam em `reports/html` (Cypress) e `reports/postman` (Newman).

## ⚙️ Pipeline no Azure DevOps

1. Em **Pipelines → New pipeline**, escolha **GitHub** e selecione este repositório.
2. Escolha **Existing Azure Pipelines YAML file** → `/azure-pipelines.yml`.
3. Rode. Os três jobs executam em paralelo, os resultados aparecem na aba **Tests** e os relatórios HTML ficam em **Artifacts**.

---

<p align="center">
  Feito por <b>Raphael Lima de Souza</b> · QA Sênior & Tech Lead · <a href="https://github.com/RaphaelLimaSouza">GitHub</a>
</p>
