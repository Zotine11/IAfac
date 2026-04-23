import { Router } from 'express';
import { body } from 'express-validator';
import { authController } from '../controllers/authController.js';
import { validate } from '../middlewares/validate.js';

const router = Router();

router.post(
  '/login',
  [body('login').trim().notEmpty().withMessage('Login é obrigatório.'), body('password').notEmpty().withMessage('Senha é obrigatória.'), validate],
  authController.login,
);

export default router;
