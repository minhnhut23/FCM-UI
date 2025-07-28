import LoginButton from '../components/auth/LoginButton';
import LogoutButton from '../components/auth/LogoutButton';

export default function Home() {
  return (
    <div className='w-dvw h-dvh flex justify-center items-center gap-1.5'>
      <LoginButton className='w-sm hover:cursor-pointer' />
      <LogoutButton className='hover:cursor-pointer' />
    </div>
  );
}
