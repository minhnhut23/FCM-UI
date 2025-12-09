import { get, post } from '../utils/api';

export const eventService = {
  getEvents: async ({
    page = 0,
    size = 10,
    sortBy = 'startDate',
    direction = 'desc',
    status = null,
  } = {}) => {
    // Đảm bảo giá trị mặc định cho đối tượng đầu vào là {}
    const params = { page, size, sortBy, direction };
    params.status = status ?? '';
    const response = await get(`/events`, {
      params: params,
    });
    return response.data;
  },
  getEventDetail: async eventId => {
    const response = await get(`/events/${eventId}`);
    // API Spring Page trả về: { content: [...], totalPages: N, totalElements: M, ...}
    return response.data;
  },
  // API duyệt sự kiện
  approveEvent: async eventId => {
    // Dùng POST và không truyền body (vì ID đã có trong path variable)
    const response = await post(`/events/${eventId}/approve`);
    return response.data; // Trả về EventResponse (hoặc dữ liệu đã cập nhật)
  },

  // API từ chối sự kiện
  rejectEvent: async eventId => {
    // Dùng POST và không truyền body
    const response = await post(`/events/${eventId}/reject`);
    return response.data; // Trả về EventResponse (hoặc dữ liệu đã cập nhật)
  },
};
