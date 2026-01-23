import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { HiOutlineUserGroup } from 'react-icons/hi2';
import {
  IoBarChartOutline,
  IoCaretDownOutline,
  IoCheckboxOutline,
  IoCloseOutline,
  IoDocumentTextOutline,
  IoEarthOutline,
  IoPeopleOutline,
  IoSettingsOutline,
} from 'react-icons/io5';
import { useNavigate } from 'react-router';
import { useAuth } from '../../../hooks/useAuth';
import LinkSidebar from './LinkSidebar';

// Animation variants
const sidebarVariants = {
  hidden: {
    x: '-100%',
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
  exit: {
    x: '-100%',
    opacity: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    },
  },
};

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 24,
    },
  },
};

const submenuVariants = {
  hidden: {
    height: 0,
    opacity: 0,
  },
  visible: {
    height: 'auto',
    opacity: 1,
    transition: {
      height: {
        type: 'spring',
        stiffness: 500,
        damping: 30,
      },
      opacity: {
        duration: 0.2,
      },
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
  exit: {
    height: 0,
    opacity: 0,
    transition: {
      height: {
        type: 'spring',
        stiffness: 500,
        damping: 30,
      },
      opacity: {
        duration: 0.15,
      },
    },
  },
};

export default function LeftSidebar({ isOpen, onClose, isMobile = false }) {
  const { isAdmin, isStudent, isGuest } = useAuth();
  const navigate = useNavigate();
  const [isManagementOpen, setIsManagementOpen] = useState(false);

  const toggleManagement = () => {
    setIsManagementOpen(prev => !prev);
  };

  const handleGoHome = () => {
    navigate('/');
    if (isMobile) onClose?.();
  };

  const handleLinkClick = () => {
    if (isMobile) onClose?.();
  };

  const SidebarContent = () => (
    <nav className='flex h-full flex-col items-center space-y-4 p-4 text-gray-500'>
      {/* Header với Close button trên mobile */}
      <div className='flex items-center justify-between'>
        {/* LOGO */}
        <motion.div
          className='flex cursor-pointer py-2'
          onClick={handleGoHome}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className='bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent'>
            FCM
          </span>
        </motion.div>

        {/* Close button - chỉ hiện trên mobile */}
        {isMobile && (
          <motion.button
            onClick={onClose}
            className='flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700'
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <IoCloseOutline className='text-2xl' />
          </motion.button>
        )}
      </div>

      {/* Divider với animation */}
      <motion.div
        className='h-px w-full bg-gradient-to-r from-transparent via-gray-300 to-transparent'
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />

      {/* MENU */}
      <motion.div
        className='flex flex-1 flex-col space-y-2 overflow-y-auto'
        variants={itemVariants}
      >
        {/* ================= ADMIN ================= */}
        {isAdmin && (
          <>
            {/* MANAGEMENT (LEVEL 1) */}
            <motion.div
              onClick={toggleManagement}
              className='flex cursor-pointer items-center justify-between rounded-xl px-3 py-3 text-gray-500 transition-all duration-200 hover:bg-gradient-to-r hover:from-orange-50 hover:to-transparent hover:text-orange-600'
              variants={itemVariants}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className='flex items-center gap-3'>
                <motion.div
                  animate={{ rotate: isManagementOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <IoSettingsOutline className='text-xl' />
                </motion.div>
                <span className='text-sm font-semibold'>Management</span>
              </div>

              <motion.div
                animate={{ rotate: isManagementOpen ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <IoCaretDownOutline
                  className={`text-lg transition-colors duration-200 ${
                    isManagementOpen ? 'text-orange-600' : ''
                  }`}
                />
              </motion.div>
            </motion.div>

            {/* MANAGEMENT SUB-MENU (LEVEL 2) */}
            <AnimatePresence>
              {isManagementOpen && (
                <motion.div
                  className='ml-4 flex flex-col space-y-1 overflow-hidden border-l-2 border-orange-200 pl-4'
                  variants={submenuVariants}
                  initial='hidden'
                  animate='visible'
                  exit='exit'
                >
                  <motion.div variants={itemVariants} onClick={handleLinkClick}>
                    <LinkSidebar
                      to='/management/student'
                      icon={<IoPeopleOutline className='text-base' />}
                      description='Student'
                    />
                  </motion.div>
                  <motion.div variants={itemVariants} onClick={handleLinkClick}>
                    <LinkSidebar
                      to='/management/club'
                      icon={<HiOutlineUserGroup className='text-base' />}
                      description='Club'
                    />
                  </motion.div>
                  <motion.div variants={itemVariants} onClick={handleLinkClick}>
                    <LinkSidebar
                      to='/management/event'
                      icon={<IoCheckboxOutline className='text-base' />}
                      description='Event'
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ADMIN OTHER LINKS */}
            <motion.div className='space-y-1 pt-2' variants={itemVariants}>
              <div onClick={handleLinkClick}>
                <LinkSidebar
                  to='/management/statistic'
                  icon={<IoBarChartOutline />}
                  description='Statistic'
                />
              </div>
              {/* <div onClick={handleLinkClick}>
                <LinkSidebar
                  to='/report'
                  icon={<IoWarningOutline />}
                  description='Report'
                />
              </div> */}
              <div onClick={handleLinkClick}>
                <LinkSidebar
                  to='/management/club/list/application'
                  icon={<IoDocumentTextOutline />}
                  description='Application'
                />
              </div>
            </motion.div>
          </>
        )}

        {/* ================= STUDENT ================= */}
        {isStudent && (
          <motion.div
            className='flex flex-col space-y-1 font-bold'
            variants={itemVariants}
          >
            <div onClick={handleLinkClick}>
              <LinkSidebar
                to='/explore'
                icon={<IoEarthOutline />}
                description='Explore'
              />
            </div>
            <div onClick={handleLinkClick}>
              <LinkSidebar
                to='/stdclb'
                icon={<IoPeopleOutline />}
                description='Club'
              />
            </div>
            <div onClick={handleLinkClick}>
              <LinkSidebar
                to='/event'
                icon={<IoCheckboxOutline />}
                description='Event'
              />
            </div>
          </motion.div>
        )}

        {/* ================= GUEST ================= */}
        {isGuest && (
          <motion.div
            className='flex flex-col space-y-1 font-bold'
            variants={itemVariants}
          >
            <div onClick={handleLinkClick}>
              <LinkSidebar
                to='/explore'
                icon={<IoEarthOutline />}
                description='Explore'
              />
            </div>
            <div onClick={handleLinkClick}>
              <LinkSidebar
                to='/event'
                icon={<IoCheckboxOutline />}
                description='Event'
              />
            </div>
          </motion.div>
        )}
      </motion.div>
    </nav>
  );

  // Desktop version
  if (!isMobile) {
    return <SidebarContent />;
  }

  // Mobile version với full screen overlay
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          className='fixed inset-y-0 left-0 z-50 w-full max-w-xs bg-white shadow-2xl sm:max-w-sm'
          variants={sidebarVariants}
          initial='hidden'
          animate='visible'
          exit='exit'
        >
          <SidebarContent />
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
