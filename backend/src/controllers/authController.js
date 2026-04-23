import { authService } from '../services/authService.js';

export const authController = {
  async login(req, res, next) {
    try {
      const result = await authService.login(req.body.login, req.body.password);
      res.json(result);
    } catch (error) {
      next(error);
    }
  },
};
