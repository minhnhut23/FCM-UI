import { Outlet } from 'react-router';
import LandingNavbar from '../components/common/Frame/LandingNavbar';
import RightSidebar from '../components/common/Frame/RightSidebar';

import LeftSidebar from '../components/common/Frame/LeftSidebar';

export default function memo(LandingPage) {
  console.log('--- Render LandingPage ---'); // Log ở đây
  // chia roll
  return (
    // Toàn bộ trang, sử dụng nền xám nhạt để dễ nhìn hơn
    <div className='container mx-auto flex min-h-screen justify-center gap-2 p-4'>
      {/* Sidebar trái */}
      {/* Đã xóa shadow-md, thêm border và nền trắng để làm nổi bật so với nền trang */}
      <aside className='hidden w-64 lg:block'>
        <div className='sticky top-4 rounded-xl border border-gray-200 bg-white p-4 shadow-md'>
          <LeftSidebar />
        </div>
      </aside>

      {/* Khu vực Nội dung chính (Navbar + Content + Sidebar phải) */}
      <div className='flex max-w-7xl flex-1 flex-col'>
        <div className='sticky top-4 z-20 mb-4 items-center rounded-xl'>
          <LandingNavbar isScrolling={false} />
        </div>
        {/* Content + Sidebar phải */}
        <div className='grid flex-1 grid-cols-[1fr_320px] gap-2'>
          {/* Content chính (Main) */}
          {/* Nền trắng, border nhẹ, tạo khối rõ ràng */}
          <main className='rounded-xl'>
            <Outlet />
          </main>

          {/* Sidebar phải */}
          {/* Nền trắng, border nhẹ, tạo khối rõ ràng */}
          <aside className='hidden w-80 xl:block'>
            <div className='sticky top-27 rounded-xl bg-white shadow-md'>
              <RightSidebar />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
