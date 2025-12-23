import { Outlet } from 'react-router';
import LandingNavbar from '../components/common/Frame/LandingNavbar';
import RightSidebar from '../components/common/Frame/RightSidebar';

import LeftSidebar from '../components/common/Frame/LeftSidebar';

export default function memo(LandingPage) {
  console.log('--- Render LandingPage ---'); // Log ở đây
  // chia roll
  return (
    // Toàn bộ trang, sử dụng nền xám nhạt để dễ nhìn hơn
    <div className='flex min-h-screen w-full justify-center gap-2 p-4'>
      {/* Sidebar trái */}
      {/* Đã xóa shadow-md, thêm border và nền trắng để làm nổi bật so với nền trang */}
      <aside className='hidden w-64 lg:block'>
        <div className='sticky top-4 rounded-xl border border-gray-200 bg-white p-4'>
          <LeftSidebar />
        </div>
      </aside>

      {/* Khu vực Nội dung chính (Navbar + Content + Sidebar phải) */}
      <div className='flex max-w-7xl flex-1 flex-col'>
        {' '}
        {/* Giới hạn chiều rộng để dễ đọc hơn */}
        {/* Navbar */}
        {/* Thêm nền trắng và border nhẹ cho Navbar */}
        <div className='sticky top-4 z-20 mb-4 items-center bg-white'>
          <LandingNavbar />
        </div>
        {/* Content + Sidebar phải */}
        <div className='flex flex-1 gap-2'>
          {/* Content chính (Main) */}
          {/* Nền trắng, border nhẹ, tạo khối rõ ràng */}
          <main className='flex-1 rounded-xl'>
            <Outlet />
          </main>

          {/* Sidebar phải */}
          {/* Nền trắng, border nhẹ, tạo khối rõ ràng */}
          <aside className='hidden w-80 xl:block'>
            <div className='sticky top-27 bg-white'>
              <RightSidebar />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
