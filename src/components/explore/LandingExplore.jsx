import Content from '../common/Content';

export default function LandingExplore() {
  return (
    <div className='mb-3 size-full'>
      <div className='rounded-lg p-6 shadow-md'>
        <div className='flex justify-between'>
          <div>
            {/* Header */}
            <div className='flex items-start space-x-3'>
              <img
                src='https://i.pravatar.cc/48'
                alt='Avatar'
                className='h-12 w-12 rounded-full border'
              />
              <div className='flex-1'>
                <div className='flex items-center justify-between'>
                  <p className='font-semibold'>
                    CLB Lửa Chùa{' '}
                    <span className='font-normal text-gray-600'>• Student</span>
                  </p>
                </div>
                <p className='text-xs text-gray-500'>XX members</p>
              </div>
            </div>

            {/* Content */}
            <Content
              description='Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc
              bộ công an, tôi khẳng định mình không liên quan tới nhóm này....'
            />
          </div>
          {/* Action */}
          <div className='flex flex-col items-center justify-around gap-3'>
            <button className='min-w-[100px] rounded-full bg-gray-200 px-3 py-2 text-base text-gray-700 transition hover:bg-gray-300 hover:text-black'>
              Follow
            </button>
            <button className='min-w-[100px] rounded-full bg-gray-200 px-3 py-2 text-base text-gray-700 transition hover:bg-gray-300 hover:text-black'>
              Join
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
