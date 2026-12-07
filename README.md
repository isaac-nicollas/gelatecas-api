# Gelatecas — API

API REST do **Gelatecas**, aplicativo mobile de **troca e doação de livros** entre alunos e servidores do
IFMA Campus Timon. Incentiva a leitura e facilita a circulação de livros didáticos, técnicos e literários no campus.

- **Aplicativo mobile:** [gelatecas-app](https://github.com/isaac-nicollas/gelatecas-app) (React Native + Expo)
- **Integrantes:** Isaac Nicollas Sousa Silva e Ismael Lucas Sousa Silva
- **Disciplina:** Desenvolvimento Full Stack Mobile — IFMA Campus Timon

## Funcionalidades

- Cadastro e login de usuários (aluno ou servidor) com senha protegida por hash e token JWT.
- CRUD de livros (cadastrar, listar, detalhar, editar e excluir).
- Busca por título ou autor e filtros por categoria e tipo (doação ou troca).
- Marcar um livro como doado/trocado (indisponível) e reativá-lo.
- Regras de permissão: somente o dono do livro pode editá-lo, excluí-lo ou alterar seu status.
- Validação de todos os dados recebidos e respostas de erro padronizadas.

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Servidor | Node.js 20+ com Express 5 |
| Banco de dados | PostgreSQL (acesso com `pg` e SQL parametrizado) |
| Validação | zod |
| Autenticação | bcryptjs (hash de senha) e jsonwebtoken (JWT, validade de 7 dias) |
| Outros | cors, dotenv |

## Pré-requisitos

- Node.js 20 ou superior (`node -v`)
- PostgreSQL 14+ (ou Docker)

## Como executar

**1. Banco de dados** — com Docker:

```bash
docker run --name gelatecas-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=gelatecas -p 5432:5432 -d postgres:16
```

Se o container já existir: `docker start gelatecas-db`. Sem Docker, instale o PostgreSQL e crie o banco:
`CREATE DATABASE gelatecas;`

**2. Dependências e variáveis de ambiente**

```bash
npm install
cp .env.example .env        # Windows: copy .env.example .env
```

**3. Criar as tabelas e os dados de exemplo**

```bash
npm run db:setup            # cria tabelas, chaves e categorias
npm run db:seed             # usuário de exemplo e 3 livros (opcional)
```

Usuário de exemplo: `aluno@ifma.edu.br` / senha `123456`.

**4. Iniciar a API**

```bash
npm run dev                 # http://localhost:3000/api (reinicia ao salvar arquivos)
```

Teste rápido: abra `http://localhost:3000/api/saude` no navegador — deve responder `{"status":"ok"}`.

> Para o app no celular acessar a API, use o IP do computador na rede Wi-Fi (por exemplo, `http://192.168.0.10:3000/api`).
> A API escuta em todas as interfaces (`0.0.0.0`).

## Variáveis de ambiente (`.env`)

| Variável | Descrição | Exemplo |
|---|---|---|
| `PORT` | Porta da API | `3000` |
| `DATABASE_URL` | Conexão com o PostgreSQL | `postgresql://postgres:postgres@localhost:5432/gelatecas` |
| `JWT_SECRET` | Chave que assina os tokens (use um texto longo e aleatório) | `troque-por-um-texto-longo` |

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia a API em modo de desenvolvimento |
| `npm start` | Inicia a API |
| `npm run db:setup` | Executa `database/schema.sql` (cria tabelas) |
| `npm run db:seed` | Insere usuário e livros de exemplo |

## Modelo do banco de dados

```
usuarios (1) ----< (N) livros (N) >---- (1) categorias
```

| Tabela | Colunas principais | Chaves |
|---|---|---|
| `usuarios` | id, nome, email, senha_hash, tipo_vinculo, telefone | PK `id`; `email` único |
| `categorias` | id, nome | PK `id`; `nome` único |
| `livros` | id, titulo, autor, descricao, condicao, tipo, status, local_retirada | PK `id`; FK `usuario_id` → usuarios (CASCADE); FK `categoria_id` → categorias (RESTRICT) |

O script completo, com as restrições `CHECK` e os índices, está em [`database/schema.sql`](database/schema.sql).

## Endpoints

Base: `http://localhost:3000/api`. Rotas protegidas exigem o cabeçalho `Authorization: Bearer <token>`.

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/saude` | Público | Verifica se a API está no ar |
| POST | `/auth/register` | Público | Cadastra usuário |
| POST | `/auth/login` | Público | Login (retorna `{ token, usuario }`) |
| GET | `/categorias` | Autenticado | Lista categorias |
| GET | `/livros` | Autenticado | Lista livros disponíveis (`?busca=`, `?categoria_id=`, `?tipo=`) |
| GET | `/livros/:id` | Autenticado | Detalhes do livro (com contato do dono) |
| GET | `/meus-livros` | Autenticado | Livros do usuário (todos os status) |
| POST | `/livros` | Autenticado | Cadastra livro |
| PUT | `/livros/:id` | Dono | Edita livro |
| PATCH | `/livros/:id/status` | Dono | Altera status (`disponivel` ou `indisponivel`) |
| DELETE | `/livros/:id` | Dono | Exclui livro |

Os erros seguem o formato `{ "erro": "mensagem" }` com os códigos 400 (dados inválidos), 401 (sem login ou token
inválido), 403 (sem permissão), 404 (não encontrado), 409 (conflito, como e-mail já cadastrado) e 500.
O arquivo [`api.http`](api.http) traz exemplos de todas as requisições (extensão **REST Client** do VS Code).

## Estrutura do projeto

```
database/schema.sql       script do banco (tabelas, PKs, FKs)
scripts/                  setup-db.js e seed.js
src/
├── config/db.js          conexão com o PostgreSQL (pool)
├── routes/               define as URLs e a ordem dos middlewares
├── controllers/          recebem a requisição e devolvem a resposta
├── services/             regras de negócio (dono do livro, e-mail único, hash)
├── models/               consultas SQL
├── middlewares/          auth.js (JWT), validar.js (zod) e erros.js
├── schemas/              regras de validação (auth e livro)
├── utils/AppError.js     erro com código HTTP
├── app.js                configuração do Express
└── server.js             testa o banco e sobe o servidor
```

Fluxo de uma requisição: **rota → autenticação → validação → controller → service → model (SQL) → resposta**.

## Segurança

- Senhas guardadas apenas como hash (bcrypt); o hash nunca é devolvido pela API.
- Todas as consultas SQL usam parâmetros (`$1`, `$2`), o que evita SQL Injection.
- A permissão de dono é verificada na API, e não apenas na interface do app.
- O arquivo `.env` não é versionado.
