import { useEffect, useRef, useState } from 'react';
import { AiOutlineUsergroupAdd } from 'react-icons/ai';
import {
  IoAddCircleOutline,
  IoCloseCircleOutline,
  IoExitOutline,
  IoNotificationsOutline,
} from 'react-icons/io5';
import DropdownMenu from '../../../club/DropdownMenu';
import LeavePopup from '../../../club/LeavePopup';
import ListAvatar from '../../gallery/ListAvatar';
import Content from '../Frame/Content';

export default function ClubIntro({ club }) {
  // State để quản lý việc hiển thị Dropdown
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null); // Ref để tham chiếu đến menu
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  // Hàm xử lý khi click ra ngoài menu
  useEffect(() => {
    const handleClickOutside = event => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  if (!club) {
    return null;
  }
  const {
    avatarUrl,
    backgroundUrl,
    status,
    name,
    numberOfMember,
    rule,
    introduction,
  } = club;
  const joinedMenuItems = [
    {
      text: 'Manage notifications',
      icon: IoNotificationsOutline,
      onClick: () => handleAction('Manage Notifications'),
    },
    {
      text: 'Unfollow group',
      icon: IoCloseCircleOutline,
      onClick: () => handleAction('Unfollow'),
    },
    {
      text: 'Leave group',
      icon: IoExitOutline,
      onClick: () => handleAction('Leave Group'),
      className: 'text-red-500 hover:bg-red-50',
    },
  ];

  const handleAction = action => {
    console.log(`Action executed: ${action}`);
    if (action === 'Leave Group') {
      setShowLeaveModal(true); //  Mở Popup
      setIsMenuOpen(false); // Đóng Dropdown
    } else {
      // Xử lý các hành động khác (Manage, Unfollow...)
      setIsMenuOpen(false); // Đóng Dropdown cho các hành động khác
      // ... (Logic gọi API cho Unfollow/Manage)
    }
  };

  const handleLeaveConfirm = async reason => {
    console.log('Xác nhận rời nhóm. Lý do:', reason);

    try {
      // 1. Thực hiện gọi API Rời nhóm
      // await clubService.leaveClub(clubId, reason); // 2. Cập nhật UI (thông báo thành công và có thể tải lại dữ liệu CLB/chuyển hướng)

      alert(`Bạn đã rời khỏi CLB ${name} thành công.`); // **TODO:** Tải lại dữ liệu CLB hoặc chuyển hướng người dùng
      // Ví dụ: window.location.reload();
    } catch (error) {
      console.error('Lỗi khi rời CLB:', error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        'Rời CLB thất bại. Vui lòng thử lại.';
      alert(`Thao tác thất bại: ${errorMessage}`);
    } finally {
      // 3. Đóng Modal
      setShowLeaveModal(false);
    }
  };

  return (
    <div className='mb-4 px-1'>
      <img
        src={backgroundUrl}
        alt='Media'
        className='h-60 w-full rounded-t-lg object-cover'
      />
      <div className='relative rounded-b-lg px-6 py-3 shadow-md'>
        {/* Header */}
        <div className='absolute -top-8 left-6'>
          <img
            src={avatarUrl}
            alt='Avatar'
            className='h-26 w-26 rounded-full border-2 border-neutral-100'
          />
        </div>
        <div className='ml-27 flex items-center justify-between space-x-2'>
          <div className='flex flex-col'>
            <div className='flex items-center justify-between'>
              <p className='text-xl font-semibold'> {name} </p>
            </div>
            <div className='flex items-center'>
              <ListAvatar />
              <span className='ml-1 text-xs text-gray-500'>
                {numberOfMember} members
              </span>
            </div>
          </div>
          {/* Button */}
          <div className='relative flex items-center space-x-2'>
            <div>
              <button className='flex min-w-[100px] items-center gap-1.5 rounded-full bg-gray-200 px-3 py-2 text-gray-700 transition hover:bg-gray-300 hover:text-black'>
                <IoAddCircleOutline />
                Follow
              </button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className='flex min-w-[100px] items-center gap-1.5 rounded-full bg-gray-200 px-3 py-2 text-base text-gray-700 transition hover:bg-gray-300 hover:text-black'
            >
              <AiOutlineUsergroupAdd />
              Joined
              {/* Dropdown Menu chỉ hiển thị khi isMenuOpen là true */}
              {isMenuOpen && (
                <div className='absolute top-full right-0 z-10 mt-2'>
                  <DropdownMenu items={joinedMenuItems} />
                </div>
              )}
            </button>
          </div>
        </div>
        <LeavePopup
          name={name}
          show={showLeaveModal}
          onClose={() => setShowLeaveModal(false)}
          onConfirm={handleLeaveConfirm}
        />
        {/* Content */}
        <Content description={introduction} />
      </div>
    </div>
  );
}
