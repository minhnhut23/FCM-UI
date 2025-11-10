// Component này nhận activeTab và TẤT CẢ dữ liệu cần thiết (posts, members, events, fund)
export default function TabNavbar({ tabs, activeTab, onTabChange }) {
  return (
    <div className='flex items-center justify-between rounded-lg bg-white p-2'>
      <div className='flex space-x-1'>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`rounded-2xl px-4 py-2 text-sm font-semibold transition-colors ${
              activeTab === tab
                ? 'bg-gray-700 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <button className='text-xl font-bold text-gray-500 hover:text-black'>
        {/* Icon menu 3 chấm */}
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='24'
          height='24'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='lucide lucide-ellipsis'
        >
          <circle cx='12' cy='12' r='1' />
          <circle cx='19' cy='12' r='1' />
          <circle cx='5' cy='12' r='1' />
        </svg>
      </button>
    </div>
  );
}
