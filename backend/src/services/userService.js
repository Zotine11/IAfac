import bcrypt from 'bcryptjs';
import { userRepository } from '../repositories/userRepository.js';
import { AppError } from '../utils/AppError.js';

export const userService = {
  async me(id) {
    const user = await userRepository.findById(id);
    if (!user) throw new AppError('Usuário não encontrado.', 404);
    return { id: user.id, login: user.login, role: user.role };
  },
  async list() {
    return userRepository.list();
  },
  async create({ login, password, role }) {
    const existing = await userRepository.findByLogin(login);
    if (existing) throw new AppError('Login já em uso.', 409);

    const password_hash = await bcrypt.hash(password, 10);
    return userRepository.create({ login, password_hash, role });
  },
};
