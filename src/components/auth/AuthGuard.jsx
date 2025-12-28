import { useAuthGuard } from '../../hooks/useAuthGuard';

export const AuthGuard = ({
  children,
  fallback = <div>Checking authentication...</div>,
}) => {
  // Chúng ta gọi Hook này để nó tự động check và hiện Swal popup
  // Không truyền redirectTo để tránh việc bị chuyển hướng đột ngột
  const { isLoading } = useAuthGuard();

  if (isLoading) return fallback;

  // QUAN TRỌNG: Luôn trả về children để nội dung trang Home
  // hiện ra bên dưới cái popup giống như ảnh bạn gửi
  return <>{children}</>;
};
