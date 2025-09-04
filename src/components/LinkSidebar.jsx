import { NavLink } from "react-router";

export default function LinkSidebar({ to, icon, description }) {
  return (
    <div className="flex flex-row items-center gap-2 pb-4 hover:text-gray-600 hover:font-semibold transition-colors duration-200 py-2 hover:scale-105 tap:scale-95">
      {icon}
      <NavLink href={to}>{description}</NavLink>
    </div>
  );
}
