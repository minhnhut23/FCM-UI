import { get, put } from '../utils/api';

export const userService = {
  getCurrentUser: async () => {
    const response = await get('/users/me');
    return response.data;
  },
  getUserById: async userId => {
    const response = await get(`/users/${userId}`);
    return response.data;
  },
  updateCurrentUser: async data => {
    const response = await put('/users/me', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
  searchUsersForCreateClub: keyword =>
    get(`/users/search`, {
      params: { keyword },
    }),
  searchUsers: (keyword, page = 0, size = 10) =>
    get(`/users/search`, {
      params: { keyword, page, size },
    }),
  // Lấy danh sách CLB theo UserId (Khớp với getClubsByUserId)
  getClubsByUserId: async userId => {
    const response = await get(`/clubs/user/${userId}`); // Giả sử prefix là /clubs
    return response.data;
  },

  // Lấy danh sách Sự kiện theo UserId (Khớp với getEventsByUserId)
  getEventsByUserId: async (userId, page = 0, size = 10) => {
    const response = await get(`/events/user/${userId}`, {
      // Giả sử prefix là /events
      params: { page, size },
    });
    return response.data;
  },
};
