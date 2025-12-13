import { del, get, post, put } from '../utils/api';

export const postService = {
  getAllPost: async () => {
    const response = await get('/posts/all');
    return response.data;
  },
  // Get a single post by postId
  getPostById: async postId => {
    const response = await get(`/posts/${postId}`);
    return response.data;
  },

  // Get posts by clubId with pagination
  getPostsByClubId: async (clubId, page = 0, size = 10) => {
    const response = await get(
      `/posts/club/${clubId}?page=${page}&size=${size}`
    );
    return response.data;
  },

  // Create a new post
  createPost: async (data, images) => {
    const formData = new FormData();
    formData.append('data', JSON.stringify(data));

    if (images && images.length > 0) {
      images.forEach((image, index) => {
        formData.append(`images[${index}]`, image);
      });
    }

    const response = await post('/posts/create', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update an existing post
  updatePost: async (postId, data, images) => {
    const formData = new FormData();
    formData.append('data', JSON.stringify(data));

    if (images && images.length > 0) {
      images.forEach((image, index) => {
        formData.append(`images[${index}]`, image);
      });
    }

    const response = await put(`/posts/${postId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Delete a post by postId
  deletePostById: async postId => {
    const response = await del(`/posts/${postId}`);
    return response.data;
  },

  // Get posts by hashtag
  getPostByHashtag: async (hashtag, page = 0, size = 10) => {
    const response = await get(
      `/posts/hashtag?hashtag=${hashtag}&page=${page}&size=${size}`
    );
    return response.data;
  },

  // Get posts by admin (for admin users)
  getPostsByAdmin: async (page = 0, size = 10) => {
    const response = await get(`/posts/admin?page=${page}&size=${size}`);
    return response.data;
  },
};
