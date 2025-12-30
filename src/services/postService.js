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
  createPost: async formData => {
    const response = await post('/posts/create', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 30000,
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

  // Mapping: POST /posts/{postId}/comment
  createComment: async (postId, content) => {
    // requestBody thường là object chứa content: { content: "..." }
    const response = await post(`/posts/${postId}/comment`, { content });
    return response.data;
  },

  // Mapping: GET /posts/{postId}/comments
  getCommentsByPostId: async (postId, page = 0, size = 10) => {
    const response = await get(
      `/posts/${postId}/comments?page=${page}&size=${size}`
    );
    return response.data;
  },

  // Mapping: PUT /posts/comment/{commentId}
  updateComment: async (commentId, content) => {
    const response = await put(`/posts/comment/${commentId}`, { content });
    return response.data;
  },

  // Mapping: POST /posts/comment/{commentId}/reply
  replyComment: async (commentId, content) => {
    const response = await post(`/posts/comment/${commentId}/reply`, {
      content,
    });
    return response.data;
  },

  // Mapping: DELETE /posts/comment/{commentId}
  deleteComment: async commentId => {
    const response = await del(`/posts/comment/${commentId}`);
    return response.data;
  },
  // --- INTERACTION API (Mapping từ InteractionController) ---

  /**
   * Mapping: POST /posts/{postId}/react
   * Thả cảm xúc vào bài viết
   * @param {string} postId - ID của bài viết
   * @param {object} reactData - Thường là { emojiId: ... }
   */
  reactPost: async (postId, reactData) => {
    // reactData tương ứng với ReactPostRequest bên Java
    const response = await post(`/posts/${postId}/react`, reactData);
    return response.data;
  },

  /**
   * Mapping: PUT /posts/{postId}/react
   * Cập nhật lại cảm xúc đã thả
   * @param {string} postId - ID của bài viết
   * @param {object} reactData - Dữ liệu emoji mới
   */
  updateReactPost: async (postId, reactData) => {
    const response = await put(`/posts/${postId}/react`, reactData);
    return response.data;
  },

  /**
   * Mapping: GET /posts/emoji
   * Lấy danh sách tất cả các emoji có sẵn trong hệ thống
   */
  getAllEmojis: async () => {
    const response = await get('/posts/emoji');
    return response.data;
  },

  /**
   * Mapping: GET /posts/{postId}/interaction
   * Lấy danh sách/số lượng cảm xúc của một bài viết cụ thể
   */
  getEmojiByPost: async postId => {
    const response = await get(`/posts/${postId}/interaction`);
    return response.data;
  },
};
