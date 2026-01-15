import { useCallback, useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import {
  IoChatbubbleEllipsesOutline,
  IoClose,
  IoHappyOutline,
  IoImageOutline,
  IoSend,
  IoShareSocialOutline,
} from 'react-icons/io5';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';
import { postService } from '../../services/postService';
import { userService } from '../../services/userService';
import { formatTimeAgo } from '../../utils/formatTimeAgo';
import Content from '../common/Frame/AttachedItem/Content';
import Avatar from '../common/Frame/Avatar';
import PostGallery from '../gallery/PostGallery'; // Import PostGallery ở đây

export default function CommentModal() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const location = useLocation();

  const post = location.state?.post;
  const author = location.state?.author;

  const currentUser = useSelector(state => state['auth']?.user);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [replyingToId, setReplyingToId] = useState(null);
  const [replyText, setReplyText] = useState('');

  const fetchCommentsAndUsers = useCallback(async () => {
    if (!postId) return;
    try {
      setLoading(true);
      const response = await postService.getCommentsByPostId(postId);
      const rawComments = response.content || [];

      const fillUserData = async list => {
        return await Promise.all(
          list.map(async cmt => {
            let userDetails = null;
            try {
              userDetails = await userService.getUserById(cmt.userId);
            } catch (e) {
              console.error('User fetch error:', e);
            }
            const enrichedReplies = cmt.replies
              ? await fillUserData(cmt.replies)
              : [];
            return { ...cmt, user: userDetails, replies: enrichedReplies };
          })
        );
      };

      const finalData = await fillUserData(rawComments);
      setComments(finalData);
    } catch (error) {
      console.error('Failed to load comments:', error);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    if (postId) {
      fetchCommentsAndUsers();
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [postId, fetchCommentsAndUsers]);

  const handleClose = () => {
    window.history.length > 1 ? navigate(-1) : navigate('/');
  };

  const handlePostComment = async (e, parentId = null) => {
    if (e) e.preventDefault();
    const text = parentId ? replyText : commentText;
    if (!text.trim() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      if (parentId) {
        await postService.replyComment(parentId, text);
      } else {
        await postService.createComment(postId, text);
      }
      await fetchCommentsAndUsers();
      setCommentText('');
      setReplyText('');
      setReplyingToId(null);
    } catch (error) {
      alert('Send fail!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderComment = (cmt, isReply = false) => (
    <div
      key={cmt.commentId}
      className={`flex ${isReply ? 'mt-3 ml-11' : 'mt-5'} items-start`}
    >
      <div className='flex-shrink-0'>
        <Avatar src={cmt.user?.avatarURL} onClick={() => {}} />
      </div>
      <div className='ml-3 min-w-0 flex-1'>
        <div className='group flex items-start'>
          <div className='inline-block max-w-[95%] rounded-2xl bg-gray-100 px-4 py-2 shadow-sm'>
            <p className='text-[13px] font-bold text-gray-900'>
              {cmt.user?.name || 'User'}
            </p>
            <p className='mt-1 text-[13px] leading-normal break-words text-gray-800'>
              {cmt.content}
            </p>
          </div>
        </div>
        <div className='mt-1 ml-2 flex items-center space-x-4 text-[11px] font-bold text-gray-500'>
          {!isReply && (
            <button
              onClick={() => {
                setReplyingToId(cmt.commentId);
                setReplyText(`@${cmt.user?.name} `);
              }}
              className='text-gray-600 hover:underline'
            >
              Reply
            </button>
          )}
          <span className='font-normal text-gray-400'>
            {formatTimeAgo(cmt.createdAt)}
          </span>
        </div>

        {replyingToId === cmt.commentId && (
          <form
            onSubmit={e => handlePostComment(e, cmt.commentId)}
            className='animate-in slide-in-from-top-1 mt-3 flex items-start space-x-2 duration-200'
          >
            <Avatar src={currentUser?.avatarURL} onClick={() => {}} />
            <div className='relative flex-1'>
              <input
                autoFocus
                className='w-full rounded-2xl bg-gray-100 px-4 py-2 text-[13px] outline-none focus:ring-1 focus:ring-blue-400'
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                placeholder='Viết phản hồi...'
              />
              <div className='mt-1 ml-2 flex space-x-3'>
                <button
                  type='submit'
                  className='text-[10px] font-bold text-blue-600 uppercase hover:underline'
                >
                  Send
                </button>
                <button
                  type='button'
                  onClick={() => {
                    setReplyingToId(null);
                    setReplyText('');
                  }}
                  className='text-[10px] font-bold text-gray-500 uppercase hover:underline'
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}
        {cmt.replies?.map(reply => renderComment(reply, true))}
      </div>
    </div>
  );

  return ReactDOM.createPortal(
    <div
      className='fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm'
      onClick={handleClose}
    >
      <div
        className='animate-in zoom-in relative flex h-full max-h-[650px] w-full max-w-[650px] flex-col rounded-2xl bg-white shadow-2xl duration-200'
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className='relative border-b px-6 py-4 text-center'>
          <h3 className='text-lg font-bold'>
            {author?.name ? `${author.name}'s Post` : 'Post Details'}
          </h3>
          <button
            onClick={handleClose}
            className='absolute top-3 right-4 rounded-full bg-gray-100 p-2 hover:bg-gray-200'
          >
            <IoClose size={22} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className='custom-scrollbar flex-1 overflow-y-auto px-4 pb-4'>
          {post && (
            <div className='mb-2 border-b py-4'>
              <div className='mb-3 flex items-start space-x-3'>
                <Avatar src={author?.avatarURL} onClick={() => {}} />
                <div className='flex-1'>
                  <p className='text-sm font-bold text-gray-900'>
                    {author?.name}
                  </p>
                  <p className='text-[11px] text-gray-500'>
                    {formatTimeAgo(post.createdAt || post.createAt)}
                  </p>
                </div>
              </div>

              {/* Nội dung chữ */}
              <Content description={post.content || post.description} />

              {/* --- PHẦN HÌNH ẢNH GIỐNG LANDING POSTS --- */}
              <div className='mt-3'>
                <PostGallery images={post.imagesUrl} />
              </div>

              {/* Thanh Action Buttons */}
              <div className='mt-4 flex justify-around border-t pt-2'>
                <button className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100'>
                  <IoHappyOutline size={20} /> <span>React</span>
                </button>
                <button className='flex flex-1 items-center justify-center space-x-2 rounded-lg bg-blue-50/50 py-2 text-sm font-semibold text-blue-600'>
                  <IoChatbubbleEllipsesOutline size={20} /> <span>Comment</span>
                </button>
                <button className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100'>
                  <IoShareSocialOutline size={20} /> <span>Share</span>
                </button>
              </div>
            </div>
          )}

          {/* Comments List */}
          <div className='space-y-1'>
            {loading ? (
              <div className='py-10 text-center text-sm text-gray-400 italic'>
                Đang tải...
              </div>
            ) : (
              comments.map(cmt => renderComment(cmt))
            )}
          </div>
        </div>

        {/* Footer Input */}
        <form
          onSubmit={e => handlePostComment(e)}
          className='rounded-b-2xl border-t bg-white p-4'
        >
          <div className='flex items-center space-x-2'>
            <button
              type='button'
              className='rounded-full p-2 text-gray-500 hover:bg-gray-100'
            >
              <IoImageOutline size={24} />
            </button>
            <div className='relative flex-1'>
              <input
                className='w-full rounded-full bg-gray-100 px-5 py-2.5 pr-12 text-sm outline-none focus:ring-1 focus:ring-blue-500'
                placeholder='Write a comment...'
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                disabled={isSubmitting}
              />
              <button
                type='submit'
                disabled={!commentText.trim() || isSubmitting}
                className={`absolute top-2.5 right-3 ${commentText.trim() ? 'text-blue-600' : 'text-gray-300'}`}
              >
                <IoSend size={22} className='rotate-[-45deg]' />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
