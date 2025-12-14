import { useEffect, useState } from 'react';
import { postService } from '../../../services/postService';
import LandingPosts from './LandingPosts';
import QuickPostCreator from './QuickPostCreator';

export default function PostListRenderer({ clubId }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        // Thay thế bằng hàm gọi API thực tế của bạn, sử dụng clubId
        const response = await postService.getPostsByClubId(clubId);
        setPosts(response.content || response); // Giả định cấu trúc response
      } catch (err) {
        setError('Không thể tải bài đăng. Vui lòng thử lại.');
        console.error('Lỗi khi tải bài đăng:', err);
      } finally {
        setLoading(false);
      }
    };

    if (clubId) {
      fetchPosts();
    }
  }, [clubId]); // Dependency là clubId

  if (loading) {
    return (
      <div className='p-4 text-center text-gray-500'>Đang tải bài đăng...</div>
    );
  }

  if (error) {
    return <div className='p-4 text-center text-red-500'>{error}</div>;
  }

  if (posts.length === 0) {
    return (
      <div>
        <QuickPostCreator />
        <p className='p-4 text-center text-gray-500'>There are no posts yet.</p>
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      <QuickPostCreator />
      {posts.map(singlePost => (
        <LandingPosts key={singlePost.id} post={singlePost} />
      ))}
    </div>
  );
}
