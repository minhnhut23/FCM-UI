import { motion } from 'framer-motion';

export default function MobileMenuButton({ 
  icon, 
  onClick, 
  position = 'left',
  isOpen = false,
  badge = null 
}) {
  return (
    <motion.button
      onClick={onClick}
      className={`
        fixed bottom-6 z-50 flex h-14 w-14 items-center justify-center
        rounded-full bg-gradient-to-br from-orange-500 to-orange-600 
        text-white shadow-lg shadow-orange-500/30
        transition-all duration-300 
        hover:shadow-xl hover:shadow-orange-500/40
        active:scale-95
        ${position === 'left' ? 'left-4' : 'right-4'}
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        rotate: isOpen ? 90 : 0
      }}
      transition={{ 
        type: 'spring', 
        stiffness: 300, 
        damping: 20 
      }}
    >
      <span className="text-2xl">{icon}</span>
      
      {/* Badge notification */}
      {badge && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold"
        >
          {badge}
        </motion.span>
      )}
    </motion.button>
  );
}
