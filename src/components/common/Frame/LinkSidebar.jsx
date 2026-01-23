import { motion } from 'framer-motion';
import { NavLink } from 'react-router';

export default function LinkSidebar({ to, icon, description }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
          isActive
            ? 'bg-gradient-to-r from-orange-100 to-orange-50 text-orange-600'
            : 'text-gray-500 hover:bg-gray-50 hover:text-orange-600'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {/* Active indicator */}
          {isActive && (
            <motion.div
              className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-orange-500"
              layoutId="activeIndicator"
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
              }}
            />
          )}

          {/* Icon với animation */}
          <motion.span
            className="text-xl transition-transform duration-200 group-hover:scale-110"
            whileHover={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.3 }}
          >
            {icon}
          </motion.span>

          {/* Text */}
          <span className="transition-transform duration-200 group-hover:translate-x-0.5">
            {description}
          </span>

          {/* Hover effect background */}
          <motion.div
            className="absolute inset-0 -z-10 rounded-xl bg-orange-100 opacity-0 transition-opacity duration-200 group-hover:opacity-50"
            initial={false}
          />
        </>
      )}
    </NavLink>
  );
}
