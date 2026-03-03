import { IoPersonOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router';

// Nhận thêm prop onClick từ cha
export default function ProfileButton({ className = '', onClick }) {
  const navigate = useNavigate();

  const handleClick = e => {
    // Gọi hàm đóng dropdown nếu có
    if (onClick) onClick(e);

    // Điều hướng trang
    navigate('/profile');
  };

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center justify-start gap-3 bg-white px-4 py-2.5 text-sm font-medium transition-all hover:bg-gray-100 hover:text-orange-600 active:scale-95 ${className}`}
    >
      <IoPersonOutline className='h-5 w-5' />
      <span>Profile</span>
    </button>
  );
}
