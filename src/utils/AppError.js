// Arquivo: src/utils/AppError.js
// Erro "esperado" da aplicação, com um código HTTP associado (400, 401, 403, 404, 409...).
// Os services lançam AppError e o middleware de erros transforma em resposta JSON.
export class AppError extends Error {
  constructor(status, mensagem) {
    super(mensagem);
    this.status = status;
  }
}
