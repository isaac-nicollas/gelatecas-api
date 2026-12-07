import { AppError } from '../utils/AppError.js';

export function rotaNaoEncontrada(_req, _res, next) {
  next(new AppError(404, 'Rota não encontrada.'));
}

export function tratarErros(erro, _req, res, _next) {
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'Corpo da requisição inválido (JSON esperado).' });
  }

  if (erro instanceof AppError) {
    return res.status(erro.status).json({ erro: erro.message });
  }

  console.error('Erro inesperado:', erro);
  return res.status(500).json({ erro: 'Erro interno do servidor.' });
}
