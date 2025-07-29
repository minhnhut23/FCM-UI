import { useAuthCallback } from '../hooks/useAuthCallback';

export default function AuthCallback() {
  useAuthCallback();

  return (
    <div className='flex min-h-screen items-center justify-center'>
      <div className='text-center'>
        <div className='spinner mb-4'></div>
        <p>Đang xử lý đăng nhập...</p>
      </div>
    </div>
  );
}
