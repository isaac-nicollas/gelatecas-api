# Gelatecas — API

API REST do **Gelatecas**, aplicativo de troca e doação de livros no IFMA Campus Timon.
Node.js + Express + PostgreSQL. Aplicativo mobile: repositório `gelatecas-app`.

> README completo (descrição, variáveis de ambiente e demonstração) será finalizado na entrega final.

## Como executar

Pré-requisitos: Node.js 20+ e PostgreSQL 14+ (ou Docker).

```bash
# 1. Banco de dados com Docker (ou use um PostgreSQL já instalado)
docker run --name gelatecas-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=gelatecas -p 5432:5432 -d postgres:16

# 2. Dependências e variáveis de ambiente
npm install
cp .env.example .env            # Windows: copy .env.example .env

# 3. Criar as tabelas e (opcional) dados de exemplo
npm run db:setup
npm run db:seed                 # usuário: aluno@ifma.edu.br / senha: 123456

# 4. Iniciar a API (http://localhost:3000/api)
npm run dev
```

Teste rápido: abra `http://localhost:3000/api/saude` no navegador. O arquivo `api.http` traz exemplos de todas as requisições.

## Estrutura

```
database/schema.sql     script do banco
scripts/                setup-db.js e seed.js
src/config/             conexão com o PostgreSQL
src/routes/             URLs da API
src/controllers/        recebem a requisição e devolvem a resposta
src/services/           regras de negócio
src/models/             consultas SQL
src/middlewares/        autenticação (JWT), validação e erros
src/schemas/            regras de validação (zod)
```
