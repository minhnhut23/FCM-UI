import { useAuth } from '../../hooks/useAuth';

export const LogoutButton = ({
  className = 'btn btn-secondary',
  children = 'Đăng xuất',
  onLogout = () => {},
}) => {
  const { logout, isLoading } = useAuth();

  const handleLogout = async () => {
    await logout();
    onLogout();
  };

  return (
    <button onClick={handleLogout} disabled={isLoading} className={className}>
      {isLoading ? 'Đang đăng xuất...' : children}
    </button>
  );
};
