import { useState } from 'react';
import { clubService } from '../../services/clubService';
import Content from '../common/Frame/Content';

export default function LandingExplore({ club, onClubClick }) {
  const {
    id: clubId,
    avtUrl,
    backgroundUrl,
    status,
    name,
    numberOfMember,
    rule,
    introduction,
  } = club;
  // Khởi tạo tạm thời là 'NOT_JOINED'
  const [isJoining, setIsJoining] = useState(false);
  // Thay thế 'NOT_JOINED' bằng club.currentUserStatus nếu API cung cấp
  const [joinStatus, setJoinStatus] = useState('NOT_JOINED');

  // Hàm xử lý khi nhấn nút Tham gia
  const handleJoinClick = async () => {
    if (joinStatus !== 'NOT_JOINED' || isJoining) return;

    setIsJoining(true);
    try {
      await clubService.joinClub(clubId);

      // Cập nhật UI thành 'PENDING'
      alert(`Yêu cầu tham gia CLB ${name} đã được gửi. Vui lòng chờ duyệt.`);
      setJoinStatus('PENDING');
    } catch (error) {
      console.error('Lỗi tham gia CLB:', error);
      alert(`Tham gia thất bại: ${error.message || 'Lỗi không xác định.'}`);
    } finally {
      setIsJoining(false);
    }
  };

  // Hàm xử lý khi nhấn nút Hủy yêu cầu
  const handleCancelClick = async () => {
    if (!window.confirm('Bạn có chắc chắn muốn hủy yêu cầu tham gia?')) return;
    setIsJoining(true);
    try {
      await clubService.cancelJoinRequest(clubId);
      alert('Đã hủy yêu cầu thành công.');
      setJoinStatus('NOT_JOINED');
    } catch (error) {
      console.error('Lỗi hủy yêu cầu:', error);
      alert(`Hủy thất bại: ${error.message || 'Lỗi không xác định.'}`);
    } finally {
      setIsJoining(false);
    }
  };
  // Logic hiển thị nút hành động
  const getActionButton = () => {
    if (joinStatus === 'PENDING') {
      return (
        <button
          onClick={handleCancelClick} // Cho phép hủy yêu cầu
          disabled={isJoining}
          className='min-w-[100px] rounded-full bg-red-500 px-3 py-2 text-base text-white transition hover:bg-red-600 disabled:bg-gray-400'
        >
          {isJoining ? 'Đang hủy...' : 'Hủy Yêu cầu'}{' '}
        </button>
      );
    }
    if (joinStatus === 'ACTIVE') {
      return (
        <button
          className='min-w-[100px] cursor-default rounded-full bg-green-500 px-3 py-2 text-base text-white'
          disabled
        >
          Thành viên{' '}
        </button>
      );
    }

    // Trường hợp mặc định: NOT_JOINED
    return (
      <button
        onClick={handleJoinClick} // Gọi API Tham gia
        disabled={isJoining}
        className='min-w-[100px] rounded-full bg-gray-200 px-3 py-2 text-base text-gray-700 transition hover:bg-gray-300 hover:text-black'
      >
        {isJoining ? 'Requested' : 'Join'}
      </button>
    );
  };
  return (
    <div
      className='mb-3 size-full cursor-pointer transition-shadow duration-200 hover:shadow-lg'
      onClick={() => onClubClick(clubId)}
    >
      <div className='rounded-lg p-6 shadow-md'>
        <div className='flex justify-between'>
          <div>
            {/* Header */}
            <div className='flex items-start space-x-3'>
              <img
                src={avtUrl || 'https://i.pravatar.cc/48'}
                alt='Avatar'
                className='h-12 w-12 rounded-full border'
              />
              <div className='flex-1'>
                <div className='flex items-center justify-between'>
                  <p className='font-semibold'>
                    {name}
                    <span className='font-normal text-gray-600'>• {name}</span>
                  </p>
                </div>
                <p className='text-xs text-gray-500'>
                  {numberOfMember} members
                </p>
              </div>
            </div>

            {/* Content */}
            <Content description={introduction} />
          </div>
          {/* Action */}
          <div className='flex flex-col items-center justify-around gap-3'>
            <button className='min-w-[100px] rounded-full bg-gray-200 px-3 py-2 text-base text-gray-700 transition hover:bg-gray-300 hover:text-black'>
              Follow
            </button>
            {getActionButton()}
          </div>
        </div>
      </div>
    </div>
  );
}
