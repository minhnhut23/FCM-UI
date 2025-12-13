import { useEffect, useState } from 'react';
import { userService } from '../../../services/userService';

export default function QuickPostCreator() {
  const [content, setContent] = useState('');
  const [userAvatar, setUserAvatar] = useState('');
  const [userName, setUserName] = useState(''); // Giả định tên người dùng
  useEffect(() => {
    // Giả định ta có một hàm fetchUserProfile để lấy thông tin người dùng
    const fetchUserProfile = async () => {
      const data = await userService.getCurrentUser();
      setUserAvatar(data.avatarURL || '/default-avatar.png'); // Đặt avatar mặc định nếu không có
      setUserName(data.name || 'user'); // Đặt tên mặc định nếu không có
    };

    fetchUserProfile();
  }, []);
  // Hàm xử lý khi người dùng nhấn vào input (Giả định sẽ mở modal Tạo bài đăng đầy đủ)
  const handleInputClick = () => {
    console.log('Mở modal tạo bài đăng...');
    // Thường thì bạn sẽ gọi một hàm prop để mở modal ở đây, ví dụ: onOpenModal()
    alert(`Mở modal tạo bài đăng cho ${userName}`);
  };

  // Hàm xử lý cho từng action button (placeholder)
  const handleActionClick = action => {
    console.log(`Nhấn nút: ${action}`);
    alert(`Thực hiện hành động: ${action}`);
  };

  return (
    <div className='rounded-xl shadow-lg'>
      {/* Phần 1: Input Mở Modal Tạo Bài Đăng */}
      <div className='flex items-center gap-3 p-4'>
        {/* Avatar */}
        <div className='flex-shrink-0'>
          <img
            src={userAvatar}
            alt={userName}
            className='h-10 w-10 rounded-full object-cover'
            // Thêm hiệu ứng viền hồng như trong ảnh
          />
        </div>

        {/* Input Text/Button */}
        <button
          onClick={handleInputClick}
          className='flex-grow rounded-full bg-gray-100 px-4 py-2 text-left text-gray-400 transition-colors hover:bg-gray-200 focus:outline-none'
        >
          Hi {userName}, write something...
        </button>
      </div>
    </div>
  );
}
