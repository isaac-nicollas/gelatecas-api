// Arquivo: src/routes/auth.routes.js
// Rotas públicas de autenticação: /api/auth/...
import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { validar } from '../middlewares/validar.js';
import { cadastroSchema, loginSchema } from '../schemas/auth.schema.js';

const router = Router();

router.post('/register', validar(cadastroSchema), authController.cadastrar);
router.post('/login', validar(loginSchema), authController.entrar);

export default router;
