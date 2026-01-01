import { StudentItem } from './StudentItem';

export default function StudentList({
  students = [],
  title = 'Danh sách sinh viên',
  dateRange = '',
  isLoading = false,
  emptyMessage = 'Không có dữ liệu',
}) {
  // Loading state
  if (isLoading) {
    return (
      <div className='flex min-h-[200px] items-center justify-center'>
        <p className='text-gray-500'>Đang tải...</p>
      </div>
    );
  }

  // Empty state
  if (students.length === 0) {
    return (
      <div className='flex min-h-[200px] items-center justify-center'>
        <p className='text-gray-500'>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className='rounded-xl border border-gray-200 bg-white shadow-sm'>
      {/* Header */}
      <div className='flex items-center justify-between border-b border-gray-200 px-4 py-3'>
        <h3 className='text-base font-semibold text-gray-800'>{title}</h3>

        {/* Date Range */}
        {dateRange && (
          <div className='flex items-center gap-2 text-sm text-gray-500'>
            <button className='hover:text-gray-700'>◄</button>
            <span>{dateRange}</span>
            <button className='hover: text-gray-700'>►</button>
          </div>
        )}
      </div>

      {/* List */}
      <div className='overflow-y-auto'>
        {students.map((student, index) => (
          <StudentItem key={student.id || index} student={student} />
        ))}
      </div>
    </div>
  );
}
