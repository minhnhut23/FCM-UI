// components/NotificationButton.jsx
import { IoNotificationsOutline } from 'react-icons/io5';

export default function NotificationButton({ onClick, unreadCount }) {
  return (
    <button
      onClick={onClick}
      className='relative flex items-center justify-center transition-transform duration-300 hover:scale-105 hover:cursor-pointer hover:text-orange-500'
    >
      <IoNotificationsOutline className='h-7 w-7' />

      {/* Chấm đỏ thông báo */}
      {unreadCount > 0 && (
        <span className='absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white'>
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}
    </button>
  );
}
