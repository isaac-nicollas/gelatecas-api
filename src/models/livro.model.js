
import { consultar } from '../config/db.js';

const SELECT_RESUMO = `
  SELECT l.id, l.titulo, l.autor, l.condicao, l.tipo, l.status, l.local_retirada, l.criado_em,
         c.id AS categoria_id, c.nome AS categoria_nome,
         u.id AS dono_id, u.nome AS dono_nome
  FROM livros l
  JOIN categorias c ON c.id = l.categoria_id
  JOIN usuarios u ON u.id = l.usuario_id`;

function formatarResumo(linha) {
  return {
    id: linha.id,
    titulo: linha.titulo,
    autor: linha.autor,
    condicao: linha.condicao,
    tipo: linha.tipo,
    status: linha.status,
    local_retirada: linha.local_retirada,
    criado_em: linha.criado_em,
    categoria: { id: linha.categoria_id, nome: linha.categoria_nome },
    dono: { id: linha.dono_id, nome: linha.dono_nome },
  };
}

function escaparLike(texto) {
  return texto.replace(/[\\%_]/g, '\\$&');
}


export async function listarDisponiveis({ busca, categoria_id, tipo }) {
  const { rows } = await consultar(
    `${SELECT_RESUMO}
     WHERE l.status = 'disponivel'
       AND ($1::text IS NULL OR l.titulo ILIKE $1 OR l.autor ILIKE $1)
       AND ($2::int  IS NULL OR l.categoria_id = $2)
       AND ($3::text IS NULL OR l.tipo = $3)
     ORDER BY l.criado_em DESC`,
    [busca ? `%${escaparLike(busca)}%` : null, categoria_id ?? null, tipo ?? null],
  );
  return rows.map(formatarResumo);
}

export async function listarPorUsuario(usuarioId) {
  const { rows } = await consultar(
    `${SELECT_RESUMO} WHERE l.usuario_id = $1 ORDER BY l.criado_em DESC`,
    [usuarioId],
  );
  return rows.map(formatarResumo);
}

export async function buscarPorId(id) {
  const { rows } = await consultar(
    `SELECT l.id, l.titulo, l.autor, l.descricao, l.condicao, l.tipo, l.status,
            l.local_retirada, l.criado_em, l.atualizado_em,
            c.id AS categoria_id, c.nome AS categoria_nome,
            u.id AS dono_id, u.nome AS dono_nome, u.tipo_vinculo AS dono_vinculo, u.telefone AS dono_telefone
     FROM livros l
     JOIN categorias c ON c.id = l.categoria_id
     JOIN usuarios u ON u.id = l.usuario_id
     WHERE l.id = $1`,
    [id],
  );
  const linha = rows[0];
  if (!linha) return undefined;

  return {
    ...formatarResumo(linha),
    descricao: linha.descricao,
    atualizado_em: linha.atualizado_em,
    dono: {
      id: linha.dono_id,
      nome: linha.dono_nome,
      tipo_vinculo: linha.dono_vinculo,
      telefone: linha.dono_telefone,
    },
  };
}

export async function criar(usuarioId, dados) {
  const { rows } = await consultar(
    `INSERT INTO livros (titulo, autor, descricao, condicao, tipo, local_retirada, usuario_id, categoria_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id`,
    [
      dados.titulo,
      dados.autor,
      dados.descricao || null,
      dados.condicao,
      dados.tipo,
      dados.local_retirada,
      usuarioId,
      dados.categoria_id,
    ],
  );
  return rows[0].id;
}

export async function atualizar(id, dados) {
  await consultar(
    `UPDATE livros
     SET titulo = $1, autor = $2, descricao = $3, condicao = $4, tipo = $5,
         local_retirada = $6, categoria_id = $7, atualizado_em = NOW()
     WHERE id = $8`,
    [
      dados.titulo,
      dados.autor,
      dados.descricao || null,
      dados.condicao,
      dados.tipo,
      dados.local_retirada,
      dados.categoria_id,
      id,
    ],
  );
}

export async function atualizarStatus(id, status) {
  await consultar('UPDATE livros SET status = $1, atualizado_em = NOW() WHERE id = $2', [status, id]);
}

export async function excluir(id) {
  await consultar('DELETE FROM livros WHERE id = $1', [id]);
}
