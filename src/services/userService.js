import { get } from '../utils/api';

export const userService = {
  getCurrentUser: async () => {
    const response = await get('/users/me');
    return response.data;
  },
};
