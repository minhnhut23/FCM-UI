import { del, get, post, put } from '../utils/api';
export const clubService = {
  // Lấy danh sách xin VÀO
  fetchJoinRequests: async clubId => {
    const res = await get(`/clubs/${clubId}/members/requests?type=JOIN`); // Ví dụ query type
    return res.data.content;
  },
  // Lấy danh sách xin RA
  fetchOutRequests: async clubId => {
    const res = await get(`/clubs/${clubId}/members/requests?type=LEAVE`); // Ví dụ query type
    return res.data.content;
  },
  // 1. Tham gia CLB
  joinClub: async clubId => {
    // POST /api/clubs/{clubId}/members/join
    await post(`/clubs/${clubId}/members/join`);
    // API trả về 201 CREATED. Không cần trả về dữ liệu.
  },
  // 2. Huỷ yêu cầu tham gia CLB
  cancelJoinRequest: async clubId => {
    // DELETE /api/clubs/{clubId}/members/cancel
    await del(`/clubs/${clubId}/members/requests/cancel`);
    // API trả về 204 NO_CONTENT. Không cần trả v ề dữ liệu.
  },
  kickMember: async (memberId, clubId, reason) => {
    const response = await put(
      `/clubs/${clubId}/members/${memberId}/kick?reason=${encodeURIComponent(reason || 'No reason provided')}`
    );
    return response.data;
  },
  fetchClubMembers: async (clubId, page, size) => {
    // API của bạn: GET /clubs/{clubId}/members
    const response = await get(`/clubs/${clubId}/members`, {
      params: {
        page: page, // Backend Spring thường dùng page 0-based

        status: 'ACTIVE', // Giả định bạn chỉ muốn thành viên ACTIVE
      },
    });
    return response.data;
  },
  // 3. Đồng ý yêu cầu tham gia CLB
  acceptMember: async (clubId, requestId) => {
    // PUT /api/clubs/{clubId}/members/{memberId}/accept
    const response = await put(
      `/clubs/${clubId}/members/requests/${requestId}/approve`
    );
    // API trả về 200 SUCCESS + chuỗi message
    return response.data;
  },
  // 4. TỪ CHỐI YÊU CẦU THAM GIA CLB
  rejectMember: async (clubId, requestId) => {
    // PUT /api/clubs/{clubId}/members/{memberId}/reject
    const response = await put(
      `/clubs/${clubId}/members/requests/${requestId}/reject`
    );
    return response.data;
  },

  // 5. fetch chi tiết CLB
  fetchClubDetails: async clubId => {
    const response = await get(`/clubs/${clubId}`);
    return response.data;
  },
  // 6. fetch danh sách CLB
  fetchAllClubs: async () => {
    const response = await get(`/clubs`);
    // object có chứa trường 'content' là mảng
    return response.data.content || [];
  },
  fetchPendingClubs: async () => {
    const response = await get(`/clubs/create`);
    // object có chứa trường 'content' là mảng
    return response.data || [];
  },
  fetchDetailPendingClubs: async clubId => {
    const response = await get(`/clubs/create/${clubId}`);
    // object có chứa trường 'content' là mảng
    return response.data || [];
  },
  // Hàm duyệt CLB mới
  approveClub: async clubId => {
    // Gọi API PUT: /{id}/approve
    const response = await put(`/clubs/create/${clubId}/approve`);
    return response.data; // Trả về CreateClubResponse
  },

  // Hàm từ chối CLB mới
  rejectClub: async (clubId, reason) => {
    // Gọi API PUT: /{id}/reject
    const response = await put(`/clubs/create/${clubId}/reject`, reason);
    return response.data; // Trả về CreateClubResponse
  },
  // 7. fetch role CLB
  fetchRole: async () => {
    const response = await get(`/clubs/clubroles/basic`);
    return response.data || [];
  },
  // 10. createClub - MUST use api.post
  createClub: async formData => {
    const response = await post(`/clubs/create`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 30000,
    });
    return response;
  },
  fetchRoleDetail: async id => {
    const response = await get(`/clubs/clubroles/role/${id}`);
    return response.data || [];
  },
  // 8. fetch join CLB
  joinedClub: async () => {
    const response = await get(`/clubs/my-clubs`);
    return response.data || [];
  },
  // 7. fetch follow CLB
  followedClub: async () => {
    const response = await get(`/clubs/my-followed`);
    return response.data || [];
  },
  administeredClub: async () => {
    const response = await get(`/clubs/my-managed`);
    return response.data || [];
  },
  // API để Follow CLB
  followClub: async clubId => {
    const response = await post(`/clubs/${clubId}/follow`);
    return response.data; // Trả về FollowerResponse
  },

  // API để Unfollow CLB
  unfollowClub: async clubId => {
    await del(`/clubs/${clubId}/unfollow`);
    // Không trả về nội dung (ResponseEntity<Void>), chỉ cần xác nhận thành công
  },
  searchClubs: async keyword => {
    if (!keyword) return [];
    try {
      const response = await get(`/clubs/search?keyword=${keyword}`);
      // Giả định API trả về mảng CLB trực tiếp
      return response.data;
    } catch (error) {
      console.error('Search API Error:', error);
      throw error;
    }
  },
  requestLeave: async (clubId, reason) => {
    // Sử dụng Template Literal để đính kèm reason vào Query String
    // Dùng encodeURIComponent để đảm bảo các ký tự đặc biệt (dấu cách, tiếng Việt) không làm lỗi URL
    const response = await post(
      `/clubs/${clubId}/members/leave?reason=${encodeURIComponent(reason || 'No reason provided')}`
    );
    return response.data;
  },
  cancelLeaveRequest: async (clubId, requestId) => {
    const response = await post(
      `/clubs/${clubId}/members/leave-clubs/${requestId}`
    );
    return response.data;
  },
  // ================= UPDATE CLUB REQUEST =================
  updateClub: async (clubId, formData) => {
    // POST /clubs/update/{clubId}
    const response = await post(`/clubs/update/${clubId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 30000,
    });
    return response.data; // UpdateClubResponse
  },
  updateBackground: async (clubId, formData) => {
    // POST /clubs/update/{clubId}
    const response = await put(`/clubs/${clubId}/background`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 30000,
    });
    return response.data; // UpdateClubResponse
  },

  // Admin: get all update requests (paging + filter)
  fetchAllUpdateClubRequests: async (options = {}) => {
    const { page = 0, size = 10, status } = options;

    const params = {
      page,
      size,
      ...(status && { status }),
    };

    const response = await get(`/clubs/update`, { params });
    return response.data;
  },

  // Admin / President: get requests by club
  fetchUpdateRequestsByClub: async clubId => {
    const response = await get(`/clubs/update/club/${clubId}`);
    return response.data; // List<UpdateClubResponse>
  },

  // Get detail update request
  fetchUpdateClubRequestDetail: async requestId => {
    const response = await get(`/clubs/update/${requestId}`);
    return response.data; // UpdateClubResponse
  },

  // Approve update request
  approveUpdateClub: async requestId => {
    await post(`/clubs/update/${requestId}/approve`);
  },

  // Reject update request
  rejectUpdateClub: async (requestId, reason) => {
    await post(`/clubs/update/${requestId}/reject`, null, {
      params: { reason },
    });
  },

  // Cancel update request (creator)
  cancelUpdateClubRequest: async requestId => {
    await post(`/clubs/update/${requestId}/cancel`);
  },
  checkIsPresident: async clubId => {
    // Thêm .data để chỉ lấy giá trị boolean trả về từ Controller
    const response = await get(`/clubs/${clubId}/members/permission/president`);
    return response.data;
  },

  checkIsManager: async clubId => {
    const response = await get(`/clubs/${clubId}/members/permission/manager`);
    return response.data;
  },
  //==================== MEMBER ROLE REQUEST =================

  // 1. Create Member Update Request
  createMemberUpdateRequest: async (clubId, formData) => {
    const response = await post(`/update-members/clubs/${clubId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 30000,
    });
    return response.data; // Trả về CreateMemberUpdateResponse
  },
  // 2. GET ALL (For Management Tab)
  // Supports filtering by PENDING, APPROVED, REJECTED
  getAllRequests: async (options = {}) => {
    const { page = 0, size = 10, status } = options;

    const params = {
      page,
      size,
      ...(status && { status }),
    };
    const response = await get('/update-members', { params });
    return response.data;
  },

  // 3. GET DETAIL
  getRequestById: async requestId => {
    const response = await get(`/update-members/${requestId}`);
    return response.data;
  },

  // 4. APPROVE
  approveRequest: async requestId => {
    const response = await post(`/update-members/${requestId}/approve`);
    return response.data;
  },

  // 5. REJECT (Using @RequestBody RejectRequest)
  rejectRequest: async (requestId, reason) => {
    // Matches @RequestBody RejectRequest body { reason: '...' }
    const response = await post(`/update-members/${requestId}/reject`, {
      reason: reason,
    });
    return response.data;
  },

  // 6. UPDATE (Using @RequestBody UpdateMembersRequestDTO)
  // Note: Only if your Backend @PutMapping expects JSON, not FormData
  updatePendingRequest: async (requestId, updateData) => {
    const response = await put(`/update-members/${requestId}`, updateData);
    return response.data;
  },
  // 7. Lấy danh sách Manager của CLB (Dùng cho ô tìm kiếm)
  getManagerMembers: async clubId => {
    const response = await get(`/clubs/${clubId}/members/managers`);

    return response.data;
  },
};
