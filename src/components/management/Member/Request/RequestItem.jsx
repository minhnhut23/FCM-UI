import { useEffect, useState } from 'react';
import {
  IoCheckmarkCircle,
  IoCloseCircle,
  IoInformationCircleOutline,
} from 'react-icons/io5';
import { clubService } from '../../../../services/clubService';
import { userService } from '../../../../services/userService';
import Avatar from '../../../common/Frame/Avatar';
import ReasonModal from './ReasonModal';

export default function RequestItem({
  request,
  clubId,
  onActionSuccess,
  isOutRequest,
}) {
  const [loading, setLoading] = useState(false);
  const [showReasonModal, setShowReasonModal] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Loading...',
    avatar: '',
    code: '',
  });

  // Lấy thông tin User chi tiết
  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const user = await userService.getUserById(request.userId);
        setUserData({
          name: user.name,
          avatar: user.avatarURL,
          code: user.code,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchInfo();
  }, [request.userId]);

  const handleAction = async actionType => {
    setLoading(true);
    try {
      if (actionType === 'accept') {
        await clubService.acceptMember(clubId, request.id);
      } else {
        await clubService.rejectMember(clubId, request.id);
      }
      onActionSuccess(request.id);
    } catch (error) {
      alert(`Thao tác thất bại: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='relative mb-4 flex items-center justify-between rounded-xl border border-gray-50 bg-white p-4 shadow-sm'>
      {/* Modal chỉ hiển thị khi click vào xem lý do */}
      <ReasonModal
        name={userData.name}
        reason={request.reason}
        isOpen={showReasonModal}
        onClose={() => setShowReasonModal(false)}
      />

      <div className='flex items-center gap-4'>
        <Avatar src={userData.avatar} onClick={() => ({})} />
        <div className='flex flex-col'>
          <p className='font-bold text-gray-800'>{userData.name}</p>
          <span className='text-xs text-gray-400'>{userData.code}</span>

          {/* Nút Xem lý do chỉ hiện nếu là Out Request */}
          {isOutRequest && (
            <button
              onClick={() => setShowReasonModal(true)}
              className='mt-1 flex items-center text-[11px] font-medium text-blue-500 hover:text-blue-700'
            >
              <IoInformationCircleOutline className='mr-1' /> Xem lý do rời
            </button>
          )}
        </div>
      </div>

      <div className='flex items-center gap-2 text-3xl'>
        <button
          onClick={() => handleAction('accept')}
          disabled={loading}
          className='text-green-500 transition-transform hover:scale-110 disabled:opacity-30'
        >
          <IoCheckmarkCircle />
        </button>

        {/* Nút từ chối thường dùng cho Join Request, hoặc tùy quy trình Out Request */}
        <button
          onClick={() => handleAction('reject')}
          disabled={loading}
          className='text-red-500 transition-transform hover:scale-110 disabled:opacity-30'
        >
          <IoCloseCircle />
        </button>
      </div>
    </div>
  );
}
