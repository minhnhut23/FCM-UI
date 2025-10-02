export default function CreateClub() {
  return (
    <div className='min-h-screen bg-white px-6'>
      {/* Back link */}
      <a href='#' className='text-sm text-blue-500 hover:underline'>
        ← Back to CLB
      </a>

      <h1 className='mt-2 mb-6 text-xl font-bold'>Create new CLUB</h1>

      {/* Header */}
      <div className='mb-6 flex items-center gap-4'>
        {/* Avatar CLB */}
        <div className='flex h-25 w-25 items-center justify-center overflow-hidden rounded-full bg-gray-300'>
          <span className='text-xs text-gray-600'>Ảnh CLB</span>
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
            type='text'
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>

        {/* Lĩnh vực hoạt động */}
        <div className='flex items-center gap-4'>
          <label className='w-40 font-medium'>Club</label>
          <input
            type='text'
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>

        {/* Giới thiệu */}
        <div className='flex items-start gap-4'>
          <label className='w-40 font-medium'>About club</label>
          <textarea
            rows={3}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>

        {/* Mục đích */}
        <div className='flex items-start gap-4'>
          <label className='w-40 font-medium'>Target</label>
          <textarea
            rows={3}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>

        {/* Extra (**) */}
        <div className='flex items-start gap-4'>
          <label className='w-40 font-medium'>**</label>
          <textarea
            rows={3}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>

        {/* Nội quy */}
        <div className='flex items-start gap-4'>
          <label className='w-40 font-medium'>Nội quy</label>
          <textarea
            rows={3}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>

        {/* Kế hoạch hoạt động */}
        <div className='flex items-start gap-4'>
          <label className='w-40 font-medium'>Kế hoạch hoạt động</label>
          <textarea
            rows={3}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>

        {/* Thành viên */}
        <div className='flex items-start gap-4'>
          <label className='w-40 font-medium'>Thành viên</label>
          <textarea
            rows={3}
            className='flex-1 rounded-md border border-gray-300 p-2'
          />
        </div>

        {/* Submit */}
        <div className='flex justify-end'>
          <button className='rounded-md bg-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-300'>
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
}
