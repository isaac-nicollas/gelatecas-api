// Arquivo: scripts/seed.js
// Cria um usuário e alguns livros de exemplo para testar/demonstrar. Uso: npm run db:seed
import bcrypt from 'bcryptjs';
import { pool } from '../src/config/db.js';

try {
  const senhaHash = await bcrypt.hash('123456', 10);

  // Usuário de exemplo (login: aluno@ifma.edu.br / senha: 123456)
  const { rows } = await pool.query(
    `INSERT INTO usuarios (nome, email, senha_hash, tipo_vinculo, telefone)
     VALUES ('Aluno Exemplo', 'aluno@ifma.edu.br', $1, 'aluno', '(99) 99999-0000')
     ON CONFLICT (email) DO UPDATE SET nome = EXCLUDED.nome
     RETURNING id`,
    [senhaHash],
  );
  const usuarioId = rows[0].id;

  const { rows: contagem } = await pool.query(
    'SELECT COUNT(*)::int AS total FROM livros WHERE usuario_id = $1',
    [usuarioId],
  );

  if (contagem[0].total === 0) {
    await pool.query(
      `INSERT INTO livros (titulo, autor, descricao, condicao, tipo, local_retirada, usuario_id, categoria_id)
       VALUES
        ('Introdução à Programação', 'Fulano de Tal', 'Livro em ótimo estado.', 'bom', 'doacao', 'Gelateca Azul', $1,
          (SELECT id FROM categorias WHERE nome = 'Técnico')),
        ('Dom Casmurro', 'Machado de Assis', 'Edição de bolso.', 'regular', 'troca', 'Gelateca Vermelha', $1,
          (SELECT id FROM categorias WHERE nome = 'Literário')),
        ('Matemática Básica', 'Beltrano Silva', NULL, 'novo', 'doacao', 'Gelateca Branca', $1,
          (SELECT id FROM categorias WHERE nome = 'Didático'))`,
      [usuarioId],
    );
  }

  console.log('Dados de exemplo prontos. Login: aluno@ifma.edu.br / senha: 123456');
} catch (erro) {
  console.error('Erro ao popular o banco:', erro.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
