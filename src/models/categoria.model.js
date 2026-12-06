// Arquivo: src/models/categoria.model.js
import { consultar } from '../config/db.js';

export async function listar() {
  const { rows } = await consultar('SELECT id, nome FROM categorias ORDER BY nome');
  return rows;
}

export async function buscarPorId(id) {
  const { rows } = await consultar('SELECT id, nome FROM categorias WHERE id = $1', [id]);
  return rows[0];
}
