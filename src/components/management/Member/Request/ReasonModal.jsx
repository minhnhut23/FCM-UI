export default function ReasonModal({ name, reason, isOpen, onClose }) {
  if (!isOpen) return null;

  // Dùng fixed/inset-0 để tạo lớp phủ toàn màn hình
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-sm'>
      <div className='animate-fade-in w-full max-w-md rounded-lg bg-white p-6 shadow-2xl'>
        <h3 className='mb-2 text-xl font-bold text-gray-800'>
          Reason leave of {name}
        </h3>
        <p className='mb-4 text-sm text-gray-500'>
          This request needs to be reviewed by the manager.
        </p>

        <div className='max-h-60 overflow-y-auto border-t pt-3'>
          <p className='whitespace-pre-wrap text-gray-700'>
            {/* Hiển thị lý do rời */}
            {reason || 'Không có lý do cụ thể được cung cấp.'}
          </p>
        </div>

        <div className='mt-5 flex justify-end'>
          <button
            onClick={onClose}
            className='rounded-md bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600'
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
