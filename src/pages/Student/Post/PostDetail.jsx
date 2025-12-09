import { MoreHorizontal, Send, Smile } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router';

// Mock data
const mockPost = {
  id: 1,
  clubName: 'Tên CLB',
  author: 'Người đăng',
  date: 'dd/mm/YY',
  content:
    'Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an, tôi không định mình không liên quan tới nhóm này... .',
  image: 'https://picsum.photos/600/300',
  reactions: 0,
  comments: 4,
  shares: 0,
};

const mockComments = [
  {
    id: 1,
    author: 'Người bình luận',
    date: 'dd/mm/YY',
    content:
      'Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an, tôi không định mình không liên quan tới nhóm này... .',
    avatar: null,
  },
  {
    id: 2,
    author: 'Người bình luận',
    date: 'dd/mm/YY',
    content:
      'Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an, tôi không định mình không liên quan tới nhóm này....',
    avatar: null,
  },
  {
    id: 3,
    author: 'Người bình luận',
    date: 'dd/mm/YY',
    content:
      'Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ công an, tôi không định mình không liên quan tới nhóm này....',
    avatar: null,
  },
  {
    id: 4,
    author: 'Người bình luận',
    date: 'dd/mm/YY',
    content: '',
    avatar: null,
  },
];

// Action buttons config
const ACTION_BUTTONS = [
  { key: 'react', label: 'Cảm xúc' },
  { key: 'comment', label: 'Bình luận' },
  { key: 'share', label: 'Chia sẻ' },
];

export default function PostDetail() {
  const { id: postId } = useParams();

  const [post, setPost] = useState(mockPost);
  const [comments, setComments] = useState(mockComments);
  const [commentText, setCommentText] = useState('');

  // Submit comment
  const onSubmitComment = e => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      author: 'Bạn',
      date: new Date().toLocaleDateString('vi-VN'),
      content: commentText,
      avatar: null,
    };

    setComments(prev => [...prev, newComment]);
    setCommentText('');
  };

  const handleAction = action => {
    console.log('Action:', action);
  };

  return (
    <div className=''>
      {/* Post Card */}
      <div className='rounded-xl border border-gray-200 bg-white shadow-sm'>
        {/* Post Header */}
        <div className='flex items-start justify-between p-4'>
          <div className='flex items-center gap-3'>
            {/* Avatar */}
            <div className='h-10 w-10 rounded-full bg-gray-300' />

            {/* Info */}
            <div>
              <p className='text-sm font-semibold text-gray-800'>
                {post.clubName}
                <span className='font-normal text-gray-500'>
                  {' '}
                  • {post.author}
                </span>
              </p>
              <p className='text-xs text-gray-400'>{post.date}</p>
            </div>
          </div>

          {/* More button */}
          <button className='rounded-full p-1 hover:bg-gray-100'>
            <MoreHorizontal size={20} className='text-gray-500' />
          </button>
        </div>

        {/* Post Content */}
        <div className='px-4 pb-3'>
          <p className='text-sm leading-relaxed text-gray-700'>
            {post.content}
          </p>
        </div>

        {/* Post Image */}
        {post.image && (
          <div className='px-4 pb-4'>
            <div className='overflow-hidden rounded-lg bg-gray-200'>
              <img
                src={post.image}
                alt='Post'
                className='h-48 w-full object-cover sm:h-64'
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className='flex items-center justify-center gap-2 border-t border-gray-100 px-4 py-3'>
          {ACTION_BUTTONS.map(action => (
            <button
              key={action.key}
              onClick={() => handleAction(action.key)}
              className='py-1. 5 flex items-center gap-1 rounded-full border border-gray-300 px-4 text-sm text-gray-600 transition-colors hover:bg-gray-50'
            >
              <span className='h-2 w-2 rounded-full bg-gray-400' />
              {action.label}
            </button>
          ))}
        </div>

        {/* Comment Input */}
        <div className='border-t border-gray-100 px-4 py-3'>
          <form onSubmit={onSubmitComment} className='flex items-center gap-2'>
            {/* Avatar */}
            <div className='h-8 w-8 shrink-0 rounded-full bg-gray-300' />

            {/* Emoji button */}
            <button type='button' className='shrink-0'>
              <Smile size={20} className='text-gray-400' />
            </button>

            {/* Input */}
            <input
              type='text'
              placeholder='Nhập bình luận...'
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              className='flex-1 rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
            />

            {/* Send button */}
            <button
              type='submit'
              className='shrink-0 rounded-full p-2 text-gray-500 hover:bg-gray-100'
            >
              <Send size={18} />
            </button>
          </form>
        </div>

        {/* Comments List */}
        <div className='max-h-80 overflow-y-auto border-t border-gray-100'>
          {comments.map(comment => (
            <div key={comment.id} className='flex gap-3 px-4 py-3'>
              {/* Avatar */}
              <div className='h-8 w-8 shrink-0 rounded-full bg-gray-300' />

              {/* Comment Content */}
              <div className='flex-1'>
                <div className='flex items-center gap-2'>
                  <p className='text-sm font-semibold text-gray-800'>
                    {comment.author}
                  </p>
                  <span className='text-xs text-gray-400'>{comment.date}</span>
                </div>
                {comment.content && (
                  <p className='mt-1 text-sm leading-relaxed text-gray-600'>
                    {comment.content}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
