import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository } from '../repositories/userRepository.js';
import { AppError } from '../utils/AppError.js';
import { env } from '../config/env.js';

export const authService = {
  async login(login, password) {
    const user = await userRepository.findByLogin(login);
    if (!user) throw new AppError('Credenciais inválidas.', 401);

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) throw new AppError('Credenciais inválidas.', 401);

    const token = jwt.sign({ id: user.id, login: user.login, role: user.role }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    });

    return {
      token,
      user: { id: user.id, login: user.login, role: user.role },
    };
  },
};
