import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { postService } from '../../../services/postService';
import { userService } from '../../../services/userService';
import LandingPosts from './LandingPosts';
import QuickPostCreator from './QuickPostCreator';

export default function PostListRenderer() {
  const [combinedData, setCombinedData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  console.log('💎 Current ID from Params:', id); // Thêm dòng này
  useEffect(() => {
    let isApiSubscribed = true;

    const fetchPostsAndUsers = async () => {
      setLoading(true);
      try {
        const postResponse = id
          ? await postService.getPostsByClubId(id)
          : await postService.getAllPost();

        // Nếu component đã bị unmount hoặc có effect mới chạy, dừng xử lý data
        if (!isApiSubscribed) return;

        const postsArray = postResponse.content || postResponse || [];
        console.log('Fetched posts:', postsArray);

        // Lấy User (bỏ qua id null)
        const uniqueUserIds = [
          ...new Set(postsArray.map(p => p.userId).filter(id => id)),
        ];

        const userMap = {};
        if (uniqueUserIds.length > 0) {
          const usersResponses = await Promise.all(
            uniqueUserIds.map(id =>
              userService.getUserById(id).catch(() => null)
            )
          );
          usersResponses.forEach(user => {
            if (user) userMap[user.id] = user;
          });
        }

        const mergedData = postsArray.map(post => ({
          ...post,
          author: userMap[post.userId] || null,
        }));

        // Chỉ set state nếu effect này vẫn còn hiệu lực
        if (isApiSubscribed) {
          setCombinedData(mergedData);
        }
      } catch (err) {
        if (isApiSubscribed) setError('Không thể tải bài đăng.');
      } finally {
        if (isApiSubscribed) setLoading(false);
      }
    };

    fetchPostsAndUsers();

    // 2. CLEANUP FUNCTION: Sẽ chạy khi component unmount hoặc clubId đổi
    return () => {
      isApiSubscribed = false;
    };
  }, [id]); // Chỉ phụ thuộc vào clubId

  // --- RENDER ---
  if (loading) return <div className='p-4 text-center'>Đang tải...</div>;
  if (error) return <div className='p-4 text-center text-red-500'>{error}</div>;

  return (
    <div className='space-y-4'>
      <QuickPostCreator />
      {combinedData.map((item, index) => (
        <LandingPosts key={item.id || index} post={item} author={item.author} />
      ))}
    </div>
  );
}
