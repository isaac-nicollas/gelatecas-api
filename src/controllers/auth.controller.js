// Arquivo: src/controllers/auth.controller.js
// Camada "controller": recebe a requisição, chama o service e devolve a resposta HTTP.
import * as authService from '../services/auth.service.js';

export async function cadastrar(req, res) {
  const usuario = await authService.cadastrar(req.dados.body);
  res.status(201).json({ usuario });
}

export async function entrar(req, res) {
  const resultado = await authService.entrar(req.dados.body);
  res.json(resultado); // { token, usuario }
}
