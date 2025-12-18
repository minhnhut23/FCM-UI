import { Outlet } from 'react-router';
import LandingNavbar from '../components/common/LandingNavbar';

import LeftSidebar from '../components/common/LeftSidebar';
import RightSidebar from '../components/common/RightSidebar';

<<<<<<< HEAD
import LeftSidebar from '../components/common/Frame/LeftSidebar';

=======
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa
export default function LandingPage() {
  // chia roll
  return (
    // Toàn bộ trang, sử dụng nền xám nhạt để dễ nhìn hơn
    <div className='flex min-h-screen w-full justify-center gap-4 p-4'>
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
        <div className='sticky top-4 z-20 mb-4 rounded-xl border border-gray-200 bg-white'>
          <LandingNavbar />
        </div>
        {/* Content + Sidebar phải */}
        <div className='sticky flex flex-1 gap-4'>
          {/* Content chính (Main) */}
          {/* Nền trắng, border nhẹ, tạo khối rõ ràng */}
          <main className='flex-1 rounded-xl'>
            <Outlet />
          </main>

          {/* Sidebar phải */}
          {/* Nền trắng, border nhẹ, tạo khối rõ ràng */}
          <aside className='hidden w-80 xl:block'>
            <div className='sticky top-4 rounded-xl border border-gray-200 bg-white'>
              <RightSidebar />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
