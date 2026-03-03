import { useState } from 'react';

export default function ReasonPopup({
  show,
  onClose,
  onConfirm,
  isSubmitting,
  title = 'Confirm Action',
  description = 'Please provide a reason below.',
  placeholder = 'Enter reason here...',
  confirmText = 'Confirm',
  confirmColor = 'bg-red-600',
}) {
  const [reason, setReason] = useState('');

  // Nếu không có lệnh hiện popup thì không render gì cả
  if (!show) return null;

  const handleConfirm = () => {
    // Ràng buộc không cho phép để trống lý do
    if (!reason.trim()) {
      alert('Please enter a reason before confirming.');
      return;
    }
    onConfirm(reason);
  };

  return (
    // Lớp phủ mờ nền tối nhẹ
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4 backdrop-blur-sm'>
      {/* Nội dung Modal */}
      <div className='w-full max-w-md rounded-[32px] border border-gray-50 bg-white p-8 shadow-2xl'>
        <h3 className='mb-3 text-2xl font-black tracking-tight text-gray-900'>
          {title}
        </h3>

        <p className='mb-5 leading-relaxed text-gray-600'>{description}</p>

        <div className='mb-6'>
          <label
            htmlFor='reason'
            className='mb-2 block text-sm font-bold text-gray-700'
          >
            Reason:
          </label>
          <textarea
            id='reason'
            rows={4}
            value={reason}
            onChange={e => setReason(e.target.value)}
            placeholder={placeholder}
            className='w-full rounded-2xl border border-gray-100 bg-gray-50/50 p-4 text-sm transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10 focus:outline-none'
          />
        </div>

        {/* Cụm nút bấm */}
        <div className='flex justify-end space-x-3'>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className='rounded-xl bg-gray-100 px-6 py-2.5 text-sm font-bold text-gray-600 transition hover:bg-gray-200 disabled:opacity-50'
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={isSubmitting}
            className={`rounded-xl ${confirmColor} px-6 py-2.5 text-sm font-bold text-white shadow-lg transition hover:opacity-90 active:scale-95 disabled:opacity-50`}
          >
            {isSubmitting ? 'Processing...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
