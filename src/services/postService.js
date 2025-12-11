import { get } from '../utils/api';

export const postService = {
  getAllPost: async () => {
    const response = await get('/posts/all');
    return response.data;
  },
};
