// Arquivo: src/routes/categorias.routes.js
import { Router } from 'express';
import * as categoriasController from '../controllers/categorias.controller.js';
import { autenticar } from '../middlewares/auth.js';

const router = Router();

router.get('/', autenticar, categoriasController.listar);

export default router;
