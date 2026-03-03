import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { IoMenuOutline, IoPerson } from 'react-icons/io5';
import { useNavigate } from 'react-router';
import { useAuth } from '../../../hooks/useAuth';
import LoginButton from '../../auth/LoginButton';
import LogoutButton from '../../auth/LogoutButton';
import ProfileButton from '../../profile/ProfileButton';
import NotificationDropdown from '../Notification/NotificationDropdown';
import SearchBar from './AttachedItem/SearchBar';

// Animation variants
/** @type {import('framer-motion').Variants} */
const dropdownVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -10,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 24,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -10,
    transition: {
      duration: 0.15,
    },
  },
};

/** @type {import('framer-motion').Variants} */
const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: i => ({
    // Xóa : number
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.05,
    },
  }),
};

export default function LandingNavbar({ onMenuClick }) {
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
    <motion.nav
      className='flex items-center rounded-2xl bg-white/80 px-3 py-3 shadow-lg shadow-gray-200/50 backdrop-blur-md sm:px-4'
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Mobile menu button - chỉ hiện trên mobile */}
      <motion.button
        onClick={onMenuClick}
        className='mr-2 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition-colors hover:bg-orange-100 hover:text-orange-600 lg:hidden'
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <IoMenuOutline className='text-2xl' />
      </motion.button>

      {/* Logo for mobile - chỉ hiện trên mobile */}
      <motion.div
        className='mr-3 lg:hidden'
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate('/')}
      >
        <span className='cursor-pointer bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent'>
          FCM
        </span>
      </motion.div>

      {/* Search bar */}
      <div className='flex-1'>
        <SearchBar />
      </div>

      {/* Right section: notification + avatar OR login */}
      <div className='flex items-center justify-end gap-2 sm:gap-4'>
        {isAuthenticated ? (
          <>
            {/* Notification button */}
            <motion.div
              className='flex items-center justify-center'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <NotificationDropdown />
            </motion.div>

            {/* Avatar + Dropdown */}
            <div className='relative' ref={dropdownRef}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {user?.avatarURL ? (
                  <img
                    src={`${user.avatarURL}?t=${Date.now()}`}
                    alt='Avatar'
                    className='h-10 w-10 cursor-pointer rounded-full border-2 border-orange-200 object-cover shadow-md transition-all hover:border-orange-400 hover:shadow-lg'
                    onClick={toggleDropdown}
                  />
                ) : (
                  <div
                    className='flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-gray-200 bg-gradient-to-br from-gray-100 to-gray-200 shadow-md transition-all hover:border-orange-300 hover:shadow-lg'
                    onClick={toggleDropdown}
                  >
                    <IoPerson className='mt-1 h-7 w-7 translate-y-1 text-gray-500' />
                  </div>
                )}
              </motion.div>

              {/* Dropdown menu */}
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    className='absolute right-0 z-50 mt-3 w-56 overflow-hidden rounded-2xl bg-white shadow-xl ring-1 shadow-gray-200/50 ring-gray-100'
                    variants={dropdownVariants}
                    initial='hidden'
                    animate='visible'
                    exit='exit'
                  >
                    {/* User info header */}
                    {user && (
                      <div className='border-b border-gray-100 bg-gradient-to-r from-orange-50 to-transparent px-4 py-3'>
                        <p className='text-sm font-semibold text-gray-800'>
                          {user.name || 'User'}
                        </p>
                        <p className='text-xs text-gray-500'>{user.email}</p>
                      </div>
                    )}

                    <div className='py-2'>
                      <motion.div
                        custom={0}
                        variants={itemVariants}
                        initial='hidden'
                        animate='visible'
                      >
                        <ProfileButton
                          onClick={toggleDropdown}
                          className='w-full px-4 py-2.5 text-left text-sm text-gray-700 transition-colors hover:bg-orange-50 hover:text-orange-600'
                        />
                      </motion.div>

                      <motion.div
                        className='mx-3 my-1 h-px bg-gray-100'
                        custom={1}
                        variants={itemVariants}
                        initial='hidden'
                        animate='visible'
                      />

                      <motion.div
                        custom={2}
                        variants={itemVariants}
                        initial='hidden'
                        animate='visible'
                      >
                        <LogoutButton
                          onLogout={() => {
                            navigate('/');
                          }}
                          className='w-full px-4 py-2.5 text-left text-sm text-gray-700 transition-colors hover:bg-red-50 hover:text-red-600'
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <LoginButton className='rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-orange-500/30 transition-all hover:shadow-xl hover:shadow-orange-500/40 sm:px-6' />
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
