import { IoLogOutOutline, IoReload } from 'react-icons/io5';

import { useAuth } from '../../hooks/useAuth';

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
      className={`inline-flex items-center justify-start gap-2 bg-stone-50 px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105 hover:bg-stone-100 hover:text-orange-500 focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:outline-none active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className} `}
    >
      {isLoading ? (
        <IoReload className='h-4 w-4 animate-spin' />
      ) : (
        <IoLogOutOutline className='h-4 w-4' />
      )}

      <span className='px-1'>{isLoading ? 'Logging out...' : 'Logout'}</span>
    </button>
  );
}
