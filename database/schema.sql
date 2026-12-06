-- ============================================================
-- Gelatecas - Script de criação do banco de dados (PostgreSQL)
-- Arquivo: gelatecas-api/database/schema.sql
-- Executar com: npm run db:setup
-- ============================================================

-- Usuários do app (alunos e servidores do campus)
CREATE TABLE IF NOT EXISTS usuarios (
  id            INTEGER GENERATED ALWAYS AS IDENTITY,
  nome          VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL,
  senha_hash    VARCHAR(255) NOT NULL,           -- nunca guardamos a senha pura
  tipo_vinculo  VARCHAR(10)  NOT NULL,
  telefone      VARCHAR(20),                     -- contato para combinar a troca
  criado_em     TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  CONSTRAINT pk_usuarios PRIMARY KEY (id),
  CONSTRAINT uq_usuarios_email UNIQUE (email),
  CONSTRAINT ck_usuarios_vinculo CHECK (tipo_vinculo IN ('aluno', 'servidor'))
);

-- Categorias dos livros
CREATE TABLE IF NOT EXISTS categorias (
  id    INTEGER GENERATED ALWAYS AS IDENTITY,
  nome  VARCHAR(50) NOT NULL,
  CONSTRAINT pk_categorias PRIMARY KEY (id),
  CONSTRAINT uq_categorias_nome UNIQUE (nome)
);

-- Livros disponibilizados para doação ou troca
CREATE TABLE IF NOT EXISTS livros (
  id              INTEGER GENERATED ALWAYS AS IDENTITY,
  titulo          VARCHAR(150) NOT NULL,
  autor           VARCHAR(100) NOT NULL,
  descricao       TEXT,
  condicao        VARCHAR(15)  NOT NULL,
  tipo            VARCHAR(10)  NOT NULL,
  status          VARCHAR(15)  NOT NULL DEFAULT 'disponivel',
  local_retirada  VARCHAR(100) NOT NULL,
  usuario_id      INTEGER      NOT NULL,          -- FK: dono do livro
  categoria_id    INTEGER      NOT NULL,          -- FK: categoria do livro
  criado_em       TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  atualizado_em   TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  CONSTRAINT pk_livros PRIMARY KEY (id),
  CONSTRAINT fk_livros_usuario FOREIGN KEY (usuario_id)
    REFERENCES usuarios (id) ON DELETE CASCADE,
  CONSTRAINT fk_livros_categoria FOREIGN KEY (categoria_id)
    REFERENCES categorias (id) ON DELETE RESTRICT,
  CONSTRAINT ck_livros_condicao CHECK (condicao IN ('novo', 'bom', 'regular', 'desgastado')),
  CONSTRAINT ck_livros_tipo CHECK (tipo IN ('doacao', 'troca')),
  CONSTRAINT ck_livros_status CHECK (status IN ('disponivel', 'indisponivel'))
);

-- Índices para acelerar as consultas mais comuns
CREATE INDEX IF NOT EXISTS idx_livros_usuario   ON livros (usuario_id);
CREATE INDEX IF NOT EXISTS idx_livros_categoria ON livros (categoria_id);
CREATE INDEX IF NOT EXISTS idx_livros_status    ON livros (status);

-- Dados iniciais
INSERT INTO categorias (nome)
VALUES ('Didático'), ('Técnico'), ('Literário'), ('Outros')
ON CONFLICT (nome) DO NOTHING;
