import { useState } from 'react';
import { IoCheckmarkCircle, IoInformationCircleOutline } from 'react-icons/io5';
import { clubService } from '../../../../services/clubService';
import ReasonModal from './ReasonModal';

export default function OutItem({ request, clubId, onActionSuccess }) {
  const [loading, setLoading] = useState(false);
  // State để quản lý việc hiển thị modal/popup lý do
  const [showReasonModal, setShowReasonModal] = useState(false);
  const handleAction = async actionType => {
    setLoading(true);
    try {
      if (actionType === 'accept') {
        await clubService.acceptMember(clubId, request.id);
      } else {
        await clubService.rejectMember(clubId, request.id);
      }
      alert(
        `Đã ${actionType === 'accept' ? 'chấp nhận' : 'từ chối'} ${request.name}.`
      );
      onActionSuccess(request.id); // Cập nhật danh sách
    } catch (error) {
      console.error(`Lỗi ${actionType}:`, error);
      // clubService nên ném ra lỗi có chứa thông điệp từ server (error.message)
      alert(`Thao tác thất bại: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='relative mb-3 flex justify-between rounded-b-lg px-3 py-3 shadow-md'>
      <ReasonModal
        name={request.name}
        reason={request.reason}
        isOpen={showReasonModal}
        onClose={() => setShowReasonModal(false)}
      />
      <div className='flex items-center'>
        <img
          src={request.avatar}
          alt='Avatar'
          className='h-18 w-18 rounded-full border-2 border-neutral-100'
        />
        <div className='flex grow flex-col px-5'>
          <p className='text-md font-semibold'>{request.name}</p>
          <span className='ml-1 text-xs text-gray-500'>{request.code}</span>
        </div>
      </div>
      {/* Reason */}
      <button
        onClick={() => setShowReasonModal(true)}
        className='mt-1 flex w-fit items-center text-xs text-blue-600 hover:text-blue-800 disabled:opacity-50'
        disabled={loading}
      >
        <IoInformationCircleOutline className='mr-1 h-4 w-4' />
        Xem Lý do Rời
      </button>
      {/* Actions */}
      <div className='flex space-x-3 text-2xl'>
        <button
          onClick={() => handleAction('accept')}
          disabled={loading}
          className='text-green-500 transition hover:text-green-600 disabled:text-gray-400'
          title='Accept'
        >
          <IoCheckmarkCircle />
        </button>
      </div>
    </div>
  );
}
