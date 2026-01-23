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
  getEventsByClubId: async ({ id, page, size }) => {
    const response = await get(`/clubs/${id}/events`, {
      params: { page, size },
    });
    return response.data; // Trả về object có { content, totalPages, ... }
  },
  getEventDetail: async eventId => {
    const response = await get(`/events/${eventId}`);
    // API Spring Page trả về: { content: [...], totalPages: N, totalElements: M, ...}
    return response.data;
  },

  // API TẠO SỰ KIỆN MỚI
  createEvent: async formData => {
    // Khi truyền FormData, Axios/Fetch tự động đặt Content-Type
    // là 'multipart/form-data' với boundary thích hợp.
    const response = await post(`/events/create`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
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
  rejectEvent: async (eventId, reason) => {
    // Dùng POST và không truyền body
    const response = await post(`/events/${eventId}/reject`, reason);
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

  // 3. Điểm danh (Mark Attendance)
  markAttendance: async (eventId, participantId) => {
    const response = await post(
      `/events/${eventId}/participants/mark-attendance`,
      {
        participantId,
      }
    );
    return response.data;
  },

  // 4. Lấy danh sách người tham gia (Có phân trang và lọc theo Status)
  getParticipants: async (
    eventId,
    { page = 0, size = 10, status = null } = {}
  ) => {
    const params = { page, size };
    if (status) params.status = status; // Ví dụ: 'JOINED', 'CANCELLED', 'ATTENDED'

    const response = await get(`/events/${eventId}/participants`, {
      params: params,
    });
    return response.data;
  },

  // 5. Lấy mã QR điểm danh (Trả về URL của ảnh hoặc Blob)
  getAttendanceQr: async eventId => {
    try {
      const response = await get(
        `/events/${eventId}/participants/generate-qr`,
        {
          responseType: 'blob', // Quan trọng: Yêu cầu trả về dữ liệu nhị phân (ảnh)
        }
      );

      // Tạo một đường dẫn tạm thời từ Blob để hiển thị trong thẻ <img src="..." />
      const imageUrl = URL.createObjectURL(response.data);
      return imageUrl;
    } catch (error) {
      console.error('Lỗi khi lấy mã QR:', error);
      throw error;
    }
  },
  // Lấy event của tôi
  joinedEvents: async () => {
    const response = await get(`/events/me`);
    return response.data.content;
  },
  isManagerEvent: async eventId => {
    const response = await get(`/events/${eventId}/is-managed`);
    return response.data;
  },
};
