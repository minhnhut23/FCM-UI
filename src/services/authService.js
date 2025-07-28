import { get, post } from '../utils/api';

export const authService = {
  loginWithGoogle: () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`;
  },

  logout: async () => {
    await post('/auth/logout');
    localStorage.removeItem('token');
  },

  getCurrentUser: async () => {
    const response = await get('/users/me');
    return response.data;
  },

  refreshToken: async () => {
    const response = await post('/auth/refresh');
    return response.data;
  },
};
