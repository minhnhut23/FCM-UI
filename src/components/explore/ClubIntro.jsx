export default function ClubIntro() {
  return (
    <div className='size-full pr-5'>
      <div>
        <div className='col-span-6 col-start-4 row-span-2 row-start-2'>
          <img
            src='https://picsum.photos/600/300'
            alt='Media'
            className='h-40 w-full rounded object-cover'
          />
        </div>
        <div className='rounded-lg bg-white px-6 py-3 shadow-md'>
          {/* Header */}
          <div className='flex items-center space-x-2'>
            <img
              src='https://i.pravatar.cc/48'
              alt='Avatar'
              className='h-15 w-15 rounded-full border'
            />
            <div className='flex-1 items-center'>
              <div className='flex items-center justify-between'>
                <p className='font-semibold'>
                  CLB Lửa Chùa{' '}
                  <span className='font-normal text-gray-600'>• Student</span>
                </p>
              </div>
              <div className='flex items-center'>
                <img
                  src='https://i.pravatar.cc/48'
                  alt='Avatar'
                  className='h-6 w-6 rounded-full border'
                />
                <span className='text-xs text-gray-500'>XX members</span>
              </div>
            </div>
            {/* Button */}
            <div className='flex items-center space-x-2'>
              <button className='min-w-[100px] rounded-full bg-gray-200 px-3 py-2 text-base text-gray-700 transition hover:bg-gray-300 hover:text-black'>
                Follow
              </button>
              <button className='min-w-[100px] rounded-full bg-gray-200 px-3 py-2 text-base text-gray-700 transition hover:bg-gray-300 hover:text-black'>
                Join in
              </button>
            </div>
          </div>

          {/* Content */}
          <p className='py-1 text-sm text-gray-800'>
            Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ
            công an, tôi khẳng định mình không liên quan tới nhóm này....
          </p>
        </div>
      </div>
    </div>
  );
}
