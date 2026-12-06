// Arquivo: src/middlewares/auth.js
// Protege as rotas: exige o cabeçalho "Authorization: Bearer <token>" com um JWT válido.
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';

export function autenticar(req, _res, next) {
  const cabecalho = req.headers.authorization;

  if (!cabecalho || !cabecalho.startsWith('Bearer ')) {
    throw new AppError(401, 'Não autorizado. Faça login.');
  }

  try {
    const token = cabecalho.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // disponibiliza o id do usuário logado para os controllers
    req.usuario = { id: payload.id };
    next();
  } catch {
    // token adulterado ou expirado
    throw new AppError(401, 'Token inválido ou expirado. Faça login novamente.');
  }
}
