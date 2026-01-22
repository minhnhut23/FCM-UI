import { useEffect, useRef, useState } from 'react';
import { IoPerson } from 'react-icons/io5';

import { useNavigate } from 'react-router';
import { useAuth } from '../../../hooks/useAuth';
import LoginButton from '../../auth/LoginButton';
import LogoutButton from '../../auth/LogoutButton';
import ProfileButton from '../../profile/ProfileButton';
import NotificationDropdown from '../Notification/NotificationDropdown';
import SearchBar from './AttachedItem/SearchBar';

export default function LandingNavbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsDropdownOpen(prev => !prev);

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
    <nav className='flex items-center px-2 py-3'>
      {/* Search bar */}
      <SearchBar />
      {/* Right section: notification + avatar OR login */}
      <div className='flex w-1/3 items-center justify-end'>
        {isAuthenticated ? (
          <>
            {/* Notification button (left side) */}
            <div className='flex items-center justify-center'>
              <NotificationDropdown />
            </div>

            {/* Avatar + Dropdown (right side) */}
            <div className='relative px-6' ref={dropdownRef}>
              {user?.avatarURL ? (
                <img
                  src={`${user.avatarURL}?t=${Date.now()}`}
                  alt='Avatar'
                  className='h-10 w-10 cursor-pointer rounded-full border border-black'
                  onClick={toggleDropdown}
                />
              ) : (
                <div
                  className='flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-gray-500'
                  onClick={toggleDropdown}
                >
                  {/* smaller icon, shifted down */}
                  <IoPerson className='mt-1 h-10 w-10 translate-y-1 text-gray-700' />
                </div>
              )}

              {isDropdownOpen && (
                <div className='absolute right-0 z-10 mt-6 w-48 rounded-md bg-stone-50 shadow-lg'>
                  <div className='py-1'>
                    <ProfileButton
                      onClick={toggleDropdown}
                      className='w-full px-4 py-2 text-left'
                    />
                    <div className='border-t border-gray-300' />
                    <LogoutButton
                      onLogout={() => {
                        navigate('/');
                      }}
                      className='w-full px-4 py-2 text-left'
                    />
                  </div>
                  <div className='border-t border-gray-300' />
                </div>
              )}
            </div>
          </>
        ) : (
          <LoginButton className='mx-auto w-sm hover:cursor-pointer' />
        )}
      </div>
    </nav>
  );
}
