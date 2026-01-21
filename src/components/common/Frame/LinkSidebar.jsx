import { NavLink } from 'react-router';

export default function LinkSidebar({ to, icon, description }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 ${
          isActive
            ? 'bg-orange-50 text-orange-600'
            : 'text-gray-500 hover:bg-gray-100 hover:text-orange-600'
        } `
      }
    >
      <span className='text-xl'>{icon}</span>
      <span>{description}</span>
    </NavLink>
  );
}
