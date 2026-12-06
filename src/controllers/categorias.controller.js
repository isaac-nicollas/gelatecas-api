// Arquivo: src/controllers/categorias.controller.js
import * as categoriaModel from '../models/categoria.model.js';

export async function listar(_req, res) {
  res.json(await categoriaModel.listar());
}
