import { Outlet } from 'react-router';
import LandingNavbar from '../components/common/LandingNavbar';
import LandingSidebar from '../components/common/LandingSidebar';

export default function LandingPage() {
  //chia roll
  return (
    <div className='w-ful flex min-h-screen justify-center gap-3 bg-gray-100 p-3'>
      {/* Sidebar trái */}
      <aside className='hidden h-150 w-64 rounded-xl bg-white shadow-md lg:block'>
        <LandingSidebar />
      </aside>

      {/* Post */}
      <div className='flex flex-1 flex-col'>
        {/* Navbar */}
        <div className='w-full'>
          <LandingNavbar />
        </div>

        {/* Content + Sidebar phải */}
        <div className='flex flex-1'>
          {/* Content chính */}
          <main className='flex-1 overflow-y-auto py-3'>
            <Outlet />
          </main>
          {/* Role-specific actions */}
          {/* {role === 'guest' ? (
                   <div className='hidden w-72 p-4 xl:block'>Quảng cáo</div> //Quảng cáo
                 ) : (
                   <div className='hidden w-72 p-4 xl:block'>Sidebar phải</div> //Sidebar phải
                 )} */}
          {/* // Sẽ sửa thành if else cho side bar phải  */}
          <aside className='hidden w-72 p-4 xl:block'>Sidebar phải</aside>
        </div>
      </div>
    </div>
  );
}
