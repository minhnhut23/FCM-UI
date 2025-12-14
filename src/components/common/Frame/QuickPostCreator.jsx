import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { userService } from '../../../services/userService';
import CreatePostModal from '../../post/CreatePostModal';

export default function QuickPostCreator() {
  const [userAvatar, setUserAvatar] = useState(null);
  const [userName, setUserName] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { id } = useParams();

  // Lấy thông tin người dùng khi component mount
  useEffect(() => {
    // Giả định ta có một hàm fetchUserProfile để lấy thông tin người dùng
    const fetchUserProfile = async () => {
      const data = await userService.getCurrentUser();
      setUserAvatar(data.avatarURL || '/default-avatar.png'); // Đặt avatar mặc định nếu không có
      setUserName(data.name || 'user'); // Đặt tên mặc định nếu không có
    };

    fetchUserProfile();
  }, []);
  // Hàm xử lý khi người dùng nhấn vào input
  const handleInputClick = () => {
    handleOpenModal();
  };
  // Hàm mở modal (Được gọi khi click vào input hoặc các nút hành động)
  const handleOpenModal = (initialAction = null) => {
    console.log(`Mở modal. Hành động ban đầu: ${initialAction}`);
    setIsModalOpen(true);
  };

  // Hàm đóng modal (Được truyền vào modal)
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div className='p-1'>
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
        {/* Component Modal được render ở đây */}
        <CreatePostModal
          isOpen={isModalOpen} // ✅ State kiểm soát hiển thị
          onClose={handleCloseModal} // ✅ Hàm đóng modal
          clubId={id}
        />
      </div>
    </div>
  );
}
