// Arquivo: src/middlewares/erros.js
// Tratamento central de erros: toda falha cai aqui e vira uma resposta JSON { erro: "mensagem" }.
import { AppError } from '../utils/AppError.js';

export function rotaNaoEncontrada(_req, _res, next) {
  next(new AppError(404, 'Rota não encontrada.'));
}

// O Express reconhece um middleware de erro pelos 4 parâmetros.
// eslint-disable-next-line no-unused-vars
export function tratarErros(erro, _req, res, _next) {
  // JSON malformado no corpo da requisição
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'Corpo da requisição inválido (JSON esperado).' });
  }

  // Erros esperados (validação, permissão, não encontrado...)
  if (erro instanceof AppError) {
    return res.status(erro.status).json({ erro: erro.message });
  }

  // Erro inesperado: registra no terminal e devolve uma mensagem genérica
  console.error('Erro inesperado:', erro);
  return res.status(500).json({ erro: 'Erro interno do servidor.' });
}
