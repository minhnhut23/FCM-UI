import { useEffect, useRef, useState } from 'react';
import { IoNotificationsOutline, IoSearchOutline } from 'react-icons/io5';
import { useAuth } from '../../hooks/useAuth';
import LogoutButton from '../auth/LogoutButton';
import ProfileButton from './ProfileButton';

export default function LandingNavbar() {
  const { user, isAuthenticated } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsDropdownOpen(prev => !prev);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className='flex py-3'>
      {/* Search bar */}
      <div className='relative w-3/4 px-6'>
        <button
          type='button'
          className='tap:scale-95 absolute inset-y-0 right-2 flex items-center pr-10 hover:scale-105 hover:text-blue-600'
        >
          <IoSearchOutline className='h-5 w-5' />
        </button>
        <input
          type='text'
          name='search'
          placeholder='Search for clubs, events, or users...'
          className='w-full rounded-full border border-gray-300 bg-white py-3 pr-10 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
      </div>

      {/* Notification + Avatar */}
      <div className='flex w-1/4 items-center justify-between'>
        {/* Notification button on the left */}
        <button className='tap:scale-95 pr-4 transition-colors duration-300 hover:scale-105 hover:text-orange-500'>
          <IoNotificationsOutline className='h-7 w-7' />
        </button>

        {/* Avatar + Dropdown */}
        <div className='relative px-6' ref={dropdownRef}>
          <img
            src={user?.avatar || 'https://i.pravatar.cc/100'}
            alt='Avatar'
            className='h-12 w-12 cursor-pointer rounded-full border border-black'
            onClick={toggleDropdown}
          />
          {isDropdownOpen && (
            <div className='absolute right-0 mt-2 w-48 rounded-md bg-white shadow-lg'>
              {' '}
              <ProfileButton className='w-full px-4 py-2 text-left' />{' '}
              <LogoutButton className='w-full px-4 py-2 text-left' />{' '}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
