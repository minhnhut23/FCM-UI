import { useAuth } from '../../hooks/useAuth';
import { Loader2 } from 'lucide-react';
import GoogleIcon from '../icons/GoogleIcon';

export default function LoginButton({ className = '', disabled = false }) {
  const { login, isLoading } = useAuth();

  return (
    <button
      onClick={login}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center gap-3
        w-full px-6 py-3
        bg-white hover:bg-stone-50 
        text-stone-900 text-sm font-medium
        border border-stone-300 rounded-lg shadow-sm
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        hover:shadow-md active:scale-[0.98]
        ${className}
      `}
    >
      {isLoading ? (
        <Loader2 className='w-5 h-5 animate-spin' />
      ) : (
        <GoogleIcon />
      )}

      <span>{isLoading ? 'Đang xử lý...' : 'Đăng nhập với Google'}</span>
    </button>
  );
}
