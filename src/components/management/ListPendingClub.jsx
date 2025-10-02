import Content from '../common/Content';

export default function ListPendingClub() {
  return (
    <div className='mb-3 px-1'>
      <div className='relative flex rounded-b-lg px-6 py-2 shadow-md'>
        <div className='flex flex-col'>
          <div className='flex items-center'>
            {/* Header */}
            <img
              src='https://i.pravatar.cc/48'
              alt='Avatar'
              className='h-15 w-15 rounded-full border-2 border-neutral-100'
            />

            <div className='text-md ml-2 flex items-center justify-between space-x-2 font-semibold'>
              <p className=''>CLB Lửa Chùa </p>
            </div>
          </div>{' '}
          {/* Content */}
          <Content
            description='Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ
              công an, tôi khẳng định mình không liên quan tới nhóm này sdjfs
              sdfjsld adfolh ádfolhg ádfhaof àlhlaf alyfhgop adfhaop sdfjsld adfolh
              ádfolhg ádfhaof àlhlaf alyfhgop adfhaop. sdfjsld adfolh ádfolhg
              ádfhaof àlhlaf alyfhgop adfhaop. sdfjsld adfolh ádfolhg ádfhaof àlhlaf
              alyfhgop adfhaop. sdfjsld adfolh ádfolhg ádfhaof àlhlaf alyfhgop
              adfhaop.....'
          />
        </div>

        {/* Button */}
        <div className='flex flex-col items-center justify-center gap-2'>
          <button className='min-w-[90px] rounded-full bg-gray-200 px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-300 hover:text-black'>
            Accept
          </button>
          <button className='min-w-[90px] rounded-full bg-gray-200 px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-300 hover:text-black'>
            Refuse
          </button>
        </div>
      </div>
    </div>
  );
}
