import api from '../lib/axios';
import { LoginDto, RegisterDto } from '../types';

export const authService = {
  async login(dto: any) {
    const response = await api.post('/api/auth/login', dto);
    return response.data;
  },

  async register(dto: any) {
    const response = await api.post('/api/auth/register', dto);
    return response.data;
  },

  async logout() {
    const response = await api.post('/api/auth/logout');
    return response.data;
  },
};
