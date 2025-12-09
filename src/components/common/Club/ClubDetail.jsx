import { useEffect, useRef, useState } from 'react';
import { AiOutlineUsergroupAdd } from 'react-icons/ai';
import {
  IoAddCircleOutline,
  IoCloseCircleOutline,
  IoExitOutline,
  IoNotificationsOutline,
} from 'react-icons/io5';
import { clubService } from '../../../services/clubService';
import DropdownMenu from '../../club/DropdownMenu';
import LeavePopup from '../../club/LeavePopup';
import ListAvatar from '../../gallery/ListAvatar';
import Content from '../Frame/Content';

export default function ClubIntro({ club }) {
  const {
    id: clubId,
    avatarUrl,
    backgroundUrl,
    joinedStatus, // Status tổng quát từ API: 'JOINED', 'PENDING', 'FOLLOWING', null
    followedStatus,
    name,
    numberOfMember,
    introduction,
  } = club;

  // === 1. STATE QUẢN LÝ TRẠNG THÁI QUAN HỆ ===
  const getInitialJoinStatus = () => {
    if (joinedStatus === 'JOINED' || joinedStatus === 'ACTIVE') {
      return 'ACTIVE';
    }
    // Đảm bảo PENDING được giữ lại khi reload
    if (joinedStatus === 'PENDING') {
      return 'PENDING';
    }
    return 'NONE';
  };

  const [joinStatus, setJoinStatus] = useState(getInitialJoinStatus());
  // isFollowing: TRUE nếu đã Joined/Pending (vì đã theo dõi) hoặc status là Followed
  const [isFollowing, setIsFollowing] = useState(followedStatus === 'FOLLOWED');
  const [isJoining, setIsJoining] = useState(false); // Loading state cho Join/Cancel

  // State để lưu trữ lý do rời nhóm

  const [isLeaving, setIsLeaving] = useState(false);
  // === 2. STATE QUẢN LÝ UI VÀ DROPDOWN ===
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const [showLeaveModal, setShowLeaveModal] = useState(false);

  // === 3. EFFECTS ĐỒNG BỘ UI ===
  useEffect(() => {
    if (joinStatus === 'ACTIVE') {
      setIsFollowing(true);
    }
    const handleClickOutside = event => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [joinStatus]);

  if (!club) {
    return null;
  }

  // === 4. HÀM XỬ LÝ HÀNH ĐỘNG (Sử dụng console.log/alert thay cho API thực tế) ===

  const handleJoin = async () => {
    if (isJoining) return;
    setIsJoining(true);
    try {
      await clubService.joinClub(clubId);
      console.log(`Yêu cầu tham gia CLB ${name} đã được gửi.`);
      setJoinStatus('PENDING');
      // Khi gửi yêu cầu tham gia, tự động theo dõi
      if (!isFollowing) setIsFollowing(true);
    } catch (error) {
      console.error('Lỗi Join:', error);
      alert('Tham gia thất bại. Vui lòng thử lại.');
    } finally {
      setIsJoining(false);
    }
  };

  const handleCancelClick = async () => {
    if (!window.confirm('Bạn có chắc chắn muốn hủy yêu cầu tham gia?')) return;
    if (isJoining) return;
    setIsJoining(true);
    try {
      await clubService.cancelJoinRequest(clubId);
      console.log('Đã hủy yêu cầu thành công.');
      setJoinStatus('NONE');
    } catch (error) {
      console.error('Lỗi hủy yêu cầu:', error);
      alert(`Hủy thất bại: ${error.message || 'Lỗi không xác định.'}`);
    } finally {
      setIsJoining(false);
    }
  };

  const handleLeaveConfirm = async reason => {
    if (isLeaving) return;
    setIsLeaving(true);

    // Đảm bảo clubId có sẵn từ props/destructuring
    const { id: clubId, name } = club;

    try {
      // 💡 GỌI API RỜI NHÓM
      const result = await clubService.requestLeave(clubId, reason);

      console.log(
        `Bạn đã gửi yêu cầu rời khỏi CLB ${name} thành công. Lý do: ${reason}`
      );
      console.log('API Response:', result);

      // Cập nhật trạng thái UI sau khi API thành công
      setJoinStatus('NONE');
      setIsFollowing(false);
    } catch (error) {
      const message =
        error.response?.data?.message || 'Rời CLB thất bại. Vui lòng thử lại.';
      alert(message);
    } finally {
      setShowLeaveModal(false);
      setIsLeaving(false);
    }
  };

  const handleFollow = async () => {
    try {
      await clubService.followClub(clubId);
      setIsFollowing(true);
    } catch (error) {
      /* ... */
    }
  };

  // === HÀM UNFOLLOW ĐÃ CẬP NHẬT THEO YÊU CẦU MỚI ===
  const handleUnfollow = async () => {
    // CHỈ CHẶN UNFOLLOW KHI ĐÃ LÀ THÀNH VIÊN (ACTIVE).
    // CHO PHÉP UNFOLLOW KHI Ở trạng thái NONE HOẶC PENDING.
    if (joinStatus === 'ACTIVE') {
      console.log(
        'Không thể Unfollow khi đang là thành viên. Vui lòng Rời nhóm.'
      );
      alert('Không thể Unfollow. Vui lòng Rời nhóm.');
      return;
    }

    try {
      await clubService.unfollowClub(clubId);
      setIsFollowing(false);
      // Ghi chú: Nếu Unfollow xảy ra khi đang PENDING, yêu cầu tham gia có thể
      // vẫn còn trên server. Nếu bạn muốn hủy luôn yêu cầu tham gia,
      // hãy thêm logic: if (joinStatus === 'PENDING') await handleCancelClick();
    } catch (error) {
      console.error('Lỗi Unfollow:', error);
    }
  };

  const handleAction = action => {
    if (action === 'Leave Group') {
      setShowLeaveModal(true);
    } else if (action === 'Unfollow') {
      handleUnfollow();
    }
    setIsMenuOpen(false);
  };

  // === 5. CẤU HÌNH UI CHO DROPDOWN ===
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

  // === 6. PHẦN RENDER JSX ĐÃ CẬP NHẬT THEO YÊU CẦU MỚI ===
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
          {/* Button Actions */}
          <div className='relative flex items-center space-x-2'>
            {/* ====== NÚT 1: FOLLOW / UNFOLLOW (Chỉ hiển thị khi KHÔNG phải ACTIVE) ====== */}
            {joinStatus !== 'ACTIVE' &&
              (isFollowing ? (
                <button
                  onClick={handleUnfollow}
                  className='flex min-w-[100px] items-center gap-1.5 rounded-full bg-gray-200 px-3 py-2 text-gray-700 transition hover:bg-gray-300'
                >
                  <IoCloseCircleOutline /> Followed
                </button>
              ) : (
                <button
                  onClick={handleFollow}
                  className='flex min-w-[100px] items-center gap-1.5 rounded-full bg-blue-500 px-3 py-2 text-white transition hover:bg-blue-600'
                >
                  <IoAddCircleOutline /> Follow
                </button>
              ))}
            {/* ====== NÚT 2: JOIN / PENDING / JOINED (Nút trạng thái chính) ====== */}
            {/* ... (Giữ nguyên logic JOIN/PENDING/JOINED) ... */}
            {joinStatus === 'ACTIVE' ? (
              // 2a. ĐÃ LÀ THÀNH VIÊN -> HIỂN THỊ JOINED + MENU (Màu xám)
              <button
                ref={menuRef}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className='relative flex min-w-[100px] items-center gap-1.5 rounded-full bg-gray-200 px-3 py-2 text-base font-semibold text-gray-700 transition hover:bg-gray-300 hover:text-black'
              >
                <AiOutlineUsergroupAdd /> Joined
                {isMenuOpen && (
                  <div className='absolute top-full right-0 z-10 mt-2'>
                    <DropdownMenu items={joinedMenuItems} />
                  </div>
                )}
              </button>
            ) : joinStatus === 'PENDING' ? (
              // 2b. ĐANG CHỜ DUYỆT -> HIỂN THỊ CANCEL (Màu đỏ/hồng)
              <button
                onClick={handleCancelClick}
                disabled={isJoining}
                className='flex min-w-[100px] items-center justify-center gap-1.5 rounded-full bg-red-100 px-3 py-2 text-base font-semibold text-red-600 transition hover:bg-red-200'
              >
                <IoCloseCircleOutline />
                {isJoining ? 'Cancelling...' : 'Cancel'}
              </button>
            ) : (
              // 2c. CHƯA THAM GIA (NONE) -> HIỂN THỊ JOIN (Màu xanh đậm)
              <button
                onClick={handleJoin}
                disabled={isJoining}
                className={`flex min-w-[100px] items-center gap-1.5 rounded-full px-3 py-2 text-base font-semibold transition ${isJoining ? 'cursor-not-allowed bg-gray-400 text-gray-200' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
              >
                <AiOutlineUsergroupAdd />
                {isJoining ? 'Joining...' : 'Join'}
              </button>
            )}
          </div>
        </div>
        <Content description={introduction} />
      </div>

      <LeavePopup
        name={name}
        show={showLeaveModal}
        onClose={() => setShowLeaveModal(false)}
        onConfirm={handleLeaveConfirm}
        isSubmitting={isLeaving} // 💡 THÊM PROP MỚI
      />
    </div>
  );
}
