import { useState } from 'react';
import PaginationComponent from '../../../../components/common/Frame/PaginationComponent';
import StudentManageTable from '../../../../components/management/Member/StudentManageTable';

export default function StudentManage() {
  // Create fake data (replace with API data if needed)
  const students = Array.from({ length: 120 }, (_, i) => ({
    id: i + 1,
    name: 'Tên sinh viên',
    code: 'CE' + String(i + 1).padStart(6, '0'),
    avatar: `https://i.pravatar.cc/48?img=${(i % 70) + 1}`,
  }));

  // local state for page
  const [page, setPage] = useState(1);
  const itemsPerPage = 36;

  // --- Pagination logic (STAYS in parent) ---
  const totalPages = Math.ceil(students.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentStudents = students.slice(start, start + itemsPerPage);
  // --- end pagination logic ---

  return (
    <div className='p-4'>
      {/* Header, Search, Buttons... */}
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        <h1 className='text-2xl font-semibold'>Student List</h1>
        <div className='flex gap-2'>
          <button className='rounded-lg bg-gray-200 px-3 py-1 text-sm'>
            Export template
          </button>
          <button className='rounded-lg bg-gray-200 px-3 py-1 text-sm'>
            Export
          </button>
          <button className='rounded-lg bg-gray-200 px-3 py-1 text-sm'>
            Import +
          </button>
        </div>
      </div>

      {/* Search */}
      <div className='flex items-center gap-2 px-2'>
        <input
          type='text'
          placeholder='Search..'
          className='flex-1 rounded-full border px-3 py-1'
        />
      </div>

      {/* Pagination */}
      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Cards grid */}
      <div className='grid grid-cols-1 justify-items-center gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
        {currentStudents.map(student => (
          <StudentManageTable key={student.id} student={student} />
        ))}
        {/* Add placeholders to maintain consistent grid spacing */}
        {Array.from({ length: itemsPerPage - currentStudents.length }).map(
          (_, index) => (
            <div key={`placeholder-${index}`} className='h-12 w-12'></div>
          )
        )}
      </div>

      {/* Pagination: use your reusable component */}
      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
