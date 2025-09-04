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
    <div className='flex min-h-screen w-full flex-col items-center justify-center bg-gray-100'>
      <div className='grid min-h-screen w-full max-w-screen grid-cols-12 grid-rows-8 gap-4 p-5'>
        <div className='col-span-9 col-start-4 row-start-1'>
          <LandingNavbar />
        </div>
        <div className='col-span-3 col-start-1 row-span-8 row-start-1 px-5'>
          <LandingSidebar />
        </div>

        <div className='col-span-3 col-start-10 row-span-7 row-start-2'></div>
        <div className='col-span-6 col-start-4 row-span-7 row-start-2'>
          <LandingPost />
        </div>
      </div>
    </div>
  );
}
