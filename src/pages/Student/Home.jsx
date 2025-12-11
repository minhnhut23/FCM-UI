// src/pages/Home.jsx

import { useVirtualizer } from '@tanstack/react-virtual';
import { useEffect, useRef, useState } from 'react';
import LandingPosts from '../../components/common/Frame/LandingPosts';
import { postService } from '../../services/postService';
import { mapApiToPostProps } from '../../utils/postMapper';
// Import service và hàm ánh xạ

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // KHÔNG CẦN DÙNG useRef cho scrollRef nữa
  // const scrollRef = useRef(null);

  const currentPage = 0;
  const pageSize = 10;

  // Logic gọi API (Giữ nguyên)
  useEffect(() => {
    // ... (logic fetchPosts giữ nguyên) ...
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await postService.getAllPost();
        const mappedPosts = response.content.map(mapApiToPostProps);
        setPosts(mappedPosts);
      } catch (err) {
        setError(err.message || 'Lỗi khi tải bài viết');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [currentPage, pageSize]);
  // LOGIC INIFINITE SCROLL / VIRTUALIZER ĐÃ ĐIỀU CHỈNH
  const parentRef = useRef(null); // Ref mới để đo kích thước container của Posts

  const rowVirtualizer = useVirtualizer({
    count: posts.length,
    estimateSize: () => 630, // Kích thước ước tính
    overscan: 5,
    // THAY ĐỔI LỚN NHẤT: Trỏ getScrollElement tới window
    getScrollElement: () =>
      typeof document !== 'undefined' ? document.documentElement : null, // Khi dùng Window Scroll, cần phải có kích thước của parent element
    // để tính toán vị trí cuộn tương đối
    scrollMargin: parentRef.current?.offsetTop ?? 0,
    measureElement:
      typeof window !== 'undefined'
        ? element => element?.getBoundingClientRect().height
        : undefined,
  });
  // --- Xử lý trạng thái ---
  if (loading)
    return (
      <div className='p-6 text-center text-xl font-medium text-gray-600'>
        Đang tải bài viết...
      </div>
    );
  if (error)
    return (
      <div className='p-6 text-center text-xl font-medium text-red-500'>
        Lỗi: {error}
      </div>
    );
  if (posts.length === 0)
    return (
      <div className='p-6 text-center text-xl font-medium text-gray-500'>
        Không có bài viết nào để hiển thị.
      </div>
    );

  return (
    // LOẠI BỎ ref={scrollRef} và các class cuộn như h-screen overflow-y-auto
    <div ref={parentRef}>
      <div
        className='relative'
        style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
      >
        {rowVirtualizer.getVirtualItems().map(vItem => {
          const post = posts[vItem.index];
          return (
            <div
              key={vItem.key}
              ref={rowVirtualizer.measureElement}
              style={{
                // Vẫn dùng transform, nhưng nó sẽ cuộn tương đối với window
                transform: `translateY(${vItem.start}px)`,
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
              }}
              data-index={vItem.index}
            >
              <LandingPosts key={post.id} post={post} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
