import { AnimatePresence, motion } from 'framer-motion';
import { IoChatbubbleEllipsesOutline, IoCloseOutline } from 'react-icons/io5';
import { useAuth } from '../../../hooks/useAuth';
import ChatBox from '../../chat/ChatBox';

// Animation variants
const sidebarVariants = {
  hidden: {
    x: '100%',
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    },
  },
};

const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.2,
      duration: 0.3,
    },
  },
};

export default function RightSidebar({ isOpen, onClose, isMobile = false }) {
  const { userRole } = useAuth();

  // Kiểm tra role
  const isAdmin = userRole === 'admin';
  const isStudent = userRole === 'student';
  const isGuest = !userRole || userRole === 'guest';
  const canChat = isAdmin || isStudent;

  const SidebarContent = () => (
    <div className='flex h-full flex-col'>
      {/* Header - chỉ hiện trên mobile */}
      {isMobile && (
        <motion.div
          className='flex items-center justify-between border-b border-gray-200 p-4'
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className='flex items-center gap-2'>
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            >
              <IoChatbubbleEllipsesOutline className='text-2xl text-orange-500' />
            </motion.div>
            <span className='text-lg font-semibold text-gray-700'>Chat</span>
          </div>

          <motion.button
            onClick={onClose}
            className='flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700'
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <IoCloseOutline className='text-2xl' />
          </motion.button>
        </motion.div>
      )}

      {/* Content */}
      <motion.div
        className='flex-1 overflow-hidden'
        variants={contentVariants}
        initial='hidden'
        animate='visible'
      >
        {canChat ? (
          <div className={`h-full ${isMobile ? 'p-4' : ''}`}>
            <div className='h-full rounded-xl border border-gray-200 bg-white shadow-sm'>
              <ChatBox />
            </div>
          </div>
        ) : (
          // Guest view
          <div className='flex h-full flex-col items-center justify-center p-8 text-center'>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className='mb-4 rounded-full bg-orange-100 p-6'
            >
              <IoChatbubbleEllipsesOutline className='text-4xl text-orange-500' />
            </motion.div>
            <h3 className='mb-2 text-lg font-semibold text-gray-700'>
              Join the conversation
            </h3>
            <p className='text-sm text-gray-500'>
              Sign in to chat with other members and stay connected.
            </p>
            {/* <motion.button
              className="mt-4 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-2 text-sm font-medium text-white shadow-lg shadow-orange-500/30 transition-all hover:shadow-xl hover:shadow-orange-500/40"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Sign In
            </motion.button> */}
          </div>
        )}
      </motion.div>
    </div>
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
          className='fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-white shadow-2xl sm:max-w-sm'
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
