import LandingExplore from '../components/explore/LandingExplore';
import LandingNavbar from '../components/LandingNavbar';
import LandingSidebar from '../components/LandingSidebar';

export default function Explore() {
  return (
    <div className='w-ful flex min-h-screen justify-center gap-3 bg-gray-100 p-3'>
      {/* Sidebar trái */}
      <div className='hidden h-150 w-64 rounded-xl bg-white shadow-md lg:block'>
        <LandingSidebar />
      </div>

      {/* Post */}
      <div className='flex flex-1 flex-col'>
        {/* Navbar */}
        <div className='w-full'>
          <LandingNavbar />
        </div>

        {/* Content + Sidebar phải */}
        <div className='flex flex-1'>
          {/* Content chính */}
          <div className='flex-1 overflow-y-auto py-3'>
            <LandingExplore />
          </div>

          {/* Sidebar phải (nằm dưới navbar, bên phải content) */}
          <div className='hidden w-72 p-4 xl:block'>Sidebar phải</div>
        </div>
      </div>
    </div>
  );
}
