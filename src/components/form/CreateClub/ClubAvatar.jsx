import { UploadCloud } from 'lucide-react';
import { useCallback, useRef } from 'react';

export default function ClubAvatar({ avatarUrl, uploading, onFileSelect }) {
  const fileInputRef = useRef(null);

  // Xử lý click để kích hoạt input file
  const handleClick = useCallback(() => {
    fileInputRef.current.click();
  }, []);

  return (
    <div className='mb-8 flex items-center gap-6 rounded-lg border bg-gray-50 p-4 shadow-sm'>
      {/* Vùng Upload Avatar */}
      <input
        ref={fileInputRef}
        type='file'
        accept='image/*'
        onChange={onFileSelect}
        className='hidden'
      />
      <div className='group relative'>
        {avatarUrl === '' ? (
          // Placeholder khi chưa có ảnh
          <div className='flex h-32 w-32 items-center justify-center rounded-full border bg-gray-200'>
            <UploadCloud className='h-16 w-16 text-gray-500' />
          </div>
        ) : (
          // Hiển thị ảnh Avatar
          <img
            src={avatarUrl}
            alt='Club Avatar'
            className='h-32 w-32 rounded-full border object-cover'
          />
        )}

        {/* Overlay hover để Upload */}
        <div
          onClick={handleClick}
          className='bg-opacity-50 absolute inset-0 flex cursor-pointer items-center justify-center rounded-full bg-black opacity-0 transition-opacity group-hover:opacity-100'
        >
          <span className='text-sm text-white'>
            {uploading ? 'Loading...' : 'Upload Image'}
          </span>
        </div>
      </div>

      {/* Thông tin mặc định của Trưởng CLB */}
      <div>
        <h2 className='text-lg font-semibold text-gray-700'>
          Tên sinh viên{' '}
          <span className='font-light text-blue-600'>• Trưởng CLB</span>
        </h2>
        <p className='text-sm text-gray-500'>CE000000</p>
      </div>
    </div>
  );
}
