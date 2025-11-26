import { IoReload } from 'react-icons/io5';
import { useAuth } from '../../hooks/useAuth';
import GoogleIcon from '../icons/GoogleIcon';

export default function LoginButton({ className = '', disabled = false }) {
  const { login, isLoading } = useAuth();

  return (
    <button
      onClick={login}
      disabled={disabled || isLoading}
      className={`inline-flex w-full items-center justify-center gap-3 rounded-lg border border-stone-300 bg-white px-6 py-3 text-sm font-medium text-stone-900 shadow-sm transition-all duration-200 hover:bg-stone-50 hover:shadow-md focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:outline-none active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className} `}
    >
      {isLoading ? (
        <IoReload className='h-5 w-5 animate-spin' />
      ) : (
        <GoogleIcon />
      )}
      <span>{isLoading ? 'Processing...' : 'Sign in with Google'}</span>
    </button>
  );
}
