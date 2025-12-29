import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../hooks/useAuth';
import { useAuthGuard } from '../../hooks/useAuthGuard';

export const StudentRoutes = ({
  fallback = <div>Checking authentication...</div>,
}) => {
  // Chúng ta gọi Hook này để nó tự động check và hiện Swal popup
  // Không truyền redirectTo để tránh việc bị chuyển hướng đột ngột
  const { isLoading } = useAuthGuard();
  const { user } = useAuth();

  if (isLoading) return fallback;

  if (!user && (user?.role !== 'student' || user?.role !== 'admin')) {
    return <Navigate to='/' />;
  }

  // QUAN TRỌNG: Luôn trả về children để nội dung trang Home
  // hiện ra bên dưới cái popup giống như ảnh bạn gửi
  return <Outlet />;
};
