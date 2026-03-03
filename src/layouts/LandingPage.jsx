import { motion } from 'framer-motion';
import { useCallback, useState } from 'react';
import { IoChatbubbleEllipsesOutline } from 'react-icons/io5';
import { Outlet } from 'react-router';
import LandingNavbar from '../components/common/Frame/LandingNavbar';
import LeftSidebar from '../components/common/Frame/LeftSidebar';
import Overlay from '../components/common/Frame/Overlay';
import RightSidebar from '../components/common/Frame/RightSidebar';
import { useAuth } from '../hooks/useAuth';

// Animation variants
const pageVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
      staggerChildren: 0.1,
    },
  },
};

const sidebarContainerVariants = {
  initial: { opacity: 0, x: -20 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const mainContentVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export default function LandingPage() {
  const [isLeftSidebarOpen, setIsLeftSidebarOpen] = useState(false);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);
  const { userRole } = useAuth();

  // Kiểm tra có hiện chat button không
  const canChat = userRole === 'admin' || userRole === 'student';

  // Handlers
  const openLeftSidebar = useCallback(() => setIsLeftSidebarOpen(true), []);
  const closeLeftSidebar = useCallback(() => setIsLeftSidebarOpen(false), []);
  const openRightSidebar = useCallback(() => setIsRightSidebarOpen(true), []);
  const closeRightSidebar = useCallback(() => setIsRightSidebarOpen(false), []);

  const closeAllSidebars = useCallback(() => {
    setIsLeftSidebarOpen(false);
    setIsRightSidebarOpen(false);
  }, []);

  return (
    <motion.div
      className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-orange-50/30'
      variants={pageVariants}
      initial='initial'
      animate='animate'
    >
      {/* Background decoration */}
      <div className='pointer-events-none fixed inset-0 overflow-hidden'>
        <div className='absolute -top-40 -right-40 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl' />
        <div className='absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-orange-100/30 blur-3xl' />
      </div>

      {/* Main container */}
      <div className='relative container mx-auto flex min-h-screen justify-center gap-4 p-4'>
        {/* ========== LEFT SIDEBAR - DESKTOP ========== */}
        <motion.aside
          className='hidden w-64 flex-shrink-0 lg:block'
          variants={sidebarContainerVariants}
        >
          <div className='sticky top-4'>
            <motion.div
              className='rounded-2xl border border-gray-200/80 bg-white/80 p-2 shadow-xl shadow-gray-200/50 backdrop-blur-sm'
              whileHover={{
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
              }}
              transition={{ duration: 0.3 }}
            >
              <LeftSidebar isMobile={false} />
            </motion.div>
          </div>
        </motion.aside>

        {/* ========== MAIN CONTENT AREA ========== */}
        <motion.div
          className='flex max-w-5xl flex-1 flex-col'
          variants={mainContentVariants}
        >
          {/* Navbar */}
          <div className='sticky top-4 z-20 mb-4'>
            <LandingNavbar onMenuClick={openLeftSidebar} />
          </div>

          {/* Content + Right Sidebar Grid */}
          <div className='flex flex-1 gap-4'>
            {/* Main Content */}
            <main className='min-w-0 flex-1'>
              <motion.div
                className='rounded-2xl'
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <Outlet />
              </motion.div>
            </main>

            {/* ========== RIGHT SIDEBAR - DESKTOP ========== */}
            <motion.aside
              className='hidden w-80 flex-shrink-0 xl:block'
              variants={sidebarContainerVariants}
            >
              <div className='sticky top-24'>
                <motion.div
                  className='rounded-2xl bg-white/80 shadow-xl shadow-gray-200/50 backdrop-blur-sm'
                  whileHover={{
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <RightSidebar isMobile={false} />
                </motion.div>
              </div>
            </motion.aside>
          </div>
        </motion.div>
      </div>

      {/* ========== MOBILE FLOATING BUTTONS ========== */}
      {/* Chat button - chỉ hiện cho admin/student */}
      {canChat && (
        <motion.button
          onClick={openRightSidebar}
          className='fixed right-4 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 transition-all hover:shadow-xl hover:shadow-orange-500/40 xl:hidden'
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 20,
            delay: 0.5,
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <IoChatbubbleEllipsesOutline className='text-2xl' />

          {/* Pulse animation */}
          <span className='absolute h-full w-full animate-ping rounded-full bg-orange-400 opacity-20' />
        </motion.button>
      )}

      {/* ========== MOBILE SIDEBARS ========== */}
      {/* Overlay */}
      <Overlay
        isOpen={isLeftSidebarOpen || isRightSidebarOpen}
        onClick={closeAllSidebars}
      />

      {/* Left Sidebar - Mobile */}
      <LeftSidebar
        isOpen={isLeftSidebarOpen}
        onClose={closeLeftSidebar}
        isMobile={true}
      />

      {/* Right Sidebar - Mobile */}
      <RightSidebar
        isOpen={isRightSidebarOpen}
        onClose={closeRightSidebar}
        isMobile={true}
      />
    </motion.div>
  );
}
