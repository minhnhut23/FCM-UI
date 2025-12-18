import { useState } from 'react';
import { clubService } from '../../services/clubService';
<<<<<<< HEAD
import Content from '../common/Frame/AttachedItem/Content';
import ListAvatar from '../gallery/ListAvatar';
=======
import Content from '../common/Content';
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa

export default function LandingExplore({ club, onClubClick }) {
  // Destructuring các thuộc tính cần thiết từ club
  const {
    id: clubId,
    avatarUrl,
    name,
    numberOfMember,
    introduction,
    joinedStatus, // Trạng thái tham gia ban đầu của người dùng
  } = club;

  const [isJoining, setIsJoining] = useState(false); // Trạng thái đang gửi yêu cầu tham gia
  const [joinStatus, setJoinStatus] = useState(joinedStatus); // Hàm xử lý khi nhấn nút Tham gia

  const handleJoinClick = async e => {
    e.stopPropagation();
    if (joinStatus !== 'NONE' || isJoining) return;

    setIsJoining(true);
    try {
      await clubService.joinClub(clubId);
      alert(
        `Join request for ${name} has been sent. Please wait for approval.`
      );
      setJoinStatus('PENDING');
    } catch (error) {
      console.error('Error joining club:', error);
      alert(`Failed to join: ${error.message || 'Unknown error.'}`);
    } finally {
      setIsJoining(false);
    }
  };
  // Hàm xử lý khi nhấn nút Hủy yêu cầu tham gia
  const handleCancelClick = async e => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to cancel the join request?'))
      return;
    setIsJoining(true);
    try {
      await clubService.cancelJoinRequest(clubId);
      alert('Request cancelled successfully.');
      setJoinStatus('NONE');
    } catch (error) {
      console.error('Error cancelling request:', error);
      alert(`Failed to cancel: ${error.message || 'Unknown error.'}`);
    } finally {
      setIsJoining(false);
    }
  };
  // Logic hiển thị nút hành động Tham gia/Hủy/Thành viên

  const getActionButton = () => {
    // Logic này dựa trên joinStatus (state) đã đúng
    let text, bgColor, hoverColor, key;
    let isDisabled = isJoining;

    if (joinStatus === 'PENDING') {
      text = isJoining ? 'Cancelling...' : 'Cancel';
      bgColor = 'bg-red-100 text-red-600';
      hoverColor = 'hover:bg-red-200';
      key = 'pending-btn';
    } else if (joinStatus === 'ACTIVE') {
      text = 'Joined';
      bgColor = 'bg-green-500 text-white';
      hoverColor = 'cursor-default';
      key = 'active-btn';
      isDisabled = true;
    } else {
      // NONE
      text = isJoining ? 'Đang gửi...' : 'Join';
      bgColor = 'bg-blue-600 text-white';
      hoverColor = 'hover:bg-blue-700';
      key = 'join-btn';
    }

    const baseClasses = `min-w-[100px] rounded-full px-3 py-1.5 text-sm font-medium transition ${bgColor} ${hoverColor}`;
    const disabledClasses =
      isDisabled && joinStatus !== 'ACTIVE'
        ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
        : '';

    return (
      <button
        key={key}
        onClick={joinStatus === 'NONE' ? handleJoinClick : handleCancelClick}
        disabled={isDisabled}
        className={`${baseClasses} ${disabledClasses}`}
      >
        {text}
      </button>
    );
  }; // Kiểm tra dữ liệu an toàn trước khi destructure (Để tránh lỗi nếu 'club' là null)
  if (!club) {
    return null;
  }
  // === UI Component ===
  return (
    <div
      className='mb-4 cursor-pointer rounded-xl bg-white transition duration-200 ease-in-out hover:shadow-lg'
      onClick={() => onClubClick(clubId)}
    >
      <div className='p-5'>
        {/* CONTAINER CHUNG (Flexbox) */}
        <div className='flex items-start justify-between'>
          {/* LEFT: AVATAR, TÊN, SỐ TV, GIỚI THIỆU */}
          <div className='flex flex-grow'>
            {/* KHỐI AVATAR VÀ NỘI DUNG (Căn ngang) */}
            <div className='flex flex-grow items-start space-x-4'>
              {/* Avatar: Vuông to (h-20 w-20) */}
              <img
                src={avatarUrl || 'https://i.pravatar.cc/80'}
                alt='Avatar'
                className='h-20 w-20 flex-shrink-0 rounded-lg border border-gray-200 object-cover shadow-md'
              />
              {/* Container Nội dung chính (Tên, Số thành viên, Giới thiệu) */}
              <div className='flex min-w-0 flex-1 flex-col'>
                {/* HÀNG TRÊN: Tên CLB và Nút Follow (Căn ngang) */}
                <div className='flex items-start'>
                  {/* Tên CLB & Số lượng thành viên */}
                  <div className='flex min-w-0 flex-col pr-4'>
                    <div className='flex items-center'>
                      <p className='mr-2 truncate text-xl leading-snug font-bold text-gray-900 transition hover:text-blue-600'>
                        {name}
                      </p>

                      {/* NÚT FOLLOW ĐẶT NGANG HÀNG VỚI TÊN CLB */}
                      <button className='flex-shrink-0 px-1 py-1 text-sm font-medium text-blue-600 underline transition hover:text-blue-700'>
                        Follow
                      </button>
                    </div>

                    <div className='flex items-center'>
                      <ListAvatar />
                      {/* Số lượng thành viên */}
                      <span className='mt-0.5 text-sm text-gray-500'>
                        {numberOfMember || 0} thành viên
                      </span>
                    </div>
                  </div>
                </div>
                {/* Nội dung Giới thiệu */}
                <div className='mt-2'>
                  <Content description={introduction} />
                </div>
              </div>
            </div>
          </div>
          {/* RIGHT: NÚT THAM GIA (ACTION): Căn giữa theo chiều dọc */}
          <div className='ml-4 flex flex-shrink-0 flex-col items-center justify-center self-center'>
            {getActionButton()}
          </div>
        </div>
      </div>
    </div>
  );
}
