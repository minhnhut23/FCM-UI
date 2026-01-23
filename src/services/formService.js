import { get, post, put } from '../utils/api';

export const formService = {
  // Lấy tất cả các form (hỗ trợ phân trang, search, filter theo status/type)
  getAllForms: async (params = {}) => {
    // Chuyển object params thành query string (page, size, search, status, type, clubId)
    const queryString = new URLSearchParams(params).toString();
    const response = await get(`/forms?${queryString}`);
    return response.data; // Trả về Page<FormResponse>
  },

  // Lấy danh sách form của một CLB cụ thể
  getFormsByClub: async (clubId, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await get(`/forms/clubs/${clubId}?${queryString}`);
    return response.data;
  },

  // Lấy chi tiết một form theo ID
  getFormById: async formId => {
    const response = await get(`/forms/${formId}`);
    return response.data;
  },

  // Tạo một form đơn từ mới (Application Form)
  createForm: async payload => {
    const response = await post('/forms', payload);
    return response.data;
  },

  // Cập nhật form
  updateForm: async (formId, payload) => {
    const response = await put(`/forms/${formId}`, payload);
    return response.data;
  },

  // Gửi nội dung đơn (Submit application answers) - dùng chung logic với feedback nếu cần
  submitApplication: async (formId, payload) => {
    const response = await post(`/forms/${formId}/answers`, payload);
    return response.data;
  },
  getClubReportTemplates: async () => {
    const response = await get('/forms/templates/club-report'); // Đường dẫn API của bạn
    return response.data;
  },
  submitForm: async (clubId, answerRequest) => {
    // Chỉ truyền clubId, bỏ targetId
    const response = await post(
      `/forms/submit?clubId=${clubId}`,
      answerRequest
    );
    return response.data;
  },
  getAnswerByFormAndUser: async (formId, userId) => {
    const response = await get(`/forms/${formId}/answers/user/${userId}`);
    return response.data;
  },
  // services/formService.js
  approveReport: async formId => {
    const response = await post(`/forms/${formId}/approve`);
    return response.data;
  },

  rejectReport: async formId => {
    const response = await post(`/forms/${formId}/reject`);
    return response.data;
  },
};
