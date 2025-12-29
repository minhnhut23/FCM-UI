import { useEffect, useRef } from 'react';
import Swal from 'sweetalert2';
import { useAuth } from './useAuth';

export const useAuthGuard = (allowedRoles = [], isCheck = true) => {
  const { isAuthenticated, isLoading, token, user } = useAuth();
  const hasShownAlert = useRef(false); // Dùng để chặn việc hiện popup nhiều lần

  useEffect(() => {
    // Chỉ thực hiện khi đã load xong thông tin auth
    if (!isLoading && isCheck) {
      // TRƯỜNG HỢP 1: Chưa đăng nhập
      if (!token || !isAuthenticated) {
        if (!hasShownAlert.current) {
          Swal.fire({
            title: 'Login Required',
            text: 'Please log in to access this feature.',
            icon: 'warning',
            confirmButtonText: 'OK',
            confirmButtonColor: '#3b82f6', // Màu xanh giống ảnh của bạn
          });
          hasShownAlert.current = true;
        }
        return;
      }

      // TRƯỜNG HỢP 2: Đã đăng nhập nhưng sai Role
      if (
        allowedRoles.length > 0 &&
        user &&
        !allowedRoles.includes(user.role)
      ) {
        Swal.fire({
          title: 'Access Denied',
          text: 'Bạn không có quyền truy cập tính năng này.',
          icon: 'error',
        });
      }
    }
  }, [isAuthenticated, isLoading, token, user, allowedRoles, isCheck]);

  return { isAuthenticated, isLoading };
};
