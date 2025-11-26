import { IoPersonOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router';

export default function ProfileButton({ className = '' }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/profile')}
      className={`inline-flex justify-start gap-2 bg-stone-50 px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105 hover:bg-stone-100 hover:text-orange-500 focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:outline-none active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <IoPersonOutline className='h-4 w-4' />
      <span className='px-1'>Profile</span>
    </button>
  );
}
