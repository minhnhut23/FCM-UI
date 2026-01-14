import { IoChevronBack } from 'react-icons/io5';
import { useNavigate } from 'react-router';

export default function BackButton() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(-1)}
      className='flex items-center text-base font-medium text-blue-600 hover:text-blue-800'
    >
      <IoChevronBack className='mr-1 h-5 w-5' />
      Back
    </button>
  );
}
