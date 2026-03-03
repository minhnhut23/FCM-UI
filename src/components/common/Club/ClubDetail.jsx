import { useEffect, useRef, useState } from 'react';
import { AiOutlineUsergroupAdd } from 'react-icons/ai';
import {
  IoAddCircleOutline,
  IoCameraOutline,
  IoCloseCircleOutline,
  IoExitOutline,
} from 'react-icons/io5';
import { useClubPermission } from '../../../hooks/useClubPermission';
import { clubService } from '../../../services/clubService';
import DropdownMenu from '../../club/DropdownMenu';
import ReasonPopup from '../../club/ReasonPopup';
import ListAvatar from '../../gallery/ListAvatar';
import Content from '../Frame/AttachedItem/Content';

export default function ClubDetail({ club }) {
  const {
    id: clubId,
    avatarUrl,
    backgroundUrl,
    joinedStatus,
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
    if (joinedStatus === 'PENDING') {
      return 'PENDING';
    }
    //  Xử lý trạng thái LEAVE_PENDING khi reload
    if (joinedStatus === 'LEAVE_PENDING') {
      return 'LEAVE_PENDING';
    }
    return 'NONE';
  };

  const [joinStatus, setJoinStatus] = useState(getInitialJoinStatus());
  const [isFollowing, setIsFollowing] = useState(followedStatus === 'FOLLOWED');
  const [isJoining, setIsJoining] = useState(false); // Loading state cho Join/Cancel

  // 💡 Dùng để quản lý trạng thái đang gửi yêu cầu Rời/Hủy Rời nhóm
  const [isLeaveProcessing, setIsLeaveProcessing] = useState(false);
  // === 2. STATE QUẢN LÝ UI VÀ DROPDOWN ===
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  // 1. Kiểm tra quyền từ Hook
  const { isPresident, loading: permissionLoading } = useClubPermission(clubId);
  const bgInputRef = useRef(null);
  const [currentBg, setCurrentBg] = useState(backgroundUrl);
  const [isUpdatingBg, setIsUpdatingBg] = useState(false);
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

  // === 4. HÀM XỬ LÝ HÀNH ĐỘNG ===

  // --- Join/Cancel Join ---
  const handleJoin = async () => {
    if (isJoining) return;
    setIsJoining(true);
    try {
      await clubService.joinClub(clubId);
      console.log(`Join request for ${name} club has been sent.`);
      setJoinStatus('PENDING');
      if (!isFollowing) setIsFollowing(true);
    } catch (error) {
      console.error('Join Error:', error);
      alert('Joining failed. Please try again.');
    } finally {
      setIsJoining(false);
    }
  };

  const handleCancelClick = async () => {
    if (!window.confirm('Are you sure you want to cancel the join request?'))
      return;
    if (isJoining) return;
    setIsJoining(true);
    try {
      await clubService.cancelJoinRequest(clubId);
      console.log('Join request cancelled successfully.');
      setJoinStatus('NONE');
    } catch (error) {
      console.error('Error cancelling join request:', error);
      alert(
        `Join request cancellation failed: ${error.message || 'Error unknown.'}`
      );
    } finally {
      setIsJoining(false);
    }
  };

  // --- Leave/Cancel Leave ---
  const handleLeaveConfirm = async reason => {
    if (isLeaveProcessing) return;
    setIsLeaveProcessing(true);

    const { id: clubId, name } = club;

    try {
      // GỌI API RỜI NHÓM
      await clubService.requestLeave(clubId, reason);

      console.log(
        `You have successfully sent a leave request for club ${name}. Reason: ${reason}`
      );

      // Cập nhật trạng thái UI thành CHỜ DUYỆT RỜI NHÓM
      setJoinStatus('LEAVE_PENDING');
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Leaving CLB failed. Please try again.';

      alert(message);
    } finally {
      setShowLeaveModal(false);
      setIsLeaveProcessing(false);
    }
  };

  // Hủy yêu cầu Rời nhóm
  const handleCancelLeave = async () => {
    if (!window.confirm('Are you sure you want to cancel the leave request?'))
      return;
    if (isLeaveProcessing) return;
    setIsLeaveProcessing(true);

    try {
      // GỌI API HỦY YÊU CẦU RỜI NHÓM
      await clubService.cancelLeaveRequest(clubId);

      console.log('Leave request cancelled successfully.');

      // Quay trở lại trạng thái thành viên bình thường
      setJoinStatus('ACTIVE');
    } catch (error) {
      console.error('Error cancelling leave request:', error);
      alert(
        `Cancel leave request failed: ${error.message || 'Unknown error.'}`
      );
    } finally {
      setIsLeaveProcessing(false);
    }
  };

  // --- Follow/Unfollow ---
  const handleFollow = async () => {
    try {
      await clubService.followClub(clubId);
      setIsFollowing(true);
    } catch (error) {
      /* ... */
    }
  };

  const handleUnfollow = async () => {
    // Chặn Unfollow khi đang ACTIVE hoặc LEAVE_PENDING
    if (joinStatus === 'ACTIVE' || joinStatus === 'LEAVE_PENDING') {
      console.log(
        'Cannot unfollow while being an active member or having a pending leave request.'
      );
      alert(
        'Cannot unfollow while being an active member or having a pending leave request.'
      );
      return;
    }

    try {
      await clubService.unfollowClub(clubId);
      setIsFollowing(false);
    } catch (error) {
      console.error('Lỗi Unfollow:', error);
    }
  };

  const handleAction = action => {
    if (action === 'Leave Club') {
      setShowLeaveModal(true);
    } else if (action === 'Unfollow') {
      handleUnfollow();
    }
    setIsMenuOpen(false);
  };

  // === 5. CẤU HÌNH UI CHO DROPDOWN ===
  const joinedMenuItems = [
    {
      text: 'Leave club',
      icon: IoExitOutline,
      onClick: () => handleAction('Leave Club'),
      className: 'text-red-500 hover:bg-red-50',
    },
  ];
  // Hàm xử lý thay đổi ảnh cho president
  const handleBackgroundChange = async e => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('background', file);

    setIsUpdatingBg(true);
    try {
      // Gọi service update background
      await clubService.updateBackground(clubId, formData);

      // Cập nhật giao diện tạm thời
      const previewUrl = URL.createObjectURL(file);
      setCurrentBg(previewUrl);
      alert('Update successful!');
    } catch (error) {
      console.error('Lỗi khi cập nhật ảnh bìa:', error);
      alert('Update failed.');
    } finally {
      setIsUpdatingBg(false);
    }
  };
  // === 6. PHẦN RENDER JSX ĐÃ CẬP NHẬT TRẠNG THÁI LEAVE_PENDING ===
  return (
    <div className='mb-4 px-1'>
      {/* PHẦN ẢNH BÌA (BACKGROUND) */}
      <div
        className={`group relative h-60 w-full overflow-hidden rounded-t-lg bg-gray-200 ${isPresident ? 'cursor-pointer' : ''}`}
        onClick={() =>
          isPresident && !isUpdatingBg && bgInputRef.current.click()
        }
      >
        {currentBg ? (
          <img
            src={currentBg}
            alt='Media'
            className={`h-full w-full object-cover transition duration-300 ${isPresident ? 'group-hover:brightness-75' : ''}`}
          />
        ) : (
          <div className='h-full w-full bg-gray-200' />
        )}

        {/* Lớp phủ Camera chỉ hiện khi là President và Hover */}
        {isPresident && !permissionLoading && (
          <div className='absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition group-hover:opacity-100'>
            <div className='flex flex-col items-center text-white'>
              <IoCameraOutline size={32} />
              <p className='text-sm font-medium'>Thay đổi ảnh bìa</p>
            </div>
          </div>
        )}

        {/* Loading khi đang upload */}
        {isUpdatingBg && (
          <div className='absolute inset-0 flex items-center justify-center bg-black/40 text-white'>
            <div className='h-8 w-8 animate-spin rounded-full border-4 border-white border-t-transparent'></div>
          </div>
        )}

        {/* Input file ẩn */}
        <input
          type='file'
          ref={bgInputRef}
          className='hidden'
          accept='image/*'
          onChange={handleBackgroundChange}
        />
      </div>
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
              <ListAvatar clubId={clubId} />
              <span className='ml-1 text-xs text-gray-500'>
                {numberOfMember} members
              </span>
            </div>
          </div>
          {/* Button Actions */}
          <div className='relative flex items-center space-x-2'>
            {/* ====== NÚT 1: FOLLOW / UNFOLLOW (Chỉ hiển thị khi KHÔNG phải ACTIVE/LEAVE_PENDING) ====== */}
            {joinStatus !== 'ACTIVE' &&
              joinStatus !== 'LEAVE_PENDING' &&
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
            {/* ====== NÚT 2: JOIN / PENDING / LEAVE_PENDING / JOINED (Nút trạng thái chính) ====== */}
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
            ) : joinStatus === 'LEAVE_PENDING' ? (
              // 2b. ĐANG CHỜ RỜI NHÓM -> HIỂN THỊ CANCEL LEAVE (Màu đỏ/hồng)
              <button
                onClick={handleCancelLeave}
                disabled={isLeaveProcessing}
                className='flex min-w-[100px] items-center justify-center gap-1.5 rounded-full bg-red-100 px-3 py-2 text-base font-semibold text-red-600 transition hover:bg-red-200'
              >
                <IoCloseCircleOutline />
                {isLeaveProcessing ? 'Processing...' : 'Cancel Leave'}
              </button>
            ) : joinStatus === 'PENDING' ? (
              // 2c. ĐANG CHỜ DUYỆT THAM GIA -> HIỂN THỊ CANCEL (Màu đỏ/hồng)
              <button
                onClick={handleCancelClick}
                disabled={isJoining}
                className='flex min-w-[100px] items-center justify-center gap-1.5 rounded-full bg-red-100 px-3 py-2 text-base font-semibold text-red-600 transition hover:bg-red-200'
              >
                <IoCloseCircleOutline />
                {isJoining ? 'Cancelling...' : 'Cancel Request'}
              </button>
            ) : (
              // 2d. CHƯA THAM GIA (NONE) -> HIỂN THỊ JOIN (Màu xanh đậm)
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

      <ReasonPopup
        show={showLeaveModal}
        onClose={() => setShowLeaveModal(false)}
        onConfirm={handleLeaveConfirm}
        isSubmitting={isLeaveProcessing}
        // Leave Group
        title={`Leave ${name}`}
        description="We're sorry to see you go. Please let us know why you are leaving the group so we can improve."
        placeholder="Ex: I don't have enough time, the content is not relevant..."
        confirmText='Leave Club'
        confirmColor='bg-red-600'
      />
    </div>
  );
}
