import { NavLink } from 'react-router';

export default function LinkSidebar({ to, icon, description }) {
  return (
    <div className='flex flex-row items-center gap-2 py-2 pb-4 transition-all duration-200 hover:scale-105 hover:font-semibold hover:text-gray-600 active:scale-95'>
      {icon}
      <NavLink
        to={to}
        className={({ isActive }) =>
          isActive
            ? 'font-bold text-blue-600' // style khi đang active
            : 'text-gray-500'
        }
      >
        {description}
      </NavLink>
    </div>
  );
}
