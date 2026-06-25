import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Crucial for sending/receiving HTTP-Only Cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor to handle errors uniformly
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Format errors specifically
    if (error.response) {
      let message = error.response.data?.message || error.response.data?.error || 'An unexpected error occurred.';
      if (typeof message === 'object') message = JSON.stringify(message);
      return Promise.reject(new Error(message));
    }
    if (error.request) {
      return Promise.reject(new Error('No response received from the server.'));
    }
    return Promise.reject(new Error(error.message));
  }
);
