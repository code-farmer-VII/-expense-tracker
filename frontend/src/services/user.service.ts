import api from '../lib/axios';

export const userService = {
  async getProfile() {
    const response = await api.get('/api/profile');
    return response.data;
  },

  async updateProfile(data: { name?: string; email?: string; password?: string }) {
    const response = await api.patch('/api/profile', data);
    return response.data;
  },
};
