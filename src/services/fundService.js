import { del, get, post, put } from '../utils/api';

export const fundService = {
  // 1. Lấy thông tin quỹ tổng quan
  /**
   * GET /clubs/{clubId}/fund
   */
  fetchFundDetails: async clubId => {
    const response = await get(`/clubs/${clubId}/fund`);
    return response.data;
  },

  // 2. Lấy danh sách giao dịch
  /**
   * GET /clubs/{clubId}/fund/transaction?page=0&size=10
   */
  fetchTransactions: async (clubId, page = 0, size = 10) => {
    const response = await get(
      `/clubs/${clubId}/fund/transaction?page=${page}&size=${size}`
    );
    // Giả định API trả về object có trường 'content' là mảng
    return response.data;
  },

  // 3. Tạo giao dịch mới
  /**
   * POST /clubs/{clubId}/fund/create
   * @param {{content: string, moneyInput: string}} transactionData
   */
  createTransaction: async (clubId, transactionData) => {
    const response = await post(
      `/clubs/${clubId}/fund/create`,
      transactionData
    );
    return response.data;
  },

  // 4. Cập nhật giao dịch
  /**
   * PUT /clubs/{clubId}/fund/{transactionId}
   * @param {{content: string, moneyInput: string}} transactionData
   */
  updateTransaction: async (clubId, transactionId, transactionData) => {
    const response = await put(
      `/clubs/${clubId}/fund/${transactionId}`,
      transactionData
    );
    return response.data;
  },

  // 1.5 Xóa giao dịch
  /**
   * DELETE /clubs/{clubId}/fund/{transactionId}
   */
  deleteTransaction: async (clubId, transactionId) => {
    // API trả về 200 SUCCESS (hoặc 204 NO_CONTENT), không cần trả về dữ liệu.
    await del(`/clubs/${clubId}/fund/${transactionId}`);
  },

  // 6. Gửi thông báo đóng quỹ
  /**
   * POST /clubs/{clubId}/fund/notify
   */
  notifyFund: async clubId => {
    // API trả về 200 SUCCESS, không cần trả về dữ liệu.
    await post(`/clubs/${clubId}/fund/notify`);
  },

  // 7. Lấy thông tin ngân hàng của thủ quỹ
  /**
   * GET /clubs/{clubId}/fund/bank-info
   */
  fetchBankInfo: async clubId => {
    const response = await get(`/clubs/${clubId}/fund/bank-info`);
    return response.data;
  },

  // 8. Cập nhật thông tin ngân hàng của thủ quỹ

  updateBankInfo: async (clubId, bankData) => {
    const response = await put(`/clubs/${clubId}/fund/bank-info`, bankData);
    return response.data;
  },

  // 9. Thành viên gửi yêu cầu xác nhận đóng quỹ
  /**
   * POST /clubs/{clubId}/fund/request-confirm
   */
  requestFundConfirmation: async clubId => {
    // API trả về 200 SUCCESS, không cần trả về dữ liệu.
    await post(`/clubs/${clubId}/fund/request-confirm`);
  },

  // 10. Thủ quỹ xác nhận đóng quỹ
  /**
   * PUT /clubs/{clubId}/fund/confirm
   */
  confirmFund: async (clubId, fundMemberId) => {
    const response = await put(`/clubs/${clubId}/fund/confirm`, {
      fundMemberId: fundMemberId,
    });
    return response.data;
  },

  // 11. Thủ quỹ xem trạng thái đóng quỹ của các thành viên
  /**
   * GET /clubs/{clubId}/fund/members?page=0&size=10
   */
  fetchMemberFundStatus: async (
    clubId,
    page = 0,
    size = 10,
    semester,
    year
  ) => {
    const response = await get(
      `/clubs/${clubId}/fund/members?page=${page}&size=${size}&semester=${semester}&year=${year}`
    );
    return response.data;
  },

  // 12. Lấy nhật ký kiểm toán (Audit Log)
  /**
   * GET /clubs/{clubId}/fund/audit-log?page=0&size=10
   */
  fetchFundAuditLog: async (clubId, page = 0, size = 10) => {
    const response = await get(
      `/clubs/${clubId}/fund/audit-log?page=${page}&size=${size}`
    );
    return response.data;
  },

  // 13. Lấy trạng thái đóng quỹ của thành viên hiện tại
  /**
   * GET /clubs/{clubId}/fund/me
   */
  getCurrentUserFundStatus: async clubId => {
    const response = await get(`/clubs/${clubId}/fund/me`);
    return response.data; // Trả về MemberFundStatusResponse
  },
  // 14. Kiểm tra quyền Thủ quỹ
  /**
   * GET /clubs/{clubId}/fund/permission/treasurer
   * Trả về true/false
   */
  checkIsTreasurer: async clubId => {
    const response = await get(`/clubs/${clubId}/fund/permission/treasurer`);
    return response.data; // Trả về true hoặc false
  },
};
