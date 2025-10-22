export default function ManageStdClubState({
  tabs,
  activeTab,
  onTabChange,
  children,
}) {
  return (
    <div className='p-4'>
      {/* Title + Extra Button */}
      <div className='mb-3 flex items-center'>
        <button className='rounded-lg bg-gray-200 px-3 py-1 text-sm'>
          + New Club
        </button>
      </div>

      {/* Tabs */}
      <div className='mb-3 flex justify-end gap-2'>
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
