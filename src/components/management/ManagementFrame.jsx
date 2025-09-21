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
        {extraButton && (
          <button className='rounded-lg bg-gray-200 px-3 py-1 text-sm'>
            {extraButton}
          </button>
        )}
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
      <div className='rounded-md border bg-gray-100 p-6'>{children}</div>
    </div>
  );
}
