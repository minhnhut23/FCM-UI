import { useEffect, useState } from 'react';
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
import { postService } from '../../services/postService';
import { userService } from '../../services/userService';
import { formatTimeAgo } from '../../utils/formatTimeAgo';
import Content from '../common/Frame/AttachedItem/Content';

export default function CommentModal({ isOpen, onClose, post, author }) {
  // --- AUTH & STATES ---
  const currentUser = useSelector(state => state['auth']?.user);
  const currentUserId = currentUser?.userId || currentUser?.id;

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // States cho Edit & Menu & Reply
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [replyingToId, setReplyingToId] = useState(null);
  const [replyText, setReplyText] = useState('');

  // --- FETCH DATA ---
  const fetchCommentsAndUsers = async () => {
    if (!post?.postId) return;
    try {
      setLoading(true);
      const response = await postService.getCommentsByPostId(post.postId);
      // API của bạn trả về { content: [...] }
      const rawComments = response.content || [];

      // Hàm đệ quy để nạp thông tin User cho cả cmt cha và cmt con (replies)
      const fillUserData = async list => {
        return await Promise.all(
          list.map(async cmt => {
            let userDetails = null;
            try {
              userDetails = await userService.getUserById(cmt.userId);
            } catch (e) {
              console.error();
            }

            // Nếu có replies, nạp user cho replies luôn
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
  };

  useEffect(() => {
    if (isOpen) {
      fetchCommentsAndUsers();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, post?.postId]);

  // --- LOGIC HANDLERS ---
  const canModify = ownerId => String(currentUserId) === String(ownerId);

  const handleDelete = async commentId => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await postService.deleteComment(commentId);
      // Reload để cập nhật đúng cấu trúc cây
      fetchCommentsAndUsers();
      setActiveMenuId(null);
    } catch (error) {
      alert('Delete failed! Check Backend logs (500).');
    }
  };

  const handleUpdate = async commentId => {
    if (!editValue.trim()) return;
    try {
      await postService.updateComment(commentId, editValue);
      setComments(prev => {
        // Hàm cập nhật content trong mảng nested
        const updateInList = list =>
          list.map(c =>
            c.commentId === commentId
              ? { ...c, content: editValue }
              : { ...c, replies: c.replies ? updateInList(c.replies) : [] }
          );
        return updateInList(prev);
      });
      setEditingId(null);
    } catch (error) {
      alert('Update failed!');
    }
  };

  const handlePostComment = async (e, parentId = null) => {
    e.preventDefault();

    // Xác định text và phương thức gửi
    const text = parentId ? replyText : commentText;
    if (!text.trim() || isSubmitting) return;

    try {
      setIsSubmitting(true);

      if (parentId) {
        // TRƯỜNG HỢP REPLY: Dùng API replyComment bạn vừa đưa
        await postService.replyComment(parentId, text);
      } else {
        // TRƯỜNG HỢP CMT MỚI: Dùng API tạo cmt bình thường
        await postService.createComment(post.postId, text);
      }

      // Load lại danh sách để thấy cmt mới/reply mới
      await fetchCommentsAndUsers();

      // Reset các ô nhập
      setCommentText('');
      setReplyText('');
      setReplyingToId(null);
    } catch (error) {
      console.error('Lỗi khi gửi:', error);
      alert('Không thể gửi bình luận. Kiểm tra lại kết nối hoặc quyền hạn!');
    } finally {
      setIsSubmitting(false);
    }
  };
  if (!isOpen) return null;

  // --- RENDER HELPER ---
  const renderComment = (cmt, isReply = false) => (
    <div
      key={cmt.commentId}
      className={`flex space-x-3 ${isReply ? 'mt-3 ml-10' : 'mt-5'}`}
    >
      <img
        src={cmt.user?.avatarURL || 'https://via.placeholder.com/32'}
        className={`${isReply ? 'h-7 w-7' : 'h-9 w-9'} shrink-0 rounded-full border`}
        alt='user'
      />
      <div className='flex-1'>
        <div className='flex items-center space-x-2'>
          <div className='inline-block max-w-[85%] rounded-2xl bg-gray-100 px-4 py-2'>
            <p className='text-xs font-bold text-black'>
              {cmt.user?.name || 'User'}
            </p>
            {editingId === cmt.commentId ? (
              <div className='flex flex-col py-1'>
                <input
                  autoFocus
                  className='border-b border-blue-400 bg-transparent text-sm outline-none'
                  value={editValue}
                  onChange={e => setEditValue(e.target.value)}
                  onKeyDown={e =>
                    e.key === 'Enter' && handleUpdate(cmt.commentId)
                  }
                />
                <button
                  onClick={() => setEditingId(null)}
                  className='mt-1 text-left text-[9px] text-gray-500 uppercase'
                >
                  Cancel
                </button>
              </div>
            ) : (
              <p className='mt-0.5 text-sm text-gray-800'>{cmt.content}</p>
            )}
          </div>

          {/* Menu 3-dots */}
          {canModify(cmt.userId) && (
            <div className='relative'>
              <button
                onClick={() =>
                  setActiveMenuId(
                    activeMenuId === cmt.commentId ? null : cmt.commentId
                  )
                }
                className='rounded-full p-1 text-gray-400 hover:bg-gray-200'
              >
                <IoEllipsisHorizontal size={14} />
              </button>
              {activeMenuId === cmt.commentId && (
                <div className='absolute left-0 z-10 w-24 overflow-hidden rounded-md border bg-white shadow-lg'>
                  <button
                    onClick={() => {
                      setEditingId(cmt.commentId);
                      setEditValue(cmt.content);
                      setActiveMenuId(null);
                    }}
                    className='flex w-full items-center px-3 py-2 text-[11px] hover:bg-gray-50'
                  >
                    <IoPencilOutline className='mr-2' /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(cmt.commentId)}
                    className='flex w-full items-center px-3 py-2 text-[11px] text-red-500 hover:bg-red-50'
                  >
                    <IoTrashOutline className='mr-2' /> Delete
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className='mt-1 ml-2 flex items-center space-x-4 text-[11px] font-bold text-gray-500'>
          <button className='hover:underline'>Like</button>
          {!isReply && (
            <button
              onClick={() => {
                setReplyingToId(cmt.commentId);
                setReplyText(`@${cmt.user?.name} `);
              }}
              className='hover:underline'
            >
              Reply
            </button>
          )}
          <span className='font-normal'>{formatTimeAgo(cmt.createdAt)}</span>
        </div>

        {/* Input for Reply */}
        {replyingToId === cmt.commentId && (
          <form
            onSubmit={e => handlePostComment(e, cmt.commentId)}
            className='animate-in fade-in slide-in-from-top-1 mt-3 flex items-center space-x-2 duration-200'
          >
            <input
              autoFocus
              className='flex-1 rounded-full border bg-gray-50 px-4 py-1.5 text-xs outline-none focus:ring-1 focus:ring-blue-400'
              placeholder='Write a reply...'
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
            />
            <button type='submit' className='text-blue-500'>
              <IoSend size={16} />
            </button>
            <button
              onClick={() => setReplyingToId(null)}
              className='text-[10px] text-gray-400'
            >
              Cancel
            </button>
          </form>
        )}

        {/* Recursive Render Replies */}
        {cmt.replies && cmt.replies.length > 0 && (
          <div className='mt-1'>
            {cmt.replies.map(reply => renderComment(reply, true))}
          </div>
        )}
      </div>
    </div>
  );

  return ReactDOM.createPortal(
    <div
      className='fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm'
      onClick={onClose}
    >
      <div
        className='animate-in zoom-in relative flex h-full max-h-[650px] w-full max-w-[650px] flex-col rounded-2xl bg-white shadow-2xl duration-200'
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className='relative border-b px-6 py-4 text-center'>
          <h3 className='text-lg font-bold'>{author?.name}</h3>
          <button
            onClick={onClose}
            className='absolute top-3 right-4 rounded-full bg-gray-100 p-2 transition hover:bg-gray-200'
          >
            <IoClose size={22} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className='custom-scrollbar flex-1 overflow-y-auto px-4 pb-4'>
          {/* Post Content Area */}
          <div className='py-4'>
            <div className='flex items-start space-x-3'>
              <img
                src={author?.avatarURL}
                className='h-10 w-10 rounded-full border'
                alt='avt'
              />
              <div className='flex-1'>
                <p className='text-sm font-bold'>{author?.name}</p>
                <p className='text-xs text-gray-500'>
                  {formatTimeAgo(post?.createAt)}
                </p>
              </div>
            </div>
            <Content description={post?.content} />
          </div>

          <div className='mb-4 flex justify-around border-y py-1'>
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

          {/* Comment List */}
          {loading ? (
            <div className='py-10 text-center text-gray-400 italic'>
              Loading...
            </div>
          ) : (
            comments.map(cmt => renderComment(cmt))
          )}
        </div>

        {/* Footer Input */}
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
                placeholder='Write a comment...'
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                disabled={isSubmitting}
              />
              <button
                type='submit'
                disabled={!commentText.trim()}
                className={`absolute top-2.5 right-3 transition ${commentText.trim() ? 'scale-110 text-blue-600' : 'text-gray-300'}`}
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
