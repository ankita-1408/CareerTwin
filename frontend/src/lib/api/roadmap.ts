import { apiClient } from './api';

export const roadmapApi = {
  getRoadmap: async () => {
    const res = await apiClient.get('/roadmaps');
    return res as any;
  },
  completeTask: async (dayId: string, taskId: string) => {
    const res = await apiClient.post(`/roadmaps/days/${dayId}/tasks/${taskId}/complete`);
    return res as any;
  }
};
