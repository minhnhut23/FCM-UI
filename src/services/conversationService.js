import { get, post, put } from '../utils/api';

export const chatService = {
  // Lấy danh sách các cuộc hội thoại của người dùng hiện tại
  getConversations: async () => {
    const response = await get('/chat');
    return response.data;
  },

  // Lấy danh sách tin nhắn trong một cuộc hội thoại (có phân trang)
  // BE: @GetMapping("/chat/{conversationId}/message")
  getMessages: async (conversationId, page = 0, size = 10) => {
    const response = await get(
      `/chat/${conversationId}/message?page=${page}&size=${size}`
    );
    // Trả về data.content nếu là đối tượng Page của Spring, nếu không trả về response.data
    return response.data;
  },

  // Gửi tin nhắn mới (hỗ trợ cả text và files)
  // BE: @PostMapping(value = "/chat/{conversationId}/message", consumes = "multipart/form-data")
  sendMessage: async (conversationId, messageText, files = []) => {
    const formData = new FormData();

    // Append text message
    formData.append('message', messageText || '');

    // Append danh sách files nếu có
    if (files && files.length > 0) {
      files.forEach(file => {
        formData.append('files', file);
      });
    }

    const response = await post(`/chat/${conversationId}/message`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Lấy thông tin chi tiết một cuộc hội thoại (nếu cần)
  getConversationById: async conversationId => {
    const response = await get(`/chat/${conversationId}`);
    return response.data;
  },

  markAsRead: async conversationId => {
    // Sử dụng put vì Controller của bạn là @PutMapping
    const response = await put(`/chat/${conversationId}/read`);
    return response.data;
  },

  // Tìm kiếm hội thoại
  searchConversations: async name => {
    const response = await get(`/chat/search?name=${name}`);
    return response.data;
  },
};
