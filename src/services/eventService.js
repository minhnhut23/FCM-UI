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
  }, // data phải là đối tượng FormData chứa cả text fields và file fields
  getEventsByClubId: async clubId => {
    const response = await get(`/events/club/${clubId}`);

    return response.data; // Trả về dạng { content: [{id: '...', name: '...'}] }
  },
  // API TẠO SỰ KIỆN MỚI
  createEvent: async formData => {
    // Khi truyền FormData, Axios/Fetch tự động đặt Content-Type
    // là 'multipart/form-data' với boundary thích hợp.
    const response = await post(`/events`, formData, {
      // Không cần đặt Content-Type, trình duyệt sẽ tự động làm điều đó cho FormData
      headers: {
        // 'Content-Type': 'multipart/form-data' // Bỏ dòng này
      },
    });
    return response.data; // Trả về EventResponse (hoặc dữ liệu đã tạo)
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

  // API kiểm tra người dùng đã đăng kí tham gia sự kiện chưa
  checkJoin: async eventId => {
    // Dùng POST và không truyền body
    const response = await get(`/events/${eventId}/check-join`);
    return response.data; // Trả về EventResponse (hoặc dữ liệu đã cập nhật)
  },
  // API kiểm tra người dùng đã đăng kí tham gia sự kiện chưa
  checkParticipate: async eventId => {
    // Dùng POST và không truyền body
    const response = await get(`/events/${eventId}/check-join`);
    return response.data; // Trả về EventResponse (hoặc dữ liệu đã cập nhật)
  },
  joinEvent: async eventId => {
    const response = await post(`/events/${eventId}/participants/join`);
    return response.data;
  },
  // API hủy đăng kí tham gia sự kiện
  cancelJoinEvent: async eventId => {
    const response = await post(`/events/${eventId}/participants/cancel`);
    return response.data;
  },
  getAllLocations: async () => {
    const response = await get(`/locations`);

    return response.data; // Trả về dạng { content: [{id: '...', name: '...'}] }
  },
};
