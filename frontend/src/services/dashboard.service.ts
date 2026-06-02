import api from '../lib/axios';

export const dashboardService = {
  async getOverview() {
    const response = await api.get('/api/dashboard/overview');
    return response.data;
  },
};
