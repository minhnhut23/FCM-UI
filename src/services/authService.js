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
    // 'file' là tên key mà backend của bạn mong đợi để nhận file
    formData.append('file', file);

    // Gửi request POST đến endpoint '/student/import' với FormData
    const response = await post('users/student/import', formData, {
      headers: {
        // Quan trọng: Tự động thiết lập header này sẽ có boundary,
        // nhưng việc khai báo rõ cũng không sai, đôi khi Axios/fetch tự làm
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data; // backend trả về ImportResponse (hoặc danh sách sinh viên đã import)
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
