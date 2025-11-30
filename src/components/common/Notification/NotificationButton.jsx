import { IoNotificationsOutline } from 'react-icons/io5';

export default function NotificationButton({ onClick }) {
  return (
    <div className='flex h-full items-center'>
      <button
        onClick={onClick}
        className='tap:scale-95 pr-4 transition-colors duration-300 hover:scale-105 hover:text-orange-600'
      >
        <IoNotificationsOutline className='h-7 w-7' />
      </button>
    </div>
  );
}
