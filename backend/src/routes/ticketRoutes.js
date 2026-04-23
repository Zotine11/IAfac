import { Router } from 'express';
import { param } from 'express-validator';
import { ticketController } from '../controllers/ticketController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';

const router = Router();
router.use(requireAuth);

router.get(
  '/:ticketNumber',
  [param('ticketNumber').isLength({ min: 1 }).isNumeric().withMessage('Número de chamado inválido.'), validate],
  ticketController.lookup,
);

export default router;
