import { useEffect, useState } from 'react';
import {
  IoChatbubbleEllipsesOutline,
  IoEllipsisHorizontal,
  IoHappyOutline,
  IoShareSocialOutline,
} from 'react-icons/io5';
import Swal from 'sweetalert2';
import { useAuth } from '../../../hooks/useAuth';
import { useAuthGuard } from '../../../hooks/useAuthGuard'; //
import { useEmojis } from '../../../providers/EmojiProvider';
import { postService } from '../../../services/postService'; //
import PostGallery from '../../gallery/PostGallery';
import CommentModal from '../../post/CommentModal';
import Content from './AttachedItem/Content';

export default function LandingPosts({ post, author }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [userReaction, setUserReaction] = useState(null);
  const { login, isLoading } = useAuth();
  // 1. Get Global Data and Auth State
  const allEmojis = useEmojis();
  console.log('Danh sach emoji trong component:', allEmojis);
  const { isAuthenticated, user: currentUser } = useAuthGuard([], false); //

  // 2. Identify the current user's reaction from post data
  useEffect(() => {
    if (post.interactions && currentUser && allEmojis.length > 0) {
      //
      const found = post.interactions.find(
        inter => inter.userId === currentUser.id
      ); //
      if (found) {
        // Match the ID with the full emoji object from our provider
        const detail = allEmojis.find(e => e.id === found.emojiId);
        setUserReaction(detail || null);
      }
    }
  }, [post.interactions, currentUser, allEmojis]);

  // 3. Helper to enforce Login before interaction
  const requireAuth = callback => {
    if (!isAuthenticated) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please log in to interact with this post!',
        icon: 'warning',
        confirmButtonText: 'Login Now',
        showCancelButton: true,
        confirmButtonColor: '#3b82f6',
      }).then(result => {
        if (result.isConfirmed) login();
      });
      return;
    }
    callback();
  };

  // 4. Handle Reaction Logic
  const handleReact = async emoji => {
    requireAuth(async () => {
      try {
        const isRemoving = userReaction?.id === emoji.id;

        // Optimistic UI Update: Change UI immediately for a snappy feel
        setUserReaction(isRemoving ? null : emoji);
        setShowEmojiPicker(false);

        // Call API in the background
        await postService.reactPost(post.id, { emojiId: emoji.id });
      } catch (error) {
        console.error('Reaction failed', error);
        // Optional: Revert UI state on error
      }
    });
  };

  return (
    <div className='relative mb-10 rounded-lg border border-gray-100 bg-white p-6 shadow-md'>
      {/* Header */}
      <div className='flex items-start space-x-3'>
        <img
          src={author?.avatarURL || 'https://via.placeholder.com/150'}
          alt='Avatar'
          className='h-12 w-12 rounded-full border object-cover'
        />
        <div className='flex-1'>
          <div className='flex items-center justify-between'>
            <p className='font-semibold'>
              {author?.name || 'System User'}
              <span className='ml-2 text-sm font-normal text-gray-500'>
                • {author?.role || 'Member'}
              </span>
            </p>
            <button className='text-xl text-gray-400 transition hover:text-black'>
              <IoEllipsisHorizontal />
            </button>
          </div>
          <p className='text-xs text-gray-400'>
            {new Date(post.createdAt).toLocaleDateString()} {/* */}
          </p>
        </div>
      </div>
      {/* Content */}
      <Content description={post.content} /> {/* */}
      <div className='mt-3'>
        <PostGallery images={post.imagesUrl} /> {/* */}
      </div>
      {/* Actions */}
      <div className='relative mt-4 flex justify-around border-t pt-2'>
        {/* REACTION BUTTON WITH POPOVER */}
        <div
          className='relative flex flex-1'
          onMouseEnter={() => setShowEmojiPicker(true)}
          onMouseLeave={() => setShowEmojiPicker(false)}
        >
          <button
            onClick={() =>
              !userReaction && allEmojis.length > 0 && handleReact(allEmojis[0])
            }
            className={`flex w-full items-center justify-center space-x-2 rounded-lg py-2 transition hover:bg-gray-50 ${userReaction ? 'text-blue-600' : 'text-gray-600'}`}
          >
            {userReaction ? (
              <img
                src={userReaction.icon}
                alt=''
                className='h-6 w-6 object-contain'
              />
            ) : (
              <IoHappyOutline size={20} />
            )}
            <span className='text-sm font-bold'>
              {userReaction ? userReaction.code : 'React'}
            </span>
          </button>

          {/* Emoji Picker Popover */}
          {showEmojiPicker && (
            <div className='animate-in fade-in slide-in-from-bottom-2 absolute bottom-full left-0 z-50 mb-2 flex space-x-2 rounded-full border bg-white p-1.5 shadow-2xl'>
              {allEmojis.map(emoji => (
                <button
                  key={emoji.id}
                  onClick={() => handleReact(emoji)}
                  className='p-1 transition-transform duration-200 hover:-translate-y-2 hover:scale-150'
                >
                  <img
                    src={emoji.icon}
                    alt={emoji.code}
                    className='h-10 w-10 min-w-[40px] object-contain'
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Comment Button */}
        <button
          onClick={() => requireAuth(() => setIsModalOpen(true))}
          className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-gray-600 transition hover:bg-gray-50'
        >
          <IoChatbubbleEllipsesOutline size={20} />
          <span className='text-sm font-bold'>Comment</span>
        </button>

        {/* Share Button */}
        <button className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-gray-600 transition hover:bg-gray-50'>
          <IoShareSocialOutline size={20} />
          <span className='text-sm font-bold'>Share</span>
        </button>
      </div>
      <CommentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        post={post}
        author={author}
      />
    </div>
  );
}
