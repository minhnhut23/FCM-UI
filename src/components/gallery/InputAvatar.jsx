import { FaCamera } from 'react-icons/fa';

export default function InputAvatar({
  label,
  currentUrl,
  inputRef,
  onFileSelect,
  uploading,
  handleClick,
}) {
  // Chỉ sử dụng class cho Avatar (ảnh tròn)
  const previewClasses = 'h-32 w-32 rounded-full';
  const placeholderIconClasses = 'h-16 w-16 text-gray-500';

  return (
    <div className='flex flex-col'>
      {/* Hidden File Input */}
      <input
        ref={inputRef}
        type='file'
        accept='image/*'
        onChange={onFileSelect}
        className='hidden'
      />

      {/* Avatar Display Area */}
      <div className='group relative flex-shrink-0'>
        {currentUrl === null || currentUrl === '' ? (
          // Placeholder khi chưa có ảnh
          <div
            className={`flex items-center justify-center border border-gray-400 bg-gray-200 ${previewClasses}`}
          >
            <FaCamera className={placeholderIconClasses} />
          </div>
        ) : (
          // Hiển thị ảnh
          <img
            src={currentUrl}
            alt={label}
            className={`border border-gray-300 object-cover ${previewClasses}`}
          />
        )}

        {/* Overlay hover để Upload */}
        <div
          onClick={() => handleClick(inputRef)} // Sử dụng handleClick và truyền inputRef
          className={`bg-opacity-50 absolute inset-0 flex cursor-pointer items-center justify-center bg-black opacity-0 transition-opacity group-hover:opacity-100 ${previewClasses}`}
        >
          <span className='text-sm font-medium text-white'>
            {uploading ? 'Uploading...' : 'Upload Image'}
          </span>
        </div>
      </div>
    </div>
  );
}
