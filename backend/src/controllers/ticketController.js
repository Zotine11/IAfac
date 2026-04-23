import { ticketService } from '../services/ticketService.js';

export const ticketController = {
  async lookup(req, res, next) {
    try {
      const ticket = await ticketService.lookup(req.params.ticketNumber);
      res.json(ticket);
    } catch (error) {
      next(error);
    }
  },
};
