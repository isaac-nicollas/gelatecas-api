// Arquivo: src/middlewares/validar.js
// Fábrica de middleware: valida uma parte da requisição (body, query ou params) com um schema zod.
// Se estiver válida, guarda o resultado já limpo em req.dados[origem]; se não, responde 400.
import { AppError } from '../utils/AppError.js';

export function validar(schema, origem = 'body') {
  return (req, _res, next) => {
    const resultado = schema.safeParse(req[origem]);

    if (!resultado.success) {
      // devolve a primeira mensagem de erro, que é a mais clara para o usuário
      throw new AppError(400, resultado.error.issues[0].message);
    }

    req.dados = { ...req.dados, [origem]: resultado.data };
    next();
  };
}
