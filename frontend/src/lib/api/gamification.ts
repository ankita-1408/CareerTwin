import { apiClient } from './api';

export const gamificationApi = {
  getProfile: async () => {
    const res = await apiClient.get('/gamification/profile');
    return res as any;
  },
  getLeaderboard: async () => {
    const res = await apiClient.get('/gamification/leaderboard');
    return res as any;
  }
};
