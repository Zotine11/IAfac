import { Router } from 'express';
import { body } from 'express-validator';
import { userController } from '../controllers/userController.js';
import { requireAdmin, requireAuth } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';

const router = Router();
router.use(requireAuth);

router.get('/me', userController.me);
router.get('/', requireAdmin, userController.list);
router.post(
  '/',
  requireAdmin,
  [
    body('login').trim().notEmpty().withMessage('Login obrigatório.'),
    body('password').isLength({ min: 6 }).withMessage('Senha deve ter no mínimo 6 caracteres.'),
    body('role').isIn(['admin', 'user']).withMessage('Perfil inválido.'),
    validate,
  ],
  userController.create,
);

export default router;
