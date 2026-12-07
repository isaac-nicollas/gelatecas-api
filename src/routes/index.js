import { Router } from 'express';
import authRoutes from './auth.routes.js';
import categoriasRoutes from './categorias.routes.js';
import livrosRoutes from './livros.routes.js';
import * as livrosController from '../controllers/livros.controller.js';
import { autenticar } from '../middlewares/auth.js';

const router = Router();

router.get('/saude', (_req, res) => res.json({ status: 'ok' }));

router.use('/auth', authRoutes);
router.use('/categorias', categoriasRoutes);
router.use('/livros', livrosRoutes);
router.get('/meus-livros', autenticar, livrosController.listarMeus);

export default router;
