import { get } from '../utils/api';

export const postService = {
  getListPost: async () => {
    const response = await get('/posts');
    return response.data;
  },
};
