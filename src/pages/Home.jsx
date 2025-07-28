import LoginButton from '../components/auth/LoginButton';

export default function Home() {
  return (
    <div className='w-dvw h-dvh flex justify-center items-center'>
      <LoginButton className='w-sm hover:cursor-pointer' />
    </div>
  );
}
