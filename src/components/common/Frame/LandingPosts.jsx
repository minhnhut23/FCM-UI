import {
  IoChatbubbleEllipsesOutline,
  IoEllipsisHorizontal,
  IoHappyOutline,
  IoShareSocialOutline,
} from 'react-icons/io5';

import PostGallery from '../../gallery/PostGallery';
import Content from './AttachedItem/Content';

export default function LandingPosts({ post, author }) {
  return (
    <div className='mb-10 rounded-lg p-6 shadow-md'>
      {/* Header */}
      <div className='flex items-start space-x-3'>
        <img
          src={
            author?.avatarURL ||
            'https://tse4.mm.bing.net/th/id/OIP.T45Xgb6Yr836ofy98vQBjAHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'
          }
          alt='Avatar'
          className='h-12 w-12 rounded-full border'
        />
        <div className='flex-1'>
          <div className='flex items-center justify-between'>
            <p className='font-semibold'>
              {author?.name || 'Unknown User'}
              <span className='font-normal text-gray-600'>
                {' '}
                • {author?.role || 'Student'}
              </span>
            </p>
            <button className='text-xl font-bold text-gray-500 hover:text-black'>
              <IoEllipsisHorizontal />
            </button>
          </div>
          <p className='text-xs text-gray-500'> post.createAt</p>
        </div>
      </div>

      {/* Content */}
      <Content description={post.content} />
      {/* Media Placeholder */}
      <PostGallery images={post.imagesUrl} />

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
