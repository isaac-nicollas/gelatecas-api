// Arquivo: src/services/livros.service.js
// Regras de negócio dos livros.
import * as livroModel from '../models/livro.model.js';
import * as categoriaModel from '../models/categoria.model.js';
import { AppError } from '../utils/AppError.js';

export function listar(filtros) {
  return livroModel.listarDisponiveis(filtros); // RN04: só livros disponíveis
}

export function listarDoUsuario(usuarioId) {
  return livroModel.listarPorUsuario(usuarioId);
}

export async function buscar(id) {
  const livro = await livroModel.buscarPorId(id);
  if (!livro) throw new AppError(404, 'Livro não encontrado.');
  return livro;
}

// Busca o livro e garante que ele pertence ao usuário logado (RN03: só o dono altera).
async function buscarComoDono(id, usuarioId) {
  const livro = await buscar(id);
  if (livro.dono.id !== usuarioId) {
    throw new AppError(403, 'Você não tem permissão para alterar este livro.');
  }
  return livro;
}

async function garantirCategoria(categoriaId) {
  const categoria = await categoriaModel.buscarPorId(categoriaId);
  if (!categoria) throw new AppError(400, 'Categoria não encontrada.');
}

export async function criar(usuarioId, dados) {
  await garantirCategoria(dados.categoria_id);
  const id = await livroModel.criar(usuarioId, dados);
  return buscar(id);
}

export async function atualizar(usuarioId, id, dados) {
  await buscarComoDono(id, usuarioId);
  await garantirCategoria(dados.categoria_id);
  await livroModel.atualizar(id, dados);
  return buscar(id);
}

export async function alterarStatus(usuarioId, id, status) {
  await buscarComoDono(id, usuarioId);
  await livroModel.atualizarStatus(id, status);
  return buscar(id);
}

export async function excluir(usuarioId, id) {
  await buscarComoDono(id, usuarioId);
  await livroModel.excluir(id);
}
