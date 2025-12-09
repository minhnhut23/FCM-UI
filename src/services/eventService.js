import { get } from '../utils/api';

export const eventService = {
  getEvents: async ({
    page = 0,
    size = 10,
    sortBy = 'startDate',
    direction = 'desc',
  }) => {
    const response = await get(`/events`, {
      params: { page, size, sortBy, direction },
    });
    // API Spring Page trả về: { content: [...], totalPages: N, totalElements: M, ...}
    return response.data;
  },
  getEventDetail: async eventId => {
    const response = await get(`/events/${eventId}`);
    // API Spring Page trả về: { content: [...], totalPages: N, totalElements: M, ...}
    return response.data;
  },
};
