import LoginButton from '../components/auth/LoginButton';
import LogoutButton from '../components/auth/LogoutButton';
import { useAuth } from '../hooks/useAuth';

export default function Home() {
  const auth = useAuth();

  if (auth.isAuthenticated) {
    return (
      <div className='flex h-dvh w-dvw items-center justify-center gap-1.5'>
        <LogoutButton className='hover:cursor-pointer' />
      </div>
    );
  } else {
    console.log('No session found!');

    return (
      <div className='flex h-dvh w-dvw items-center justify-center gap-1.5'>
        <LoginButton className='w-sm hover:cursor-pointer' />
      </div>
    );
  }
}
