// Arquivo: src/models/usuario.model.js
// Camada "model": só conversa com o banco (consultas SQL). Nenhuma regra de negócio aqui.
import { consultar } from '../config/db.js';

// Colunas que podem ser devolvidas ao cliente (sem a senha)
const COLUNAS_PUBLICAS = 'id, nome, email, tipo_vinculo, telefone, criado_em';

export async function buscarPorEmail(email) {
  const { rows } = await consultar('SELECT * FROM usuarios WHERE email = $1', [email]);
  return rows[0];
}

export async function criar({ nome, email, senhaHash, tipoVinculo, telefone }) {
  const { rows } = await consultar(
    `INSERT INTO usuarios (nome, email, senha_hash, tipo_vinculo, telefone)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${COLUNAS_PUBLICAS}`,
    [nome, email, senhaHash, tipoVinculo, telefone || null],
  );
  return rows[0];
}
