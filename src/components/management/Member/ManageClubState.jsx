import { Plus } from 'lucide-react'; // Thêm icon Plus cho nút New Club
import { Link } from 'react-router-dom'; // 💡 Sửa lại import: Link thường được import từ 'react-router-dom'

export default function ManageStdClubState({
  tabs,
  activeTab,
  onTabChange,
  children,
}) {
  return (
    <div className='rounded-xl bg-white p-6 shadow-lg'>
      {/* HEADER: Nút Create Club + Tabs */}
      <div className='mb-6 flex flex-col border-b pb-4 sm:flex-row sm:items-center sm:justify-between'>
        {/* 1. Nút + New Club (CTA nổi bật) */}
        <Link
          to='/form/createclub'
          className='mb-4 inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-blue-700 hover:shadow-lg sm:mb-0'
        >
          <Plus className='mr-1 h-4 w-4' />
          New Club
        </Link>

        {/* 2. Tabs */}
        <div className='flex flex-wrap justify-end gap-2'>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition duration-150 ease-in-out ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              } `}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className=''>{children}</div>
    </div>
  );
}
