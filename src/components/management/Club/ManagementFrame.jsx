import { Plus } from 'lucide-react';
import { Link } from 'react-router';

export default function ManagementFrame({
  title,
  placeholder,
  tabs,
  activeTab,
  onTabChange,
  extraButton,
  children,
}) {
  return (
    <div className='p-4'>
      {/* Title + Extra Button */}
      <div className='mb-3 flex items-center justify-between'>
        <h2 className='text-lg font-semibold'>{title}</h2>
        <Link
          to={`/management/form/createevt`}
          className='ml-2 inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-blue-700 hover:shadow-lg sm:mb-0'
        >
          <Plus className='mr-1 h-4 w-4' />
          New Event
        </Link>
      </div>

      {/* Search */}
      <div className='mb-3 flex items-center gap-2'>
        <input
          type='text'
          placeholder={placeholder}
          className='flex-1 rounded-full border px-3 py-1'
        />
      </div>

      {/* Tabs */}
      <div className='mb-3 flex gap-2'>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`rounded-full px-3 py-1 text-sm ${
              activeTab === tab ? 'bg-gray-600 text-white' : 'bg-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className=''>{children}</div>
    </div>
  );
}
