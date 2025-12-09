import { useState } from 'react';

export default function LeavePopup({
  name,
  show,
  onClose,
  onConfirm,
  isSubmitting,
}) {
  const [reason, setReason] = useState('');
  const [isLeaving, setIsLeaving] = useState(false);
  // Nếu modal không được hiển thị, return null
  if (!show) {
    return null;
  }

  const handleConfirm = () => {
    onConfirm(reason);
  };

  return (
    // Overlay (Lớp phủ mờ)
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-sm'>
      {/* Modal Content */}
      <div className='w-full max-w-md rounded-lg bg-white p-6 shadow-2xl'>
        <h3 className='mb-4 text-xl font-bold'>Leave group?</h3>

        <p className='mb-4 text-gray-700'>
          Do you want to leave {name}? We want to know your reason for
          improvement.
        </p>

        {/* Ô nhập Lý do */}
        <div className='mb-4'>
          <label
            htmlFor='reason'
            className='mb-1 block text-sm font-medium text-gray-700'
          >
            Reason (Optional):
          </label>
          <textarea
            id='reason'
            value={reason}
            onChange={e => setReason(e.target.value)}
            placeholder='Ví dụ: Không có thời gian tham gia hoạt động...'
            className='w-full rounded-md border border-gray-300 p-2 focus:border-red-500 focus:ring-red-500'
          />
        </div>

        {/* Các nút hành động */}
        <div className='flex justify-end space-x-3'>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className='rounded-full bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-300'
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={isSubmitting}
            className='rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700'
          >
            {isSubmitting ? 'Leaving...' : 'Leave group'}
          </button>
        </div>
      </div>
    </div>
  );
}
