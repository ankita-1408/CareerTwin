import { apiClient } from './api';

export const mlApi = {
  getSuccessScore: async () => {
    const res = await apiClient.get('/ml/success-score');
    return res as any;
  },
  getDropoutRisk: async () => {
    const res = await apiClient.get('/ml/dropout-risk');
    return res as any;
  },
  getResourcePreference: async () => {
    const res = await apiClient.get('/ml/resource-preference');
    return res as any;
  }
};
