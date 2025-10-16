import { useCallback, useRef, useState } from 'react';
import { IoCloudUploadOutline } from 'react-icons/io5';
export default function CreateClub() {
  // 1. STATE CHO FORM VÀ AVATAR
  const fileInputRef = useRef(null);
  const [clubForm, setClubForm] = useState({
    clubName: '',
    clubField: '',
    about: '',
    target: '',
    extra: '',
    rules: '',
    plan: '',
    members: '',
    // URL mặc định
    avatarUrl: '',
  });
  // Trạng thái loading
  const [uploading, setUploading] = useState(false);
  // 2. XỬ LÝ CHỌN ẢNH VÀ HIỂN THỊ PREVIEW
  const handleClick = useCallback(() => {
    // Kích hoạt input file ẩn
    fileInputRef.current.click();
  }, []);
  const handleFileSelect = e => {
    const file = e.target.files?.[0];
    if (!file) return;

    // giải phóng bộ nhớ của URL cũ
    if (clubForm.avatarUrl.startsWith('blob:')) {
      URL.revokeObjectURL(clubForm.avatarUrl);
    }

    // Tạo URL tạm thời (Object URL) để xem trước ngay lập tức
    const fileUrl = URL.createObjectURL(file);

    // Lưu URL tạm thời vào state form để hiển thị ảnh
    setClubForm(prev => ({ ...prev, avatarUrl: fileUrl }));

    // Vì chưa có API, đặt uploading/loading thành false ngay
    setUploading(false);
  };
  // 3. XỬ LÝ THAY ĐỔI TRƯỜNG FORM
  const handleFormChange = useCallback(e => {
    const { name, value } = e.target;
    setClubForm(prev => ({ ...prev, [name]: value }));
  }, []);
  // 4. XỬ LÝ SUBMIT (Chỉ hiển thị dữ liệu)
  const handleSubmit = e => {
    e.preventDefault();

    // Log dữ liệu form (Bao gồm cả URL tạm thời của ảnh)
    console.log('Dữ liệu Form đã lưu:', clubForm);
    alert('Dữ liệu form đã được ghi nhận trong Console.');
  };
  return (
    <form onSubmit={handleSubmit} className='min-h-screen bg-white px-6'>
      {/* Back link */}
      <a href='#' className='text-sm text-blue-500 hover:underline'>
        ← Back to CLB
      </a>

      <h1 className='mt-2 mb-6 text-xl font-bold'>Create new CLUB</h1>

      {/* Header */}
      <div className='mb-6 flex items-center gap-4'>
        {/* Avatar CLB */}
        <input
          ref={fileInputRef}
          type='file'
          accept='image/*'
          onChange={handleFileSelect}
          className='hidden'
        />
        <div className='group relative'>
          {clubForm.avatarUrl === '' ? (
            <div className='flex h-32 w-32 items-center justify-center rounded-full border bg-gray-200'>
              <IoCloudUploadOutline className='h-16 w-16 text-gray-500' />
            </div>
          ) : (
            <img
              src={clubForm.avatarUrl}
              alt='Avatar CLB'
              className='h-32 w-32 rounded-full border object-cover'
            />
          )}

          <div
            onClick={handleClick}
            className='bg-opacity-50 absolute inset-0 flex cursor-pointer items-center justify-center rounded-full bg-black opacity-0 transition-opacity group-hover:opacity-100'
          >
            <span className='text-sm text-white'>
              {uploading ? 'Loading...' : 'Upload Image'}
            </span>
          </div>
        </div>

        {/* Info sinh viên */}
        <div>
          <h2 className='font-semibold'>
            Tên sinh viên <span className='font-light'>• Trưởng CLB</span>
          </h2>
          <p className='text-sm text-gray-500'>CE000000</p>
        </div>
      </div>

      {/* Form */}
      <div className='space-y-4'>
        {/* Tên CLB */}
        <div className='flex items-center gap-4'>
          <label className='w-40 font-medium'>Club name</label>
          <input
            id='clubName'
            name='clubName'
            type='text'
            value={clubForm.clubName}
            onChange={handleFormChange}
            className='flex-1 rounded-md border border-gray-300 p-2'
            required
          />
        </div>

        {/* Lĩnh vực hoạt động */}
        <div className='flex items-center gap-4'>
          <label className='w-40 font-medium'>Club</label>
          <input
            id='clubField'
            name='clubField'
            type='text'
            value={clubForm.clubField}
            onChange={handleFormChange}
            className='flex-1 rounded-md border border-gray-300 p-2'
            required
          />
        </div>

        {/* Giới thiệu */}
        <div className='flex items-start gap-4'>
          <label className='w-40 font-medium'>About club</label>
          <textarea
            id='about'
            name='about'
            rows={3}
            value={clubForm.about}
            onChange={handleFormChange}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>

        {/* Mục đích */}
        <div className='flex items-start gap-4'>
          <label htmlFor='target' className='w-40 font-medium'>
            Target
          </label>
          <textarea
            id='target'
            name='target'
            rows={3}
            value={clubForm.target}
            onChange={handleFormChange}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>
        <div className='flex items-start gap-4'>
          <label htmlFor='extra' className='w-40 font-medium'>
            **
          </label>
          <textarea
            id='extra'
            name='extra'
            rows={3}
            value={clubForm.extra}
            onChange={handleFormChange}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>
        <div className='flex items-start gap-4'>
          <label htmlFor='rules' className='w-40 font-medium'>
            Nội quy
          </label>
          <textarea
            id='rules'
            name='rules'
            rows={3}
            value={clubForm.rules}
            onChange={handleFormChange}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>
        <div className='flex items-start gap-4'>
          <label htmlFor='plan' className='w-40 font-medium'>
            Kế hoạch hoạt động
          </label>
          <textarea
            id='plan'
            name='plan'
            rows={3}
            value={clubForm.plan}
            onChange={handleFormChange}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>
        <div className='flex items-start gap-4'>
          <label htmlFor='members' className='w-40 font-medium'>
            Thành viên
          </label>
          <textarea
            id='members'
            name='members'
            rows={3}
            value={clubForm.members}
            onChange={handleFormChange}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>

        {/* Submit */}
        <div className='flex justify-end'>
          <button
            type='submit'
            className='rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-300 disabled:bg-gray-400'
            disabled={uploading}
          >
            Xác nhận
          </button>
        </div>
      </div>
    </form>
  );
}
