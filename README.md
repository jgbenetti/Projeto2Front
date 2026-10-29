# Clube do Livro: Front-end (Projeto2Front)

Interface web do Clube do Livro: um fórum onde as pessoas criam ou entram em grupos de leitura, agendam livros e discutem cada um em tópicos.

Feito com **HTML, CSS e JavaScript puro** (sem frameworks e sem etapa de build). Os dados vêm da API do repositório **Projeto2**.

## Como rodar

1. **Rode a API primeiro.** Siga o README do repositório Projeto2. Ela precisa estar em `http://localhost:5249`.
2. Abra esta pasta no **VS Code** e instale a extensão **Live Server**.
3. Clique com o botão direito em `index.html` → **Open with Live Server**.

O site abre em `http://127.0.0.1:5500`.

> **Importante:** use o Live Server. Abrir o arquivo com dois cliques (`file://...`) não funciona: o navegador bloqueia as chamadas para a API (CORS). A API só aceita as portas **5500** e **5501**.

Se a API estiver em outro endereço, mude a primeira linha de [`api.js`](api.js):

```js
const API_BASE_URL = "http://localhost:5249";
```

## Páginas

| Página | O que tem |
|---|---|
| `index.html` | Cadastro |
| `login.html` | Login |
| `dashboard.html` | Início: lendo agora, próximas leituras, atividade recente e meus grupos |
| `explorar.html` | Buscar grupos, entrar (público) ou pedir para entrar (privado) |
| `grupo.html?id=` | Página do grupo: leituras, membros, pedidos de entrada e ferramentas do admin |
| `leitura.html?id=` | Um livro agendado e os tópicos da discussão |
| `topico.html?id=` | Uma conversa: responder, editar, apagar e marcar spoiler |
| `perfil.html?id=` | Perfil de alguém; no seu: editar perfil, trocar senha e excluir conta |

## Arquivos JavaScript

Cada página tem o próprio script no fim do HTML. O código que se repete fica nestes arquivos:

| Arquivo | Para que serve |
|---|---|
| `api.js` | Endereço da API, `apiFetch()` (envia o token) e `lerErro()` (mensagem de erro legível) |
| `auth.js` | `checkAuth()`, `logout()` e `redirecionarSeLogado()` |
| `grupos.js` | Card de grupo, selos e entrar/sair/pedir para entrar |
| `leituras.js` | Card de leitura: capa, datas e barra de progresso |
| `discussao.js` | "há 5 min", spoilers e itens da atividade recente |
| `usuarios.js` | Avatares (foto ou iniciais) e links para perfis |

## Como funciona o login

- O login devolve um **token JWT**, que fica no `localStorage` do navegador. Por isso a pessoa continua logada mesmo fechando o navegador.
- `apiFetch()` envia o token em todas as chamadas (`Authorization: Bearer ...`).
- **Sair** apaga o token. Ele também expira sozinho depois de 7 dias.

## Decisões que valem saber

- **Todo texto vindo da API é exibido com `textContent`, nunca com `innerHTML`.** Assim, se alguém escrever `<script>` numa mensagem, aparece como texto e não é executado (proteção contra XSS).
- **As datas das leituras são formatadas à mão** (`formatarData()` em `leituras.js`). `new Date("2026-11-30")` lê a data como meia-noite UTC e no Brasil ela vira 29/11.
- **Capas:** se a leitura tem ISBN, a capa vem do Open Library. Quando não existe capa, aparece uma capa simples com o título.

## Problemas comuns

| Problema | Solução |
|---|---|
| "Não foi possível conectar à API. Ela está rodando?" | Rode a API (`dotnet run` na pasta Projeto2) |
| Erro de CORS no console do navegador | Abra pelo Live Server (porta 5500 ou 5501) |
| Volta sempre para o login | O token expirou ou é de outro banco/segredo: faça login de novo |
