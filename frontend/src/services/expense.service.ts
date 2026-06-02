import api from '../lib/axios';

export const expenseService = {
  async getAll(filters: {
    search?: string;
    category?: string;
    startDate?: string;
    endDate?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const response = await api.get('/api/expenses', { params: filters });
    return response.data;
  },

  async getOne(id: string) {
    const response = await api.get(`/api/expenses/${id}`);
    return response.data;
  },

  async create(data: { title: string; amount: number; category: string; description?: string; date: string }) {
    const response = await api.post('/api/expenses', data);
    return response.data;
  },

  async update(id: string, data: Partial<{ title: string; amount: number; category: string; description: string; date: string }>) {
    const response = await api.patch(`/api/expenses/${id}`, data);
    return response.data;
  },

  async delete(id: string) {
    const response = await api.delete(`/api/expenses/${id}`);
    return response.data;
  },
};
