// Arquivo: src/routes/livros.routes.js
// Rotas de livros: /api/livros/... (todas exigem login)
import { Router } from 'express';
import * as livrosController from '../controllers/livros.controller.js';
import { autenticar } from '../middlewares/auth.js';
import { validar } from '../middlewares/validar.js';
import { filtrosSchema, idSchema, livroSchema, statusSchema } from '../schemas/livro.schema.js';

const router = Router();

// Todas as rotas abaixo passam primeiro pela autenticação
router.use(autenticar);

router.get('/', validar(filtrosSchema, 'query'), livrosController.listar);
router.get('/:id', validar(idSchema, 'params'), livrosController.buscar);
router.post('/', validar(livroSchema), livrosController.criar);
router.put('/:id', validar(idSchema, 'params'), validar(livroSchema), livrosController.atualizar);
router.patch('/:id/status', validar(idSchema, 'params'), validar(statusSchema), livrosController.alterarStatus);
router.delete('/:id', validar(idSchema, 'params'), livrosController.excluir);

export default router;
