import { useState } from 'react';
import { IoNotificationsOutline, IoSearchOutline } from 'react-icons/io5';
import { useAuth } from '../../../hooks/useAuth';
import LoginButton from '../../auth/LoginButton';
import LogoutButton from '../../auth/LogoutButton';

export default function LandingNavbar() {
  const { user, isAuthenticated } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(prev => !prev);
  };

  return (
    <nav className='flex py-3'>
      <div className='relative w-2/3 px-6'>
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
      <div className='flex w-1/3 justify-center pr-4'>
        {isAuthenticated ? (
          <div className='relative flex items-center'>
            <button className='tap:scale-95 pr-4 transition-colors duration-300 hover:scale-105 hover:text-blue-300'>
              <IoNotificationsOutline className='h-7 w-7' />
            </button>
            <div className='relative'>
              <img
                src={user?.avatar || 'https://i.pravatar.cc/100'}
                alt='Avatar'
                className='h-12 w-12 cursor-pointer rounded-full border border-black'
                onClick={toggleDropdown}
              />
              {isDropdownOpen && (
                <div className='absolute right-0 mt-2 w-48 rounded-md bg-white shadow-lg'>
                  <div className='py-1'>
                    <LogoutButton className='w-full px-4 py-2 text-left' />
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <LoginButton className='w-sm hover:cursor-pointer' />
        )}
      </div>
    </nav>
  );
}
