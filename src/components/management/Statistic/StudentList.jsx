import { Calendar, MoreHorizontal, User, Users } from 'lucide-react';
import PaginationComponent from '../../common/Frame/AttachedItem/PaginationComponent';

export default function StudentList({
  students,
  isLoading,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  page,
  setPage,
  totalPages,
}) {
  if (isLoading)
    return (
      <div className='flex h-64 items-center justify-center'>
        <div className='h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-600'></div>
      </div>
    );
  const handlePageChange = value => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <div className='w-full rounded-lg border border-slate-200 bg-white shadow-sm'>
      {/* Bảng điều khiển công cụ nhanh */}
      <div className='flex items-center justify-between border-b border-slate-100 bg-slate-50/50 px-6 py-4'>
        <div>
          <h3 className='text-base font-semibold text-slate-800'>
            Báo cáo tổng hợp hoạt động
          </h3>
        </div>
        <div className='flex items-center gap-4'>
          <div className='flex flex-col'>
            <span className='text-[10px] font-bold text-slate-400 uppercase'>
              Từ ngày
            </span>
            <input
              type='date'
              value={startDate}
              onChange={e => {
                setStartDate(e.target.value);
                setPage(1);
              }}
              className='rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 outline-none focus:border-blue-500'
            />
          </div>
          <div className='flex flex-col'>
            <span className='text-[10px] font-bold text-slate-400 uppercase'>
              Đến ngày
            </span>
            <input
              type='date'
              value={endDate}
              onChange={e => {
                setEndDate(e.target.value);
                setPage(1);
              }}
              className='rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 outline-none focus:border-blue-500'
            />
          </div>
        </div>
      </div>

      <div className='overflow-x-auto'>
        <table className='w-full border-collapse'>
          <thead>
            <tr className='border-b border-slate-200 bg-slate-50 text-left'>
              <th className='w-1/4 px-6 py-3 text-xs font-bold tracking-wider text-slate-500 uppercase'>
                <div className='flex items-center gap-2'>
                  <User size={14} /> Student
                </div>
              </th>
              <th className='w-1/3 border-l border-slate-100 px-6 py-3 text-xs font-bold tracking-wider text-slate-500 uppercase'>
                <div className='flex items-center gap-2'>
                  <Users size={14} /> Club
                </div>
              </th>
              <th className='w-1/3 border-l border-slate-100 px-6 py-3 text-xs font-bold tracking-wider text-slate-500 uppercase'>
                <div className='flex items-center gap-2'>
                  <Calendar size={14} /> Event
                </div>
              </th>
              <th className='border-l border-slate-100 px-4 py-3 text-center'></th>
            </tr>
          </thead>
          <tbody className='divide-y divide-slate-100'>
            {students.map(student => (
              <tr
                key={student.id}
                className='transition-colors hover:bg-slate-50/80'
              >
                {/* Cột 1: Thông tin sinh viên */}
                <td className='px-6 py-4 whitespace-nowrap'>
                  <div className='flex flex-col'>
                    <span className='text-sm font-semibold text-slate-700'>
                      {student.name}
                    </span>
                    <span className='font-mono text-xs tracking-tighter text-slate-400'>
                      {student.studentId}
                    </span>
                  </div>
                </td>

                {/* Cột 2: Danh sách CLB */}
                <td className='border-l border-slate-50 px-6 py-4'>
                  <div className='flex flex-wrap gap-1.5'>
                    {student.clubs.length > 0 ? (
                      student.clubs.map(c => (
                        <span
                          key={c.id}
                          className='inline-flex items-center rounded border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600'
                        >
                          {c.name}
                        </span>
                      ))
                    ) : (
                      <span className='text-xs text-slate-300 italic'>N/A</span>
                    )}
                  </div>
                </td>

                {/* Cột 3: Danh sách Sự kiện */}
                <td className='border-l border-slate-50 px-6 py-4'>
                  <div className='flex flex-wrap gap-1.5'>
                    {student.events.length > 0 ? (
                      student.events.map(e => (
                        <span
                          key={e.id}
                          className='inline-flex items-center rounded border border-blue-100 bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700'
                        >
                          {e.name}
                        </span>
                      ))
                    ) : (
                      <span className='text-xs text-slate-300 italic'>
                        Chưa có dữ liệu
                      </span>
                    )}
                  </div>
                </td>

                {/* Cột Action nhỏ */}
                <td className='border-l border-slate-50 px-4 py-4 text-center'>
                  <button className='text-slate-400 hover:text-slate-600'>
                    <MoreHorizontal size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className='border-t border-slate-50 bg-white'>
            <PaginationComponent
              page={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
}
