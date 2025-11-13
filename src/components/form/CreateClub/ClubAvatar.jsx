import { UploadCloud } from 'lucide-react';
// KHÔNG cần useCallback, useRef ở đây nữa vì chúng được truyền từ component cha

export default function ClubAvatar({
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

  // Class cho container (Layout ngang, border, shadow)
  const wrapperClasses = 'flex w-full items-center gap-6 rounded-lg p-4 ';

  return (
    <div className='flex w-full flex-col'>
      <div className={wrapperClasses}>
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
          {currentUrl === '' ? (
            // Placeholder khi chưa có ảnh
            <div
              className={`flex items-center justify-center border border-dashed border-gray-400 bg-gray-200 ${previewClasses}`}
            >
              <UploadCloud className={placeholderIconClasses} />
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
            onClick={() => handleClick(inputRef)} // ✅ Sử dụng handleClick và truyền inputRef
            className={`bg-opacity-50 absolute inset-0 flex cursor-pointer items-center justify-center bg-black opacity-0 transition-opacity group-hover:opacity-100 ${previewClasses}`}
          >
            <span className='text-sm font-medium text-white'>
              {uploading ? 'Uploading...' : 'Upload Image'}
            </span>
          </div>
        </div>

        {/* Thông tin mặc định của Trưởng CLB */}
        <div>
          <h2 className='text-lg font-semibold text-gray-700'>
            Tên sinh viên{' '}
            <span className='font-light text-blue-600'>• President</span>
          </h2>
          <p className='text-sm text-gray-500'>CE000000</p>
        </div>
      </div>
    </div>
  );
}
