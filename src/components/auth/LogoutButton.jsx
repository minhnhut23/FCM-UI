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
      className={`
        inline-flex items-center justify-center gap-2
        px-4 py-2
        bg-stone-50 hover:bg-stone-100 
        text-orange-500 text-sm font-medium
        border border-red-200 rounded-lg
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        hover:shadow-sm active:scale-[0.98]
        ${className}
      `}
    >
      {isLoading ? (
        <Loader2 className='w-4 h-4 animate-spin' />
      ) : (
        <LogOut className='w-4 h-4' />
      )}

      <span>{isLoading ? 'Đang đăng xuất...' : 'Đăng xuất'}</span>
    </button>
  );
}
