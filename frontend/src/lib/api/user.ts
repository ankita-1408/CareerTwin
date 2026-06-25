import { apiClient } from './api';

export const userApi = {
  submitOnboarding: async (payload: { targetRoleId: string; domainId?: string; currentSkillIds: string[]; learningStyle: string }) => {
    const res = await apiClient.post('/users/onboarding', payload);
    return res as any;
  }
};
