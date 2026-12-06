// Arquivo: src/controllers/livros.controller.js
import * as livrosService from '../services/livros.service.js';

// GET /api/livros
export async function listar(req, res) {
  res.json(await livrosService.listar(req.dados.query));
}

// GET /api/meus-livros
export async function listarMeus(req, res) {
  res.json(await livrosService.listarDoUsuario(req.usuario.id));
}

// GET /api/livros/:id
export async function buscar(req, res) {
  res.json(await livrosService.buscar(req.dados.params.id));
}

// POST /api/livros
export async function criar(req, res) {
  const livro = await livrosService.criar(req.usuario.id, req.dados.body);
  res.status(201).json(livro);
}

// PUT /api/livros/:id
export async function atualizar(req, res) {
  const livro = await livrosService.atualizar(req.usuario.id, req.dados.params.id, req.dados.body);
  res.json(livro);
}

// PATCH /api/livros/:id/status
export async function alterarStatus(req, res) {
  const livro = await livrosService.alterarStatus(req.usuario.id, req.dados.params.id, req.dados.body.status);
  res.json(livro);
}

// DELETE /api/livros/:id
export async function excluir(req, res) {
  await livrosService.excluir(req.usuario.id, req.dados.params.id);
  res.json({ mensagem: 'Livro excluído com sucesso.' });
}
