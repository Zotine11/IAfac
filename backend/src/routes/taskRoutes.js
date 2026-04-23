import { Router } from 'express';
import { body } from 'express-validator';
import { taskController } from '../controllers/taskController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';

const router = Router();
router.use(requireAuth);

router.get('/', taskController.list);

router.post(
  '/',
  [
    body('description').trim().notEmpty().withMessage('Descrição obrigatória.'),
    body('ticket_number').trim().notEmpty().withMessage('Chamado obrigatório.'),
    body('time_type').isIn(['duration', 'period']).withMessage('Tipo inválido.'),
    body('duration_hours').custom((value, { req }) => {
      if (req.body.time_type !== 'duration') return true;
      const hours = Number(value || 0);
      const minutes = Number(req.body.duration_minutes || 0);
      if (hours <= 0 && minutes <= 0) throw new Error('Informe duração maior que zero.');
      return true;
    }),
    body('period_start').custom((value, { req }) => {
      if (req.body.time_type !== 'period') return true;
      if (!value || !req.body.period_end) throw new Error('Período inicial e final obrigatórios.');
      if (new Date(req.body.period_end) < new Date(value)) throw new Error('Fim não pode ser anterior ao início.');
      return true;
    }),
    validate,
  ],
  taskController.create,
);

export default router;
