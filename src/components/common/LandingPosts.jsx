import {
  IoChatbubbleEllipsesOutline,
  IoEllipsisVertical,
  IoHappyOutline,
  IoShareSocialOutline,
} from 'react-icons/io5';
<<<<<<< HEAD:src/components/common/Frame/LandingPosts.jsx

import PostGallery from '../../gallery/PostGallery';
import Content from './AttachedItem/Content';
=======
import PostGallery from '../gallery/PostGallery ';
import Content from './Content';
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa:src/components/common/LandingPosts.jsx

export default function LandingPosts({ post }) {
  return (
    <div className='mb-10 rounded-lg p-6 shadow-md'>
      {/* Header */}
      <div className='flex items-start space-x-3'>
        <img
          src={post.img || 'https://i.pravatar.cc/48'}
          alt='Avatar'
          className='h-12 w-12 rounded-full border'
        />
        <div className='flex-1'>
          <div className='flex items-center justify-between'>
            <p className='font-semibold'>
              {post.title}{' '}
              <span className='font-normal text-gray-600'>• {post.role}</span>
            </p>
            <button className='text-xl font-bold text-gray-500 hover:text-black'>
              <IoEllipsisVertical />
            </button>
          </div>
          <p className='text-xs text-gray-500'>dd/mm/YY</p>
        </div>
      </div>

      {/* Content */}
      <Content description={post.description} />
      {/* Media Placeholder */}
      <PostGallery images={post.images} />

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
