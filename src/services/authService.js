import { get, post } from '../utils/api';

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
  // API tải danh sách  (sinh viên)
  findAllUsers: async (page, size, type = 'student') => {
    const response = await get(
      `/users/all?page=${page}&size=${size}&type=${type}`
    );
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
  exportStudentTemplate: async () => {
    // Giả định API là /users/student/export-template
    return get('/users/student/export-template', {
      responseType: 'arraybuffer', // Quan trọng để xử lý file binary
    });
  },

  // 💡 4. API Tải Data (Backend trả về file stream)
  exportStudents: async () => {
    // Giả định API là /users/student/export
    return get('/users/student/export', {
      responseType: 'arraybuffer',
    });
  },
};
