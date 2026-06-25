import { apiClient } from './api';

export const coachApi = {
  chat: async (prompt: string, mode = 'COACH_MODE') => {
    const res = await apiClient.post('/ai/chat', { prompt, mode });
    return res as any;
  },
  getInsights: async () => {
    const res = await apiClient.get('/coach/insights');
    return res as any;
  },
  getDashboard: async () => {
    const res = await apiClient.get('/coach/dashboard');
    return res as any;
  }
};
