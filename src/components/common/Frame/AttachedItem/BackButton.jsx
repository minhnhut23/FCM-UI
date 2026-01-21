import { IoChevronBack } from 'react-icons/io5';
import { useNavigate } from 'react-router';

export default function BackButton() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(-1)}
      className='flex items-center gap-2 rounded-xl py-1 text-sm text-gray-700 transition-transform hover:scale-105'
    >
      <IoChevronBack className='h-4 w-4 text-gray-500' />
      Back
    </button>
  );
}
