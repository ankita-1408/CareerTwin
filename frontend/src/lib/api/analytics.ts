import { apiClient } from './api';

export const analyticsApi = {
  getOverview: async () => {
    const res = await apiClient.get('/analytics/overview');
    return res as any;
  }
};
