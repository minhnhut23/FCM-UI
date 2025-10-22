import Pagination from '@mui/material/Pagination';
import { useState } from 'react';
import StudentManageTable from '../../../../components/management/StudentManageTable';

export default function StudentManage() {
  // Create fake data (replace with API data if needed)
  const students = Array.from({ length: 120 }, (_, i) => ({
    id: i + 1,
    name: 'Tên sinh viên',
    code: 'CE' + String(i + 1).padStart(6, '0'),
    avatar: `https://i.pravatar.cc/48?img=${(i % 70) + 1}`,
  }));

  const [page, setPage] = useState(1);
  const itemsPerPage = 36;

  // Pagination logic
  const totalPages = Math.ceil(students.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentStudents = students.slice(start, start + itemsPerPage);

  return (
    <div className='p-4'>
      {/* Header */}
      <div className='mb-3 flex items-center justify-between'>
        <h1 className='text-lg font-semibold'>Student List</h1>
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
      <div className='mb-3 flex items-center gap-2'>
        <input
          type='text'
          placeholder='Search..'
          className='flex-1 rounded-full border px-3 py-1'
        />
      </div>

      {/* Cards grid */}
      <div className='flex flex-row justify-center gap-5 md:flex-wrap-reverse'>
        {currentStudents.map(student => (
          <StudentManageTable key={student.id} student={student} />
        ))}
      </div>

      {/* Pagination */}
      <div className='flex justify-center'>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, value) => setPage(value)}
          showFirstButton
          showLastButton
        />
      </div>
    </div>
  );
}
