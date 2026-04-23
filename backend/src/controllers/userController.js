import { userService } from '../services/userService.js';

export const userController = {
  async me(req, res, next) {
    try {
      const user = await userService.me(req.user.id);
      res.json(user);
    } catch (error) {
      next(error);
    }
  },

  async list(req, res, next) {
    try {
      const users = await userService.list();
      res.json(users);
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const user = await userService.create(req.body);
      res.status(201).json({ id: user.id, login: user.login, role: user.role });
    } catch (error) {
      next(error);
    }
  },
};
