import Content from '../common/Content';
import ListAvatar from '../gallery/ListAvatar';

export default function ListActiveClub() {
  return (
    <div className='mb-3 px-1'>
      <div className='relative rounded-b-lg px-6 py-3 shadow-md'>
        {/* Header */}
        <div className='absolute'>
          <img
            src='https://i.pravatar.cc/48'
            alt='Avatar'
            className='h-15 w-15 rounded-full border-2 border-neutral-100'
          />
        </div>
        <div className='ml-15 flex items-center justify-between space-x-2'>
          <div className='flex flex-col'>
            <div className='flex items-center justify-between'>
              <p className='text-md font-semibold'>CLB Lửa Chùa </p>
            </div>
            <div className='flex items-center'>
              <ListAvatar />
              <span className='ml-1 text-xs text-gray-500'>XX members</span>
            </div>
          </div>
          {/* Button */}
          <div className='flex items-center'>
            <button className='min-w-[100px] rounded-full bg-gray-200 px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-300 hover:text-black'>
              <span className='font-normaltext text-green-600'> • </span>Active
            </button>
          </div>
        </div>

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
    </div>
  );
}
