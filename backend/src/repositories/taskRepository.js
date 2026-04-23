import { db } from '../config/db.js';

export const taskRepository = {
  async create(data) {
    const [id] = await db('tasks').insert(data);
    return db('tasks').where({ id }).first();
  },

  listByDate({ userId, role, date }) {
    const query = db('tasks')
      .join('users', 'tasks.user_id', 'users.id')
      .select('tasks.*', 'users.login as user_login')
      .whereRaw("date(tasks.created_at) = date(?)", [date])
      .orderBy('tasks.created_at', 'desc');

    if (role !== 'admin') query.andWhere('tasks.user_id', userId);
    return query;
  },
};
