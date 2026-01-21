import { useEffect, useState } from 'react';
import {
  IoChatbubbleEllipsesOutline,
  IoEllipsisHorizontal,
  IoHappyOutline,
  IoShareSocialOutline,
} from 'react-icons/io5';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { useAuth } from '../../../hooks/useAuth';
import { useAuthGuard } from '../../../hooks/useAuthGuard';
import { useEmojis } from '../../../providers/EmojiProvider';
import { postService } from '../../../services/postService';
import PostGallery from '../../gallery/PostGallery';
import Content from './AttachedItem/Content';
import Avatar from './Avatar';

export default function LandingPosts({ post, author }) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [userReaction, setUserReaction] = useState(null);
  // Sử dụng dữ liệu reactions từ props post (do BE vừa cập nhật) làm state ban đầu
  const [postInteractions, setPostInteractions] = useState(
    post.reactions || []
  );

  const { login } = useAuth();
  const navigate = useNavigate();
  const allEmojis = useEmojis();
  const { isAuthenticated, user } = useAuthGuard([], false);
  const currentUser = useSelector(state => state['auth']?.user);

  // 1. Đồng bộ hóa userReaction khi currentUser hoặc danh sách tương tác thay đổi
  useEffect(() => {
    console.log('Check currentUser in Landing:', currentUser);

    if (currentUser && postInteractions.length > 0 && allEmojis.length > 0) {
      const found = postInteractions.find(inter => {
        // Ép kiểu về String và kiểm tra tồn tại của ID
        const interId = String(inter.userId || inter.id).toLowerCase();
        const currentId = String(
          currentUser.id || currentUser.userId
        ).toLowerCase();
        return interId === currentId;
      });

      if (found) {
        const detail = allEmojis.find(e => e.id === found.emojiId);
        setUserReaction(detail || null);
      }
    }
  }, [postInteractions, currentUser, allEmojis]);

  console.log('Current User ID:', currentUser?.id);
  console.log('Interactions List:', postInteractions);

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

    requireAuth(async () => {
      try {
        const isRemoving = previousReaction?.id === emoji.id;

        // Optimistic UI: Cập nhật state local ngay lập tức
        setUserReaction(isRemoving ? null : emoji);

        if (isRemoving) {
          setPostInteractions(prev =>
            prev.filter(i => String(i.userId) !== String(currentUser.id))
          );
        } else {
          const newInteraction = { userId: currentUser.id, emojiId: emoji.id };
          // Nếu đã có reaction cũ thì thay thế, chưa có thì thêm mới
          setPostInteractions(prev => {
            const filtered = prev.filter(
              i => String(i.userId) !== String(currentUser.id)
            );
            return [...filtered, newInteraction];
          });
        }

        setShowEmojiPicker(false);

        // Gọi API cập nhật lên server
        await postService.updateReactPost(post.postId, { emojiId: emoji.id });
      } catch (error) {
        console.error('Reaction failed', error);
        // Rollback nếu API lỗi
        setUserReaction(previousReaction);
        setPostInteractions(previousInteractions);
      }
    });
  };

  const handleOpenComment = () => {
    requireAuth(() => {
      navigate(`/post/${post.postId}`, {
        state: { post, author },
      });
    });
  };

  // Tính toán icon hiển thị (Lấy ra 3 loại emoji khác nhau đầu tiên)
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
            <p
              className='cursor-pointer font-semibold hover:underline'
              onClick={() => navigate(`/profile/${post.userId}`)}
            >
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
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <Content description={post.content} />
      <div className='mt-3'>
        <PostGallery images={post.imagesUrl} />
      </div>

      {/* HIỂN THỊ SỐ LƯỢNG */}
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
              !userReaction && allEmojis.length > 0 && handleReact(allEmojis[0])
            }
            className={`flex w-full items-center justify-center space-x-2 rounded-lg py-2 transition hover:bg-gray-50 ${
              userReaction ? 'text-blue-600' : 'text-gray-600'
            }`}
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

        <button
          onClick={handleOpenComment}
          className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-gray-600 transition hover:bg-gray-50'
        >
          <IoChatbubbleEllipsesOutline size={20} />
          <span className='text-sm font-bold'>Comment</span>
        </button>

        <button className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-gray-600 transition hover:bg-gray-50'>
          <IoShareSocialOutline size={20} />
          <span className='text-sm font-bold'>Share</span>
        </button>
      </div>
    </div>
  );
}
