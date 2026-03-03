import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

// Component hiển thị 1 sinh viên với dropdown CLB
export function StudentItem({ student }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const { name, studentId, avatar, clubs = [] } = student;
  const totalClubs = clubs.length;

  const toggleExpand = () => {
    if (totalClubs > 0) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div className='border-b border-gray-200 last:border-b-0'>
      {/* Row chính - Thông tin sinh viên */}
      <div
        className={`flex items-center justify-between px-4 py-3 ${
          totalClubs > 0 ? 'cursor-pointer hover:bg-gray-50' : ''
        }`}
        onClick={toggleExpand}
      >
        {/* Left - Avatar & Info */}
        <div className='flex items-center gap-3'>
          {/* Avatar */}
          <div className='h-10 w-10 overflow-hidden rounded-full bg-gray-200'>
            {avatar ? (
              <img
                src={avatar}
                alt={name}
                className='h-full w-full object-cover'
              />
            ) : (
              <div className='flex h-full w-full items-center justify-center text-sm font-medium text-gray-500'>
                {name?.charAt(0)?.toUpperCase() || '? '}
              </div>
            )}
          </div>

          {/* Name & ID */}
          <div>
            <p className='text-sm font-medium text-gray-800'>{name}</p>
            <p className='text-xs text-gray-400'>{studentId}</p>
          </div>
        </div>

        {/* Right - Tổng số CLB */}
        <div className='flex items-center gap-2'>
          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${
              totalClubs > 0
                ? 'bg-blue-100 text-blue-600'
                : 'bg-gray-100 text-gray-500'
            }`}
          >
            {totalClubs} CLB
          </span>

          {/* Arrow icon */}
          {totalClubs > 0 && (
            <span className='text-gray-400'>
              {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </span>
          )}
        </div>
      </div>

      {/* Dropdown - Danh sách CLB */}
      {isExpanded && totalClubs > 0 && (
        <div className='border-t border-gray-100 bg-gray-50 px-4 py-2'>
          <div className='ml-12 space-y-2'>
            {clubs.map((club, index) => (
              <div
                key={club.id || index}
                className='flex items-center gap-3 rounded-lg bg-white px-3 py-2 shadow-sm'
              >
                {/* Club Avatar */}
                <div className='h-8 w-8 overflow-hidden rounded-full bg-gray-200'>
                  {club.avatar ? (
                    <img
                      src={club.avatar}
                      alt={club.name}
                      className='h-full w-full object-cover'
                    />
                  ) : (
                    <div className='flex h-full w-full items-center justify-center text-xs font-medium text-gray-500'>
                      {club.name?.charAt(0)?.toUpperCase() || 'C'}
                    </div>
                  )}
                </div>

                {/* Club Name */}
                <span className='text-sm text-gray-700'>{club.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
