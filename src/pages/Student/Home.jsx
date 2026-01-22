// src/pages/Home.jsx
import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef } from 'react';
import LandingPosts from '../../components/common/Frame/LandingPosts';
import { useAuthGuard } from '../../hooks/useAuthGuard'; // 1. Import Hook
import { useFetchPosts } from '../../hooks/useFetchPost';

export default function Home() {
  // 2. Sử dụng Guard ở đây.
  // Nếu muốn mọi user đã đăng nhập đều xem được: useAuthGuard();
  // Nếu chỉ muốn ADMIN xem được: useAuthGuard(['ADMIN']);

  const { isLoading: isAuthLoading } = useAuthGuard([], false);

  const { posts, loading: isPostsLoading, setPosts } = useFetchPosts();
  const parentRef = useRef(null);

  const rowVirtualizer = useVirtualizer({
    count: posts.length,
    estimateSize: () => 630,
    overscan: 5,
    getScrollElement: () =>
      typeof document !== 'undefined' ? document.documentElement : null,
    measureElement:
      typeof window !== 'undefined'
        ? element => element?.getBoundingClientRect().height
        : undefined,
  });

  // 3. Xử lý trạng thái tải (bao gồm cả tải Auth và tải Posts)
  if (isAuthLoading || isPostsLoading)
    return (
      <div className='p-6 text-center text-xl font-medium text-gray-600'>
        Loading...
      </div>
    );
  const handlePostUpdated = updatedPost => {
    setPosts(prevData =>
      prevData.map(post =>
        // Tìm bài viết cũ dựa trên ID và thay thế hoàn toàn bằng bài viết mới từ server
        post.postId === updatedPost.postId ? { ...post, ...updatedPost } : post
      )
    );
  };
  const handlePostDeleted = deletedPostId => {
    setPosts(prev => {
      return prev.filter(post => post.postId !== deletedPostId);
    });
  };
  return (
    <div ref={parentRef}>
      <div
        className='relative'
        style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
      >
        {rowVirtualizer.getVirtualItems().map(vItem => {
          const post = posts[vItem.index];
          if (!post) return null;
          return (
            <div
              key={vItem.key}
              ref={rowVirtualizer.measureElement}
              style={{
                transform: `translateY(${vItem.start}px)`,
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                paddingBottom: '24px', // Tạo khoảng cách giữa các bài post thay vì dùng mb-10
              }}
              className='flex flex-col'
              data-index={vItem.index}
            >
              <LandingPosts
                post={post}
                author={post.author}
                onPostDeleted={handlePostDeleted}
                onPostUpdated={handlePostUpdated}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
