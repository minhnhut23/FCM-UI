import { useAuth } from '../../../hooks/useAuth';
import ChatBox from '../../chat/ChatBox';

export default function RightSidebar() {
  const { userRole } = useAuth();

  // chia role
  const isRole = roleToCheck => userRole === roleToCheck;
  const isAdmin = isRole('admin');
  const isStudent = isRole('student');
  const isGuest = !userRole || isRole('guest');

  return (
    <div className=''>
      {isAdmin ||
        (isStudent && (
          <div className='rounded-xl border border-gray-200'>
            <ChatBox />
          </div>
        ))}

      {isGuest && <></>}
    </div>
  );
}
