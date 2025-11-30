import { useState } from 'react';
import { IoArrowBack, IoEllipsisVertical } from 'react-icons/io5';
import PaginationComponent from '../../../../components/common/Frame/PaginationComponent';
import EventJoinTable from '../../../../components/management/Event/EventJoinTable';

export default function EventJoin() {
  // Create fake data (replace with API data if needed)
  const students = Array.from({ length: 120 }, (_, i) => ({
    id: i + 1,
    name: 'Tên sinh viên',
    code: 'CE' + String(i + 1).padStart(6, '0'),
    avatar: `https://i.pravatar.cc/48?img=${(i % 70) + 1}`,
  }));

  const [page, setPage] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const itemsPerPage = 36;

  // Pagination logic
  const totalPages = Math.ceil(students.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentStudents = students.slice(start, start + itemsPerPage);

  const toggleDropdown = () => {
    setIsDropdownOpen(prev => !prev);
  };

  return (
    <div className='p-4'>
      {/* Rollback Button */}
      <div className=''>
        <button
          className='flex items-center gap-2 rounded-lg px-2 py-1 text-sm transition-transform hover:scale-105 hover:bg-gray-200'
          onClick={() => (window.location.href = '/management/event')}
        >
          <IoArrowBack className='h-5 w-5' />
          Back to event
        </button>
      </div>

      {/* Header, Search, Buttons... */}
      <div
        className='mb-3 flex items-center justify-between px-2 py-3'
        style={{ minHeight: '80px' }}
      >
        <h1 className='text-2xl font-semibold'>Event participant list</h1>
        <div className='relative'>
          <button
            className='rounded-lg px-3 py-1 text-sm'
            onClick={toggleDropdown}
          >
            <IoEllipsisVertical className='h-5 w-5' />
          </button>
          {isDropdownOpen && (
            <div className='absolute right-0 mt-2 w-48 rounded-md bg-white shadow-lg'>
              <ul className='py-1'>
                <li className='cursor-pointer px-4 py-2 hover:bg-gray-100'>
                  Option 1
                </li>
                <li className='cursor-pointer px-4 py-2 hover:bg-gray-100'>
                  Option 2
                </li>
                <li className='cursor-pointer px-4 py-2 hover:bg-gray-100'>
                  Option 3
                </li>
              </ul>
            </div>
          )}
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
      <div className='grid grid-cols-1 justify-items-center gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        {currentStudents.map(student => (
          <EventJoinTable key={student.id} student={student} />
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
