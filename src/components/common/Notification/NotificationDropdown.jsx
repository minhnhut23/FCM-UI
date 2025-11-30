import { useEffect, useRef, useState } from 'react';
import NotificationButton from './NotificationButton';

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const notifications = [
    {
      message: 'New message from Tech Club',
      date: 'Nov 25, 2025',
    },
    {
      message: 'Eco Day event starts tomorrow',
      date: 'Nov 26, 2025',
    },
    {
      message: 'Reminder: Submit your Hackathon project',
      date: 'Nov 27, 2025',
    },
  ];

  const toggleDropdown = () => setIsOpen(prev => !prev);

  useEffect(() => {
    const handleClickOutside = e => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className='relative' ref={dropdownRef}>
      <NotificationButton onClick={toggleDropdown} />
      {isOpen && (
        <div className='absolute right-0 z-50 mt-2 w-80 rounded-md bg-stone-50 shadow-lg'>
          <div className='flex justify-center rounded-t-md bg-gray-200/2 py-2 font-semibold text-orange-600'>
            Notifications
          </div>
          <ul className='max-h-64 overflow-y-auto rounded-b-md'>
            {notifications.map((note, index) => (
              <li
                key={index}
                className='cursor-pointer px-4 py-2 text-sm text-gray-700 transition-all duration-150 hover:bg-stone-100'
              >
                <div className='font-medium'>{note.message}</div>
                <div className='text-xs text-gray-500'>{note.date}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
