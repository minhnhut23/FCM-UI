/* import LoginButton from '../components/auth/LoginButton';
import LogoutButton from '../components/auth/LogoutButton';
import { useAuth } from '../hooks/useAuth'; */

import LandingNavbar from '../components/LandingNavbar';
import LandingSidebar from '../components/LandingSidebar';

import LandingPost from '../components/LandingPost';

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
          <div className='max-w-[90%] flex-1 overflow-y-auto py-3'>
            <LandingPost />
          </div>

          {/* Sidebar phải (nằm dưới navbar, bên phải content) */}
          <div className='hidden w-72 p-4 xl:block'>Sidebar phải</div>
        </div>
      </div>
    </div>
  );
}
