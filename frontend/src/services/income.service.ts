import api from '../lib/axios';

export const incomeService = {
  async getAll(filters: { search?: string; category?: string; startDate?: string; endDate?: string } = {}) {
    const response = await api.get('/api/income', { params: filters });
    return response.data;
  },

  async getOne(id: string) {
    const response = await api.get(`/api/income/${id}`);
    return response.data;
  },

  async create(data: { title: string; amount: number; category: string; description?: string; date: string }) {
    const response = await api.post('/api/income', data);
    return response.data;
  },

  async update(id: string, data: Partial<{ title: string; amount: number; category: string; description: string; date: string }>) {
    const response = await api.patch(`/api/income/${id}`, data);
    return response.data;
  },

  async delete(id: string) {
    const response = await api.delete(`/api/income/${id}`);
    return response.data;
  },
};
