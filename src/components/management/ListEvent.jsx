import Content from '../common/Content';
import ListAvatar from '../gallery/ListAvatar';

export default function ListEvent({ event, clbname }) {
  return (
    <div className='mb-4 px-1'>
      <img
        src='https://picsum.photos/600/300'
        alt='Media'
        className='h-60 w-full rounded-t-lg object-cover'
      />
      <div className='relative rounded-b-lg px-6 py-3 shadow-md'>
        {/* Header */}
        <div className='absolute -top-8 left-6'>
          <img
            src='https://i.pravatar.cc/48'
            alt='Avatar'
            className='h-26 w-26 rounded-full border-2 border-neutral-100'
          />
        </div>
        <div className='ml-26 flex items-center justify-between space-x-2'>
          <div className='flex flex-col'>
            <div className='flex items-center justify-between'>
              <p className='text-xl font-semibold'>CLB Lửa Chùa </p>
            </div>
            <div className='flex items-center'>
              <ListAvatar />
              <span className='ml-1 text-xs text-gray-500'>XX members</span>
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
