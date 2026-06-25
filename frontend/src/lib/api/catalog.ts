import { apiClient } from './api';

export const catalogApi = {
  getRoles: async () => {
    const res = await apiClient.get('/catalog/roles');
    return res as any;
  },
  getRoleSkills: async (roleId: string) => {
    const res = await apiClient.get(`/catalog/roles/${roleId}/skills`);
    return res as any;
  }
};

export const skillGapApi = {
  calculateSkillGap: async (targetRoleId: string, currentUserSkillIds: string[]) => {
    const res = await apiClient.post('/catalog/skill-gap', { targetRoleId, currentUserSkillIds });
    return res as any;
  }
};
