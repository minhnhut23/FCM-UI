/* import LoginButton from '../components/auth/LoginButton';
import LogoutButton from '../components/auth/LogoutButton';
import { useAuth } from '../hooks/useAuth'; */

import LandingPost from '../../components/common/LandingPost';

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
  return <LandingPost></LandingPost>;
}
