import { useState } from 'react';
<<<<<<< HEAD
import { IoArrowBack } from 'react-icons/io5';
import PaginationComponent from '../../../../components/common/Frame/AttachedItem/PaginationComponent';
=======
import { IoArrowBack, IoEllipsisVertical } from 'react-icons/io5';
import PaginationComponent from '../../../../components/common/PaginationComponent';
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa
import EventJoinTable from '../../../../components/management/Event/EventJoinTable';
// Thêm icons cần thiết cho các nút hành động
import { Download, FilePlus2 } from 'lucide-react';

export default function EventJoin() {
  // Create fake data (replace with API data if needed)
  const students = Array.from({ length: 120 }, (_, i) => ({
    id: i + 1,
    name: 'Tên sinh viên',
    code: 'CE' + String(i + 1).padStart(6, '0'),
    avatar: `https://i.pravatar.cc/48?img=${(i % 70) + 1}`,
  }));

  const [page, setPage] = useState(1);
  // const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Loại bỏ state dropdown
  const itemsPerPage = 36;
  const totalElements = students.length; // Tổng số lượng phần tử

  // Pagination logic
  const totalPages = Math.ceil(totalElements / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentStudents = students.slice(start, start + itemsPerPage);

  // const toggleDropdown = () => { ... } // Loại bỏ hàm toggleDropdown

  // Giả lập các hàm xử lý Export/Import
  const handleExport = (isTemplate = false) => {
    const type = isTemplate ? 'Template' : 'Data';
    alert(`Thực hiện Export ${type} danh sách tham gia sự kiện.`);
  };

  const handleImport = () => {
    alert('Mở Modal Import Danh sách Tham gia...');
    // Trong thực tế, bạn sẽ mở một Modal Import ở đây
  };

  return (
    <div className='p-4'>
      {/* Rollback Button (Giữ nguyên) */}
      <div className='mb-4'>
        <button
          className='flex items-center gap-2 rounded-lg px-2 py-1 text-sm transition-transform hover:scale-105 hover:bg-gray-200'
          onClick={() => (window.location.href = '/management/event')}
        >
          <IoArrowBack className='h-5 w-5' />
          Back to event detail
        </button>
      </div>

      {/* Header, Search, Buttons... (Sửa lại theo StudentManage) */}
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        {/* 💡 Thêm tổng số lượng vào tiêu đề */}
        <h1 className='text-2xl font-semibold'>
          Event Participation List ({totalElements})
        </h1>
        <div className='flex gap-2'>
          {/* Nút Export template */}
          <button
            onClick={() => handleExport(true)}
            className='flex items-center rounded-lg bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300'
          >
            <Download size={14} className='mr-1' /> Export template
          </button>
          {/* Nút Export Data */}
          <button
            onClick={() => handleExport(false)}
            className='flex items-center rounded-lg bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300'
          >
            <Download size={14} className='mr-1' /> Export Data
          </button>
          {/* Nút Import */}
          <button
            onClick={handleImport}
            className='flex items-center rounded-lg bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700'
          >
            <FilePlus2 size={14} className='mr-1' /> Import
          </button>
        </div>
      </div>

      {/* Search (Giữ nguyên vị trí và style) */}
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
