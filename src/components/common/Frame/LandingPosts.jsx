import {
  IoChatbubbleEllipsesOutline,
  IoEllipsisHorizontal,
  IoHappyOutline,
  IoShareSocialOutline,
} from 'react-icons/io5';

import { useState } from 'react';
import PostGallery from '../../gallery/PostGallery';
import CommentModal from '../../post/CommentModal';
import Content from './AttachedItem/Content';

export default function LandingPosts({ post, author }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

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
      <div className='mt-4 flex justify-around border-t pt-3'>
        <button className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-gray-600 transition hover:bg-gray-50'>
          <IoHappyOutline size={20} />
          <span className='text-sm font-semibold'>Cảm xúc</span>
        </button>

        {/* CLICK VÀO ĐÂY ĐỂ MỞ MODAL TOÀN TRANG */}
        <button
          onClick={() => setIsModalOpen(true)}
          className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-gray-600 transition hover:bg-gray-50'
        >
          <IoChatbubbleEllipsesOutline size={20} />
          <span className='text-sm font-semibold'>Bình luận</span>
        </button>

        <button className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-gray-600 transition hover:bg-gray-50'>
          <IoShareSocialOutline size={20} />
          <span className='text-sm font-semibold'>Chia sẻ</span>
        </button>
      </div>

      {/* Modal nằm ngoài luồng render của bài viết */}
      <CommentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        post={post}
        author={author}
      />
    </div>
  );
}
