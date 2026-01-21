import { useEffect, useRef, useState } from 'react';
import {
  IoChatbubbleEllipsesOutline,
  IoEllipsisHorizontal,
  IoHappyOutline,
  IoPencilOutline,
  IoShareSocialOutline,
  IoTrashOutline,
} from 'react-icons/io5';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { useAuth } from '../../../hooks/useAuth';
import { useAuthGuard } from '../../../hooks/useAuthGuard';
import { useEmojis } from '../../../providers/EmojiProvider';
import { postService } from '../../../services/postService';
import PostGallery from '../../gallery/PostGallery';
import CreatePostModal from '../../post/CreatePostModal';
import Content from './AttachedItem/Content';
import Avatar from './Avatar';

export default function LandingPosts({
  post,
  author,
  onPostDeleted,
  onPostUpdated,
}) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showActionMenu, setShowActionMenu] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [userReaction, setUserReaction] = useState(null);
  const menuRef = useRef(null);

  const { login } = useAuth();
  const navigate = useNavigate();
  const allEmojis = useEmojis();
  const { isAuthenticated, user: currentUser } = useAuthGuard([], false);

  // Check if the current user owns this post
  const isPostOwner = useSelector(state => state['auth']?.user);

  // Close the action menu (Edit/Delete) when clicking outside
  useEffect(() => {
    const handleClickOutside = event => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowActionMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (post.interactions && currentUser && allEmojis.length > 0) {
      const found = post.interactions.find(
        inter => inter.userId === currentUser.id
      );
      if (found) {
        const detail = allEmojis.find(e => e.id === found.emojiId);
        setUserReaction(detail || null);
      }
    }
  }, [post.interactions, currentUser, allEmojis]);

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

  const handleReact = async emoji => {
    requireAuth(async () => {
      try {
        const isRemoving = userReaction?.id === emoji.id;
        setUserReaction(isRemoving ? null : emoji);
        setShowEmojiPicker(false);
        await postService.reactPost(post.id, { emojiId: emoji.id });
      } catch (error) {
        console.error('Reaction failed', error);
      }
    });
  };

  // --- DELETE POST LOGIC ---
  const handleDeletePost = async () => {
    setShowActionMenu(false);
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      confirmButtonText: 'Yes, delete it!',
    }).then(async result => {
      if (result.isConfirmed) {
        try {
          await postService.deletePost(post.postId);
          onPostDeleted(post.postId); // Immediate UI update
          Swal.fire('Deleted!', 'Post has been removed.', 'success');
        } catch (error) {
          Swal.fire('Error', 'Failed to delete post.', 'error');
        }
      }
    });
  };

  const handleOpenComment = () => {
    requireAuth(() => {
      // Pass post, author, AND currentUser so the comment page knows who is logged in
      navigate(`/post/${post.postId}`, {
        state: { post, author, currentUser },
      });
    });
  };

  return (
    <div className='relative mb-5 rounded-lg border border-gray-100 bg-white p-6 shadow-md'>
      {/* Header */}
      <div className='flex items-center space-x-3'>
        <Avatar
          src={author?.avatarURL}
          onClick={() => navigate(`/profile/${post.userId}`)}
        />
        <div className='flex-1'>
          <div className='flex items-center justify-between'>
            <div
              className='cursor-pointer font-semibold'
              onClick={() => navigate(`/profile/${post.userId}`)}
            >
              {author?.name || 'System User'}
              <span className='ml-2 text-sm font-normal text-gray-500'>
                • {author?.role || 'Member'}
              </span>
            </div>

            {/* ONLY SHOW "..." MENU IF USER IS THE POST OWNER */}
            {isPostOwner?.id === post.userId && (
              <div className='relative' ref={menuRef}>
                <button
                  onClick={() => setShowActionMenu(!showActionMenu)}
                  className='rounded-full p-1 text-xl text-gray-400 transition hover:bg-gray-100 hover:text-black'
                >
                  <IoEllipsisHorizontal />
                </button>

                {showActionMenu && (
                  <div className='ring-opacity-5 absolute right-0 z-50 mt-2 w-32 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black'>
                    <div className='py-1'>
                      <button
                        className='flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                        onClick={() => {
                          setIsEditModalOpen(true);
                          setShowActionMenu(false);
                        }}
                      >
                        <IoPencilOutline className='mr-2' /> Edit
                      </button>
                      <button
                        onClick={handleDeletePost}
                        className='flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50'
                      >
                        <IoTrashOutline className='mr-2' /> Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          <p className='text-xs text-gray-400'>
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <Content description={post.content} />
      <div className='mt-3'>
        <PostGallery images={post.imagesUrl} />
      </div>

      {/* Actions */}
      <div className='relative mt-4 flex justify-around border-t pt-2'>
        {/* REACTION BUTTON */}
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
          onClick={handleOpenComment}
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
      <CreatePostModal
        clubId={post.clubId}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        initialData={post} // 💡 Truyền dữ liệu bài viết cũ vào đây
        onSuccess={updatedPost => {
          onPostUpdated(updatedPost); // Callback để cập nhật list bài viết ở cha
        }}
      />
    </div>
  );
}
