import { get, put } from '../utils/api';

export const notificationService = {
  // Lấy danh sách notification (pagination)
  getNotifications: async (page = 0, size = 10) => {
    const response = await get(`/notification?page=${page}&size=${size}`);
    return response.data;
  },

  // Đánh dấu đã đọc 1 notification
  readNotification: async notiId => {
    const response = await put(`/notification/read?notiId=${notiId}`);
    return response.data;
  },
};
