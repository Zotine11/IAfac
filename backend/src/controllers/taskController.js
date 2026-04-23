import { taskService } from '../services/taskService.js';

export const taskController = {
  async list(req, res, next) {
    try {
      const result = await taskService.listTasks(req.user, req.query.date);
      res.json(result);
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const task = await taskService.createTask(req.body, req.user);
      res.status(201).json(task);
    } catch (error) {
      next(error);
    }
  },
};
