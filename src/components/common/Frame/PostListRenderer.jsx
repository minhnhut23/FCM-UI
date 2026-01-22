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
  const [currentUser, setCurrentUser] = useState(null); // Lưu thông tin người đăng

  // Đưa hàm fetch ra ngoài để dùng lại
  const fetchPostsAndUsers = async isSubscribed => {
    try {
      const postResponse = id
        ? await postService.getPostsByClubId(id)
        : await postService.getAllPost();

      if (!isSubscribed) return;

      const postsArray = postResponse.content || postResponse || [];
      const uniqueUserIds = [
        ...new Set(postsArray.map(p => p.userId).filter(uid => uid)),
      ];

      const userMap = {};
      if (uniqueUserIds.length > 0) {
        const usersResponses = await Promise.all(
          uniqueUserIds.map(uid =>
            userService.getUserById(uid).catch(() => null)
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

      if (isSubscribed) setCombinedData(mergedData);
    } catch (err) {
      if (isSubscribed) setError('Can not load posts.');
    } finally {
      if (isSubscribed) setLoading(false);
    }
  };

  useEffect(() => {
    let isApiSubscribed = true;
    setLoading(true);
    fetchPostsAndUsers(isApiSubscribed);
    return () => {
      isApiSubscribed = false;
    };
  }, [id]);
  useEffect(() => {
    const fetchMe = async () => {
      try {
        const me = await userService.getCurrentUser();
        setCurrentUser(me);
      } catch (err) {
        console.error('Can not load your profile', err);
      }
    };
    fetchMe();
  }, []);
  // Hàm xử lý khi tạo post thành công
  const handlePostCreated = newPostFromServer => {
    const optimisticPost = {
      ...newPostFromServer,
      author: currentUser,
      createdAt: newPostFromServer.createdAt || new Date().toISOString(),
    };
    // đưa lên đầu trang
    setCombinedData(prev => [optimisticPost, ...prev]);
  };
  // PostListRenderer.js
  const handlePostUpdated = updatedPost => {
    setCombinedData(prevData =>
      prevData.map(post =>
        // Tìm bài viết cũ dựa trên ID và thay thế hoàn toàn bằng bài viết mới từ server
        post.postId === updatedPost.postId ? { ...post, ...updatedPost } : post
      )
    );
  };
  const handlePostDeleted = deletedPostId => {
    setCombinedData(prev => {
      return prev.filter(post => post.postId !== deletedPostId);
    });
  };
  if (loading) return <div className='p-4 text-center'>Loading...</div>;
  if (error) return <div className='p-4 text-center text-red-500'>{error}</div>;

  return (
    <div className='space-y-4'>
      {/* Truyền callback xuống con */}
      <QuickPostCreator onPostCreated={handlePostCreated} />

      {combinedData.map((item, index) => (
        <LandingPosts
          key={item.postId || index}
          post={item}
          author={item.author}
          onPostDeleted={handlePostDeleted} // Thêm callback này
          onPostUpdated={handlePostUpdated}
        />
      ))}
    </div>
  );
}
