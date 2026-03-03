import { useEffect, useState } from 'react';
import { IoPerson } from 'react-icons/io5';
import { useParams } from 'react-router';
import { userService } from '../../../services/userService';
import CreatePostModal from '../../post/CreatePostModal';

export default function QuickPostCreator({ onPostCreated }) {
  const [userAvatar, setUserAvatar] = useState(null);
  const [userName, setUserName] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { id } = useParams();

  // Lấy thông tin người dùng khi component mount
  useEffect(() => {
    // Giả định ta có một hàm fetchUserProfile để lấy thông tin người dùng
    const fetchUserProfile = async () => {
      const data = await userService.getCurrentUser();
    };

    fetchUserProfile();
  }, []);
  // Hàm xử lý khi người dùng nhấn vào input
  const handleInputClick = () => {
    handleOpenModal();
  };
  // Hàm mở modal (Được gọi khi click vào input hoặc các nút hành động)
  const handleOpenModal = (initialAction = null) => {
    console.log(`Open modal. Initial action: ${initialAction}`);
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
            {userAvatar ? (
              <img
                src={userAvatar}
                alt='Avatar'
                className='h-12 w-12 rounded-full border object-cover'
              />
            ) : (
              <IoPerson className='mt-1 h-7 w-7 translate-y-1 text-gray-600' />
            )}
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
          onSuccess={newPostFromServer => {
            handleCloseModal();
            if (onPostCreated) onPostCreated(newPostFromServer);
          }}
        />
      </div>
    </div>
  );
}
