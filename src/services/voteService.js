import { get, post, put } from '../utils/api';

export const voteService = {
  // 1.1 Tạo Vote mới
  /**
   * POST /clubs/{clubId}/votes
   * @param {string} clubId - ID của câu lạc bộ
   * @param {{name: string, isElection: boolean, options: {name: string}[]}} voteData - Dữ liệu bỏ phiếu
   */
  createVote: async (clubId, voteData) => {
    const response = await post(`/clubs/${clubId}/votes`, voteData);
    // Trả về chi tiết Vote vừa tạo
    return response.data;
  },

  // 1.2 Lấy tất cả các Vote của CLB
  /**
   * GET /clubs/{clubId}/votes?page=0&size=10
   * @param {string} clubId - ID của câu lạc bộ
   * @param {number} [page=0] - Trang hiện tại
   * @param {number} [size=10] - Số lượng phần tử mỗi trang
   */
  fetchAllVotesByClub: async (clubId, page = 0, size = 10) => {
    const response = await get(
      `/clubs/${clubId}/votes?page=${page}&size=${size}`
    );
    // Trả về object chứa nội dung phân trang (pageable content)
    return response.data;
  },

  // 1.3 Lấy chi tiết Vote theo ID
  /**
   * GET /clubs/{clubId}/votes/{voteId}
   * @param {string} clubId - ID của câu lạc bộ
   * @param {string} voteId - ID của cuộc bỏ phiếu
   */
  fetchVoteById: async (clubId, voteId) => {
    const response = await get(`/clubs/${clubId}/votes/${voteId}`);
    // Trả về chi tiết Vote kèm kết quả
    return response.data;
  },

  // 1.4 Bỏ phiếu
  /**
   * POST /clubs/{clubId}/votes/{voteId}/voting
   * @param {string} clubId - ID của câu lạc bộ
   * @param {string} voteId - ID của cuộc bỏ phiếu
   * @param {string} optionId - ID của lựa chọn đã chọn
   */
  sendVote: async (clubId, voteId, optionId) => {
    // Request Body: { "optionId": "..." }
    const response = await post(`/clubs/${clubId}/votes/${voteId}/voting`, {
      optionId,
    });
    // Trả về kết quả Vote được cập nhật
    return response.data;
  },

  // 1.5 Cập nhật Vote (Ví dụ: thay đổi trạng thái isActive hoặc thêm Options)
  /**
   * PUT /clubs/{clubId}/votes/{voteId}
   * @param {string} clubId - ID của câu lạc bộ
   * @param {string} voteId - ID của cuộc bỏ phiếu
   * @param {{isActive?: boolean, newOptions?: {name: string}[]}} updateData - Dữ liệu cần cập nhật
   */
  updateVote: async (clubId, voteId, updateData) => {
    const response = await put(`/clubs/${clubId}/votes/${voteId}`, updateData);
    // Trả về chi tiết Vote đã cập nhật
    return response.data;
  },
};
