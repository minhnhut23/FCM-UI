// components/NotificationDropdown.jsx
import { useEffect, useRef, useState } from 'react';
import NotificationButton from './NotificationButton';

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const notifications = [
    'New message from Tech Club',
    'Eco Day event starts tomorrow',
    'Reminder: Submit your Hackathon project',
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
    <div className='items-center' ref={dropdownRef}>
      <NotificationButton onClick={toggleDropdown} />
      {isOpen && (
        <div className='absolute right-0 z-50 mt-2 w-80 rounded-md bg-stone-50 shadow-lg'>
          <div className='flex justify-center rounded-t-md bg-gray-200/2 py-2 font-semibold text-orange-500'>
            Notifications
          </div>
          <ul className='max-h-64 overflow-y-auto rounded-b-md'>
            {notifications.map((note, index) => (
              <li
                key={index}
                className='cursor-pointer px-4 py-2 text-sm text-gray-700 transition-all duration-150 hover:bg-stone-100'
              >
                {note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
