## Cypress - Testes de API (GitHub)

Projeto de testes automatizados **E2E de API** usando **Cypress** contra a API pública do **GitHub**.

Os cenários em `cypress/e2e/apiGitHub.cy.js` executam um fluxo real:
- **cria** um repositório
- **consulta** o repositório
- **cria** uma issue
- **consulta** a issue
- **deleta** o repositório
- **valida** que o repositório não existe mais

> Atenção: este teste **cria e deleta recursos reais** na sua conta do GitHub.

## Pré-requisitos

- **Node.js**
- **npm** (vem com Node)
- Conta no GitHub e um **Personal Access Token (PAT)**

## Instalação

```bash
npm install
```

## Configuração

Este projeto usa 2 variáveis de ambiente:
- **`github_token`**: token do GitHub usado no header `Authorization: Bearer ...`
- **`githubUser`**: seu username do GitHub (login)


Crie o arquivo `cypress.env.json` na raiz do projeto:

```json
{
  "github_token": "SEU_TOKEN_AQUI",
  "githubUser": "SEU_USUARIO_AQUI"
}
```

## Permissões do Token (PAT)

O teste precisa, no mínimo, permissão para **criar/ler issues** e **criar/deletar repositórios**.

Se o token estiver sem permissão, alguns passos vão retornar **401/403**.

## Como executar

### Headless (CI)

```bash
npx cypress run 
```

### Interativo (Cypress UI)

```bash
npx cypress open
```

Depois selecione **E2E Testing** e rode o spec `apiGitHub.cy.js`.

## Estrutura principal

- `cypress/e2e/apiGitHub.cy.js`: cenários de teste da API do GitHub
- `cypress/support/commands.js`: comando `githubRequest` 
- `cypress.config.js`: configuração do Cypress

