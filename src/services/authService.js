import { post } from '../utils/api';

export const authService = {
  loginWithGoogle: () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`;
  },

  logout: async () => {
    await post('/auth/logout');
    localStorage.removeItem('token');
  },

  refreshToken: async () => {
    const response = await post('/auth/refresh');
    return response.data;
  },
  importStudents: async file => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await post('/student/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data; // backend trả về ImportResponse
  },
};
