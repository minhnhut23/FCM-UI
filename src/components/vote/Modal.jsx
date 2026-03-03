import { FaTimes } from 'react-icons/fa';

export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    // Lớp phủ (Overlay)
    <div
      className='bg-opacity-30 fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm'
      // Cho phép đóng modal khi click ra ngoài lớp phủ
      onClick={onClose}
    >
      {/* Khung nội dung Modal */}
      <div
        className='relative w-full max-w-md rounded-xl p-6'
        // Ngăn chặn sự kiện click lan truyền lên lớp phủ (để click vào nội dung không bị đóng modal)
        onClick={e => e.stopPropagation()}
      >
        {/* Nút đóng */}
        <button
          onClick={onClose}
          className='absolute top-4 right-4 text-gray-500 hover:text-gray-800'
        >
          <FaTimes size={20} />
        </button>

        {children}
      </div>
    </div>
  );
}
