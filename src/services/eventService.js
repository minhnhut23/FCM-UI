import { get } from '../utils/api';

export const eventService = {
  getEvents: async ({
    page = 0,
    size = 10,
    sortBy = 'startDate',
    direction = 'desc',
    status = null,
  } = {}) => {
    // 💡 Đảm bảo giá trị mặc định cho đối tượng đầu vào là {}
    const params = { page, size, sortBy, direction };
    params.status = status ?? '';
    console.log('Fetching events with status:', status);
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
};
