/* import LoginButton from '../components/auth/LoginButton';
import LogoutButton from '../components/auth/LogoutButton';
import { useAuth } from '../hooks/useAuth'; */

import { useVirtualizer } from '@tanstack/react-virtual';
import React from 'react';
import LandingPosts from '../../components/common/Frame/LandingPosts';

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

export default function Home() {
  /*   const auth = useAuth();
  if (auth.isAuthenticated) {
    return (
      <div className='flex h-dvh w-dvw items-center justify-center'>
        <LogoutButton className='hover:cursor-pointer' />
      </div>
    );
  } else {
    return (
      <div className='flex h-dvh w-dvw items-center justify-center'>
        <LoginButton className='w-sm hover:cursor-pointer' />
      </div>
    );
  } */
  // The scrollable element for your list

  //FETCH API O DAY NE

  /*   const [posts, setPosts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await postService.getListPost();
        setPosts(data);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Error: {error}</p>;*/
  const scrollRef = React.useRef(null);
  const rowVirtualizer = useVirtualizer({
    count: dummyPosts.length ?? 0,
    estimateSize: () => 630,
    overscan: 5,
    getScrollElement: () => scrollRef.current,
    measureElement:
      typeof window !== 'undefined'
        ? element => element?.getBoundingClientRect().height
        : undefined,
  });
  return (
    <div ref={scrollRef}>
      <div
        className='relative'
        style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
      >
        {rowVirtualizer.getVirtualItems().map(vItem => {
          const post = dummyPosts[vItem.index];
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
