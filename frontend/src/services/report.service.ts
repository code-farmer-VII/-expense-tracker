import api from '../lib/axios';

export const reportService = {
  async getSummary() {
    const response = await api.get('/api/reports/summary');
    return response.data;
  },

  async getMonthlyTrend() {
    const response = await api.get('/api/reports/monthly');
    return response.data;
  },

  async getCategories() {
    const response = await api.get('/api/reports/categories');
    return response.data;
  },
};
