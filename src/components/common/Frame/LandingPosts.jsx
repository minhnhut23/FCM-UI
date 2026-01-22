import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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

  // Quản lý danh sách interaction local để cập nhật UI nhanh
  const [postInteractions, setPostInteractions] = useState(
    post.reactions || []
  );

  const menuRef = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const allEmojis = useEmojis();
  const { isAuthenticated } = useAuthGuard([], false);

  const [showCopiedTooltip, setShowCopiedTooltip] = useState(false);

  // Lấy currentUser từ Redux để đảm bảo ID luôn chính xác
  const currentUser = useSelector(state => state['auth']?.user);

  // Đóng menu khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = event => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowActionMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Đồng bộ hóa userReaction khi currentUser hoặc danh sách tương tác thay đổi
  useEffect(() => {
    if (currentUser && allEmojis.length > 0) {
      const currentId = String(
        currentUser.id || currentUser.userId
      ).toLowerCase();
      const found = postInteractions.find(
        inter => String(inter.userId || inter.id).toLowerCase() === currentId
      );

      if (found) {
        const detail = allEmojis.find(e => e.id === found.emojiId);
        setUserReaction(detail || null);
      } else {
        setUserReaction(null);
      }
    }
  }, [postInteractions, currentUser, allEmojis]);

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
    const previousReaction = userReaction;
    const previousInteractions = postInteractions;

    try {
      const isRemoving = previousReaction?.id === emoji.id;
      const currentUserId = currentUser.id || currentUser.userId;

      // Optimistic UI
      setUserReaction(isRemoving ? null : emoji);

      if (isRemoving) {
        setPostInteractions(prev =>
          prev.filter(
            i =>
              String(i.userId || i.id).toLowerCase() !==
              String(currentUserId).toLowerCase()
          )
        );
      } else {
        const newInteraction = { userId: currentUserId, emojiId: emoji.id };
        setPostInteractions(prev => {
          const filtered = prev.filter(
            i =>
              String(i.userId || i.id).toLowerCase() !==
              String(currentUserId).toLowerCase()
          );
          return [...filtered, newInteraction];
        });
      }

      setShowEmojiPicker(false);
      await postService.updateReactPost(post.postId, { emojiId: emoji.id });
    } catch (error) {
      setUserReaction(previousReaction);
      setPostInteractions(previousInteractions);
    }
  };

  const handleShare = () => {
    const postUrl = `${window.location.origin}/post/${post.postId}`;
    navigator.clipboard.writeText(postUrl).then(() => {
      setShowCopiedTooltip(true);
      setTimeout(() => setShowCopiedTooltip(false), 2000);
    });
  };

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
          onPostDeleted(post.postId);
          Swal.fire('Deleted!', 'Post has been removed.', 'success');
        } catch (error) {
          Swal.fire('Error', 'Failed to delete post.', 'error');
        }
      }
    });
  };

  const handleOpenComment = () => {
    requireAuth(() => {
      navigate(`/post/${post.postId}`, {
        state: {
          post: { ...post, reactions: postInteractions }, // Truyền data interaction mới nhất sang modal
          author,
          currentUser,
        },
      });
    });
  };

  // Tính toán icon emoji hiển thị (tối đa 3 icon)
  const uniqueEmojiIds = [...new Set(postInteractions.map(r => r.emojiId))];
  const displayEmojis = allEmojis
    .filter(e => uniqueEmojiIds.includes(e.id))
    .slice(0, 3);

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
                {' '}
                • {author?.role || 'Member'}
              </span>
            </div>

            {/* Menu Sửa/Xóa cho chủ bài viết */}
            {String(currentUser?.id || currentUser?.userId).toLowerCase() ===
              String(post.userId).toLowerCase() && (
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

      {/* HIỂN THỊ SỐ LƯỢNG REACTION */}
      <div className='mt-4 flex items-center justify-between px-1 text-[13px] text-gray-500'>
        <div className='flex h-5 items-center space-x-1.5'>
          {postInteractions.length > 0 && (
            <>
              <div className='flex -space-x-1'>
                {displayEmojis.map(emoji => (
                  <img
                    key={emoji.id}
                    src={emoji.icon}
                    className='h-4 w-4 rounded-full border border-white bg-white'
                    alt=''
                  />
                ))}
              </div>
              <span className='font-medium'>
                {userReaction
                  ? postInteractions.length === 1
                    ? 'You'
                    : `You and ${postInteractions.length - 1} others`
                  : postInteractions.length}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className='relative mt-2 flex justify-around border-t pt-2'>
        <div
          className='relative flex flex-1'
          onMouseEnter={() => setShowEmojiPicker(true)}
          onMouseLeave={() => setShowEmojiPicker(false)}
        >
          <button
            onClick={() =>
              requireAuth(() => handleReact(userReaction || allEmojis[0]))
            }
            className={`flex w-full items-center justify-center space-x-2 rounded-lg py-2 transition hover:bg-gray-50 ${userReaction ? 'text-blue-600' : 'text-gray-600'}`}
          >
            {userReaction ? (
              <img
                src={userReaction.icon}
                alt=''
                className='animate-in zoom-in h-6 w-6 object-contain duration-200'
              />
            ) : (
              <IoHappyOutline size={20} />
            )}
            <span className='text-sm font-bold'>
              {userReaction ? userReaction.code : 'React'}
            </span>
          </button>

          {showEmojiPicker && (
            <div className='absolute bottom-full left-0 z-50 pb-3'>
              {' '}
              {/* Thêm pb-3 để tạo cầu nối hover */}
              <div className='animate-in fade-in slide-in-from-bottom-2 flex space-x-2 rounded-full border bg-white p-1.5 shadow-2xl'>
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
            </div>
          )}
        </div>

        <button
          onClick={handleOpenComment}
          className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-gray-600 transition hover:bg-gray-50'
        >
          <IoChatbubbleEllipsesOutline size={20} />
          <span className='text-sm font-bold'>Comment</span>
        </button>

        <div className='relative flex flex-1'>
          <button
            onClick={handleShare}
            className='flex w-full flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-gray-600 transition hover:bg-gray-50'
          >
            <IoShareSocialOutline size={20} />
            <span className='text-sm font-bold'>Share</span>
          </button>

          {showCopiedTooltip && (
            <div className='animate-in fade-in zoom-in slide-in-from-bottom-2 absolute -top-10 right-0 z-[100] duration-200'>
              <div className='rounded-md bg-gray-800 px-2 py-1 text-[11px] font-medium text-white shadow-lg'>
                Link copied!
                <div className='absolute right-4 -bottom-1 h-2 w-2 rotate-45 bg-gray-800'></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {createPortal(
        <CreatePostModal
          clubId={post.clubId}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          initialData={post}
          onSuccess={updatedPost => {
            onPostUpdated(updatedPost);
          }}
        />,
        document.getElementById('modal')
      )}
    </div>
  );
}
