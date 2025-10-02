import {
  IoChatbubbleEllipsesOutline,
  IoEllipsisVertical,
  IoHappyOutline,
  IoShareSocialOutline,
} from 'react-icons/io5';
import PostGallery from '../gallery/PostGallery ';
import Content from './Content';

export default function LandingPost() {
  return (
    <div className='rounded-lg p-6 shadow-md'>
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
            <button className='text-xl font-bold text-gray-500 hover:text-black'>
              <IoEllipsisVertical />
            </button>
          </div>
          <p className='text-xs text-gray-500'>dd/mm/YY</p>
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
      {/* Media Placeholder */}
      <PostGallery
        images={[
          'https://picsum.photos/600/650',
          'https://picsum.photos/seed/2/600/400',
          'https://picsum.photos/seed/3/600/400',
          'https://picsum.photos/seed/4/600/450',
          'https://picsum.photos/seed/5/600/400',
          'https://picsum.photos/seed/6/600/500',
          // 'https://picsum.photos/seed/7/600/400',
          // 'https://picsum.photos/seed/8/600/400',
        ]}
      />

      {/* Actions */}
      <div className='flex justify-around border-t pt-6 font-semibold text-gray-500'>
        <button className='tap:scale-95 flex items-center space-x-1 text-sm text-gray-500 hover:scale-105 hover:text-black'>
          <IoHappyOutline className='h-4 w-4' />
          <span>React</span>
        </button>
        <button className='tap:scale-95 flex items-center space-x-1 text-sm text-gray-500 hover:scale-105 hover:text-black'>
          <IoChatbubbleEllipsesOutline className='h-4 w-4' />
          <span>Comment</span>
        </button>
        <button className='tap:scale-95 flex items-center space-x-1 text-sm text-gray-500 hover:scale-105 hover:text-black'>
          <IoShareSocialOutline className='h-4 w-4' />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}
