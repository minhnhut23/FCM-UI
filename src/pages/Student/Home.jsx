// src/pages/Home.jsx

import { useVirtualizer } from '@tanstack/react-virtual';
<<<<<<< HEAD
import { useEffect, useRef, useState } from 'react';
import LandingPosts from '../../components/common/Frame/LandingPosts';
import { postService } from '../../services/postService';
import { mapApiToPostProps } from '../../utils/postMapper';
// Import service và hàm ánh xạ
=======
import React from 'react';
import LandingPost from '../../components/common/LandingPosts';

const dummyPosts = [
  // 1. Post không có ảnh
  {
    id: 1,
    title: 'Bài đăng 1: Chỉ có Text',
    role: 'Admin',
    img: `https://i.pravatar.cc/150?u=a1`,
    description:
      'Bài đăng này không kèm theo bất kỳ hình ảnh nào. Dùng để kiểm tra logic hiển thị nội dung cơ bản.',
    images: [],
  },

  // 2. Post có 1 ảnh (Hiển thị ảnh lớn)
  {
    id: 2,
    title: 'Bài đăng 2: Có 1 Ảnh',
    role: 'Member',
    img: `https://i.pravatar.cc/150?u=a2`,
    description:
      'Kiểm tra trường hợp 1 ảnh: ảnh phải hiển thị đầy đủ và không nằm trong grid.',
    images: [
      `https://picsum.photos/seed/a2/600/400`, // Ảnh đơn
    ],
  },

  // 3. Post có 2 ảnh (Grid 1x2 hoặc tùy theo CSS của bạn)
  {
    id: 3,
    title: 'Bài đăng 3: Có 2 Ảnh',
    role: 'Member',
    img: `https://i.pravatar.cc/150?u=a3`,
    description:
      'Kiểm tra trường hợp 2 ảnh: nên hiển thị theo layout 2 cột hoặc 2 hàng.',
    images: [
      `https://picsum.photos/seed/a3-1/300/300`,
      `https://picsum.photos/seed/a3-2/300/300`,
    ],
  },

  // 4. Post có 3 ảnh
  {
    id: 4,
    title: 'Bài đăng 4: Có 3 Ảnh',
    role: 'Member',
    img: `https://i.pravatar.cc/150?u=a4`,
    description: 'Kiểm tra trường hợp 3 ảnh.',
    images: [
      `https://picsum.photos/seed/a4-1/300/300`,
      `https://picsum.photos/seed/a4-2/300/300`,
      `https://picsum.photos/seed/a4-3/300/300`,
    ],
  },

  // 5. Post có 4 ảnh (Max display, không có extraCount)
  {
    id: 5,
    title: 'Bài đăng 5: 4 Ảnh (Full Grid)',
    role: 'Moderator',
    img: `https://i.pravatar.cc/150?u=a5`,
    description:
      'Kiểm tra trường hợp 4 ảnh: đây là giới hạn hiển thị tối đa mà không có overlay.',
    images: [
      `https://picsum.photos/seed/a5-1/300/300`,
      `https://picsum.photos/seed/a5-2/300/300`,
      `https://picsum.photos/seed/a5-3/300/300`,
      `https://picsum.photos/seed/a5-4/300/300`,
    ],
  },

  // 6. Post có 5 ảnh (Bắt đầu hiển thị overlay +1)
  {
    id: 6,
    title: 'Bài đăng 6: 5 Ảnh (Có Overlay +1)',
    role: 'Admin',
    img: `https://i.pravatar.cc/150?u=a6`,
    description:
      'Kiểm tra logic useGallery: Chỉ hiển thị 4 ảnh và ảnh thứ 4 phải có overlay +1.',
    images: [
      `https://picsum.photos/seed/a6-1/300/300`,
      `https://picsum.photos/seed/a6-2/300/300`,
      `https://picsum.photos/seed/a6-3/300/300`,
      `https://picsum.photos/seed/a6-4/300/300`, // Ảnh này sẽ có overlay
      `https://picsum.photos/seed/a6-5/300/300`, // Ảnh bị ẩn
    ],
  },

  // 7. Post có 10 ảnh (Overlay +6)
  {
    id: 7,
    title: 'Bài đăng 7: 10 Ảnh (Overlay +6)',
    role: 'Member',
    img: `https://i.pravatar.cc/150?u=a7`,
    description:
      'Kiểm tra tính toán extraCount với số lượng lớn: (10 - 4) = 6. Overlay phải là +6.',
    images: Array.from({ length: 10 }).map(
      (_, j) => `https://picsum.photos/seed/a7-${j}/300/300`
    ),
  },

  // 8. Thêm vài post ảo để test virtualizer
  ...Array.from({ length: 100 }).map((_, i) => ({
    id: i + 100,
    title: `Post Ảo ${i}`,
    role: 'Member',
    img: `https://i.pravatar.cc/150?u=${i + 100}`,
    description: 'Kiểm tra cuộn mượt mà với useVirtualizer.',
    images: [`https://picsum.photos/seed/${i + 100}/600/400`],
  })),
];
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa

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
              <LandingPost key={post.id} post={post} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
