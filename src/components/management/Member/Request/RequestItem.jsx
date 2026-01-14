import { useState } from 'react';
import { IoCheckmarkCircle, IoCloseCircle, IoPerson } from 'react-icons/io5';
import { clubService } from '../../../../services/clubService';

export default function RequestItem({ request, clubId, onActionSuccess }) {
  const [loading, setLoading] = useState(false);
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
    <div className='relative mb-3 flex items-center justify-between rounded-b-lg px-3 py-3 shadow-md'>
      <div className='flex items-center'>
        <div className='flex items-center'>
          {request.avatar ? (
            <img
              src={request.avatar}
              alt='Avatar'
              className='h-18 w-18 rounded-full border-2 border-neutral-100'
            />
          ) : (
            <div className='flex h-18 w-18 items-center justify-center rounded-full border-2 border-neutral-100 bg-gray-100 text-gray-400'>
              <IoPerson className='h-10 w-10' />
            </div>
          )}
          <div className='flex grow flex-col px-5'>
            <p className='text-md font-semibold'>{request.name}</p>
            <span className='ml-1 text-xs text-gray-500'>{request.code}</span>
          </div>
        </div>
        <div className='flex grow flex-col px-5'>
          <p className='text-md font-semibold'>{request.name}</p>
          <span className='ml-1 text-xs text-gray-500'>{request.code}</span>
        </div>
      </div>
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
        <button
          onClick={() => handleAction('reject')}
          disabled={loading}
          className='text-red-500 transition hover:text-red-600 disabled:text-gray-400'
          title='Reject'
        >
          <IoCloseCircle />
        </button>
      </div>
    </div>
  );
}
