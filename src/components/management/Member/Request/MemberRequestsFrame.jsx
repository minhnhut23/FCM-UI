export default function MemberRequestsFrame({
  tabs,
  activeTab,
  onTabChange,
  children,
}) {
  return (
    <div>
      <div className='mb-3 flex justify-center gap-2'>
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
