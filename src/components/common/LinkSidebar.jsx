import { NavLink } from 'react-router';

export default function LinkSidebar({ to, icon, description }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 py-2 pb-4 transition-all duration-200 hover:scale-105 active:scale-95 ${isActive ? 'font-bold text-orange-500' : 'text-gray-500'}`
      }
    >
      {/* Icon inherits the NavLink’s text color via currentColor */}
      {icon}
      {description}
    </NavLink>
  );
}
