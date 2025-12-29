// components/NotificationButton.jsx
import { IoNotificationsOutline } from 'react-icons/io5';

export default function NotificationButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className='flex items-center justify-center transition-transform duration-300 hover:scale-105 hover:cursor-pointer hover:text-orange-500'
    >
      <IoNotificationsOutline className='h-7 w-7' />
    </button>
  );
}
