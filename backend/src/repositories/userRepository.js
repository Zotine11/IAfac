import { db } from '../config/db.js';

export const userRepository = {
  findByLogin(login) {
    return db('users').where({ login }).first();
  },
  findById(id) {
    return db('users').where({ id }).first();
  },
  async create(data) {
    const [id] = await db('users').insert(data);
    return this.findById(id);
  },
  async list() {
    return db('users').select('id', 'login', 'role', 'created_at').orderBy('created_at', 'desc');
  },
};
