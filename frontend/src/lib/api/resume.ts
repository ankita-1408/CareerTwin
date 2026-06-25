import { apiClient } from './api';

export const resumeApi = {
  uploadResume: async (file: File) => {
    const formData = new FormData();
    formData.append('resume', file);

    const res = await apiClient.post('/resume/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return res.data;
  },
  
  approveSkills: async (skillIds: string[]) => {
    const res = await apiClient.post('/resume/approve', { skillIds });
    return res.data;
  },

  getDashboard: async () => {
    const res = await apiClient.get('/resume/dashboard');
    return res.data;
  }
};
