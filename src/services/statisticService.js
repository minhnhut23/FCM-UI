import { get } from '../utils/api';

export const statisticService = {
  getUserStatistics: async (userId, startDate, endDate) => {
    const response = await get(
      `/users/statistics/${userId}?startDate=${startDate}&endDate=${endDate}`
    );
    return response.data;
  },

  getAllUsersStatistics: async (startDate, endDate, page = 0, size = 10) => {
    const response = await get(
      `/users/statistics?startDate=${startDate}&endDate=${endDate}&page=${page}&size=${size}`
    );
    return response.data;
  },
};
