import LoginButton from '../components/auth/LoginButton';
import LogoutButton from '../components/auth/LogoutButton';
import { useAuth } from '../hooks/useAuth';
import { useAuthGuard } from '../hooks/useAuthGuard';

export default function Home() {
  const auth = useAuth();
  const guard = useAuthGuard();

  if (guard.isAuthenticated) {
    console.log(auth?.user);

    return (
      <div className='w-dvw h-dvh flex justify-center items-center gap-1.5'>
        <LogoutButton className='hover:cursor-pointer' />
      </div>
    );
  } else {
    console.log('No session found!');

    return (
      <div className='w-dvw h-dvh flex justify-center items-center gap-1.5'>
        <LoginButton className='w-sm hover:cursor-pointer' />
      </div>
    );
  }
}
