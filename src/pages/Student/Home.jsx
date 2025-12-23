// src/pages/Home.jsx

import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef } from 'react';
import LandingPosts from '../../components/common/Frame/LandingPosts';
import { useFetchPosts } from '../../hooks/useFetchPost';
// Import service và hàm ánh xạ

export default function Home() {
  const { posts, loading } = useFetchPosts();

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
              <LandingPosts post={post} author={post.author} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
