import { LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Loader2 } from 'lucide-react';

export default function LogoutButton({
  className = '',
  disabled = false,
  onLogout = () => {},
}) {
  const { logout, isLoading } = useAuth();

  const handleLogout = () => {
    logout();
    onLogout();
  };

  return (
    <button
      onClick={handleLogout}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-stone-50 px-4 py-2 text-sm font-medium text-orange-500 transition-all duration-200 hover:bg-stone-100 hover:shadow-sm focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:outline-none active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className} `}
    >
      {isLoading ? (
        <Loader2 className='h-4 w-4 animate-spin' />
      ) : (
        <LogOut className='h-4 w-4' />
      )}

      <span>{isLoading ? 'Đang đăng xuất...' : 'Đăng xuất'}</span>
    </button>
  );
}
