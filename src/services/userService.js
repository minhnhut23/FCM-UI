import { get, put } from '../utils/api';

export const userService = {
  getCurrentUser: async () => {
    const response = await get('/users/me');
    return response.data;
  },
  updateCurrentUser: async data => {
    const response = await put('/users/me', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};
