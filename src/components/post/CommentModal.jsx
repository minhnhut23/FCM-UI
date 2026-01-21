import { useCallback, useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import {
  IoChatbubbleEllipsesOutline,
  IoClose,
  IoEllipsisHorizontal,
  IoHappyOutline,
  IoImageOutline,
  IoPencilOutline,
  IoSend,
  IoShareSocialOutline,
  IoTrashOutline,
} from 'react-icons/io5';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';
import { postService } from '../../services/postService';
import { userService } from '../../services/userService';
import { formatTimeAgo } from '../../utils/formatTimeAgo';
import Content from '../common/Frame/AttachedItem/Content';
import Avatar from '../common/Frame/Avatar';
import PostGallery from '../gallery/PostGallery';

export default function CommentModal() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const location = useLocation();

  const currentUser = useSelector(state => state['auth']?.user);

  // States cho bình luận
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // States cho Reply
  const [replyingToId, setReplyingToId] = useState(null);
  const [replyText, setReplyText] = useState('');

  // States cho Edit và Menu
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editValue, setEditValue] = useState('');

  // States cho dữ liệu bài viết
  const [postData, setPostData] = useState(location.state?.post || null);
  const [authorData, setAuthorData] = useState(location.state?.author || null);
  const [isFetchingPost, setIsFetchingPost] = useState(false);

  // --- FETCH LOGIC ---
  const fetchPostDetails = useCallback(async () => {
    if (postData) return;
    try {
      setIsFetchingPost(true);
      const postRes = await postService.getPostById(postId);
      setPostData(postRes);
      if (postRes?.userId) {
        const userRes = await userService.getUserById(postRes.userId);
        setAuthorData(userRes);
      }
    } catch (error) {
      console.error('Failed to fetch post details:', error);
    } finally {
      setIsFetchingPost(false);
    }
  }, [postId, postData]);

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
              userDetails = null;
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
    fetchPostDetails();
    if (postId) {
      fetchCommentsAndUsers();
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [postId, fetchPostDetails, fetchCommentsAndUsers]);

  // Đóng menu khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = () => setActiveMenuId(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  // --- ACTIONS ---
  const handleClose = () => {
    const hasPreviousPage = window.history.length > 1;
    const isFromSameOrigin = document.referrer.includes(window.location.origin);
    hasPreviousPage && isFromSameOrigin ? navigate(-1) : navigate('/');
  };

  const handlePostComment = async (e, parentId = null) => {
    if (e) e.preventDefault();
    const text = parentId ? replyText : commentText;
    if (!text.trim() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      if (parentId) await postService.replyComment(parentId, text);
      else await postService.createComment(postId, text);
      await fetchCommentsAndUsers();
      setCommentText('');
      setReplyText('');
      setReplyingToId(null);
    } catch (error) {
      alert('Gửi bình luận thất bại!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteComment = async commentId => {
    if (!window.confirm('Bạn có chắc muốn xóa bình luận này?')) return;
    try {
      await postService.deleteComment(commentId);
      await fetchCommentsAndUsers();
      setActiveMenuId(null);
    } catch (error) {
      alert('Xóa thất bại!');
    }
  };

  const handleUpdateComment = async (e, commentId) => {
    if (e) e.preventDefault();
    if (!editValue.trim() || isSubmitting) return;
    try {
      setIsSubmitting(true);
      await postService.updateComment(commentId, editValue);
      await fetchCommentsAndUsers();
      setEditingCommentId(null);
      setEditValue('');
    } catch (error) {
      alert('Cập nhật thất bại!');
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- RENDER COMMENT COMPONENT ---
  const renderComment = (cmt, isReply = false) => {
    const isOwner = currentUser?.id === cmt.userId;

    return (
      <div
        key={cmt.commentId}
        className={`flex ${isReply ? 'mt-3 ml-11' : 'mt-5'} items-start`}
      >
        <div className='flex-shrink-0'>
          <Avatar
            src={cmt.user?.avatarURL}
            onClick={() => navigate(`/profile/${cmt.user?.id}`)}
          />
        </div>

        <div className='ml-3 min-w-0 flex-1'>
          <div className='group flex items-center gap-2'>
            {editingCommentId === cmt.commentId ? (
              /* GIAO DIỆN KHI ĐANG SỬA */
              <form
                onSubmit={e => handleUpdateComment(e, cmt.commentId)}
                className='flex-1'
              >
                <input
                  autoFocus
                  className='w-full rounded-2xl border-2 border-blue-400 bg-gray-100 px-4 py-2 text-[13px] outline-none'
                  value={editValue}
                  onChange={e => setEditValue(e.target.value)}
                />
                <div className='mt-1 ml-2 flex gap-3 text-[10px] font-bold uppercase'>
                  <button
                    type='submit'
                    className='text-blue-600 hover:underline'
                  >
                    Save
                  </button>
                  <button
                    type='button'
                    onClick={() => setEditingCommentId(null)}
                    className='text-gray-500 hover:underline'
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              /* GIAO DIỆN HIỂN THỊ NỘI DUNG */
              <>
                <div className='inline-block max-w-[95%] rounded-2xl bg-gray-100 px-4 py-2 shadow-sm'>
                  <p className='text-[13px] font-bold text-gray-900'>
                    {cmt.user?.name || 'User'}
                  </p>
                  <p className='mt-1 text-[13px] leading-normal break-words text-gray-800'>
                    {cmt.content}
                  </p>
                </div>

                {isOwner && (
                  <div className='relative'>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        setActiveMenuId(
                          activeMenuId === cmt.commentId ? null : cmt.commentId
                        );
                      }}
                      className='rounded-full p-1.5 text-gray-500 opacity-0 transition-all group-hover:opacity-100 hover:bg-gray-100'
                    >
                      <IoEllipsisHorizontal size={16} />
                    </button>

                    {activeMenuId === cmt.commentId && (
                      <div className='animate-in fade-in zoom-in absolute left-0 z-10 mt-1 w-28 rounded-xl border bg-white p-1 shadow-xl duration-150'>
                        <button
                          className='flex w-full items-center rounded-lg px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50'
                          onClick={() => {
                            setEditingCommentId(cmt.commentId);
                            setEditValue(cmt.content);
                            setActiveMenuId(null);
                          }}
                        >
                          <IoPencilOutline className='mr-2' size={14} /> Edit
                        </button>
                        <button
                          className='flex w-full items-center rounded-lg px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50'
                          onClick={() => handleDeleteComment(cmt.commentId)}
                        >
                          <IoTrashOutline className='mr-2' size={14} /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Dòng Action bên dưới (Reply, Time) */}
          {!editingCommentId && (
            <div className='mt-1 ml-2 flex items-center space-x-4 text-[11px] font-bold text-gray-500'>
              {!isReply && (
                <button
                  onClick={() => {
                    setReplyingToId(cmt.commentId);
                    setReplyText(`@${cmt.user?.name} `);
                  }}
                  className='text-gray-600 hover:underline'
                >
                  Phản hồi
                </button>
              )}
              <span className='font-normal text-gray-400'>
                {formatTimeAgo(cmt.createdAt)}
              </span>
            </div>
          )}

          {/* Form nhập Reply */}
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
                <div className='mt-1 ml-2 flex space-x-3 text-[10px] font-bold uppercase'>
                  <button
                    type='submit'
                    className='text-blue-600 hover:underline'
                  >
                    Send
                  </button>
                  <button
                    type='button'
                    onClick={() => {
                      setReplyingToId(null);
                      setReplyText('');
                    }}
                    className='text-gray-500 hover:underline'
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Đệ quy render Replies */}
          {cmt.replies?.map(reply => renderComment(reply, true))}
        </div>
      </div>
    );
  };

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
            {authorData?.name ? `${authorData.name}'s Post` : 'Post Detail'}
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
          {isFetchingPost ? (
            <div className='py-20 text-center'>
              <div className='inline-block h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-r-transparent'></div>
            </div>
          ) : postData ? (
            <div className='mb-2 border-b py-4'>
              <div className='mb-3 flex items-start space-x-3'>
                <Avatar
                  src={authorData?.avatarURL}
                  onClick={() => navigate(`/profile/${authorData.id}`)}
                />
                <div className='flex-1'>
                  <p className='text-sm font-bold text-gray-900'>
                    {authorData?.name || 'User'}
                  </p>
                  <p className='text-[11px] text-gray-500'>
                    {formatTimeAgo(postData.createdAt || postData.createAt)}
                  </p>
                </div>
              </div>
              <Content description={postData.content || postData.description} />
              <div className='mt-3'>
                <PostGallery images={postData.imagesUrl || []} />
              </div>

              <div className='mt-4 flex justify-around border-t pt-2'>
                <button className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100'>
                  <IoHappyOutline size={20} /> <span>React</span>
                </button>
                <button className='flex flex-1 items-center justify-center space-x-2 rounded-lg bg-blue-50/50 py-2 text-sm font-semibold text-blue-600'>
                  <IoChatbubbleEllipsesOutline size={20} /> <span>Comment</span>
                </button>
                <button className='flex flex-1 items-center justify-center space-x-2 rounded-lg py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100'>
                  <IoShareSocialOutline size={20} /> <span>Share</span>
                </button>
              </div>
            </div>
          ) : (
            <div className='py-10 text-center text-sm text-gray-400'>
              Post not found!
            </div>
          )}
          {/* Comments List */}
          <div className='space-y-1'>
            <h4 className='px-1 pt-2 text-[13px] font-semibold text-gray-500'>
              Comment
            </h4>
            {loading && comments.length === 0 ? (
              <div className='py-10 text-center text-sm italic'>Loading...</div>
            ) : (
              comments.map(cmt => renderComment(cmt))
            )}
          </div>
        </div>

        {/* Bottom Form (Bình luận chính) */}
        <form
          onSubmit={handlePostComment}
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
                placeholder='Write Comment...'
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                disabled={isSubmitting}
              />
              <button
                type='submit'
                disabled={!commentText.trim() || isSubmitting}
                className={`absolute top-2.5 right-3 ${commentText.trim() && !isSubmitting ? 'text-blue-600' : 'text-gray-300'}`}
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
