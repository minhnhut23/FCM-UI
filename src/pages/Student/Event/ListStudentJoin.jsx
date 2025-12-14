import { useMemo, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5'; // Import icon tìm kiếm
import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';
import StudentManageTable from '../../../components/management/Member/StudentManageTable';

export default function ListStudentJoin() {
  // 1. Fake Data (Thay thế bằng API fetch data thật)
  const ALL_STUDENTS = Array.from({ length: 120 }, (_, i) => ({
    id: i + 1,
    name: `Nguyễn Văn A ${i + 1}`,
    code: 'CE' + String(i + 1).padStart(6, '0'),
    avatar: `https://i.pravatar.cc/48?img=${(i % 70) + 1}`,
  }));

  // Local state
  const [page, setPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');
  const itemsPerPage = 36;

  // 2. Logic Lọc & Tìm kiếm (Sử dụng useMemo để tối ưu hiệu suất)
  const filteredStudents = useMemo(() => {
    if (!searchKeyword) {
      return ALL_STUDENTS;
    }
    const lowercasedKeyword = searchKeyword.toLowerCase();
    return ALL_STUDENTS.filter(
      student =>
        student.name.toLowerCase().includes(lowercasedKeyword) ||
        student.code.toLowerCase().includes(lowercasedKeyword)
    );
  }, [ALL_STUDENTS, searchKeyword]);

  // 3. Logic Phân trang (Áp dụng trên dữ liệu đã lọc)
  // Reset về trang 1 khi filteredStudents thay đổi
  if (page > 1 && filteredStudents.length <= (page - 1) * itemsPerPage) {
    setPage(1);
  }

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentStudents = filteredStudents.slice(start, start + itemsPerPage);

  // --- Render ---
  return (
    <div className='p-4'>
      {/* Header & Buttons */}
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        <h1 className='text-2xl font-semibold'>
          Danh sách thành viên tham gia
        </h1>
        <div className='flex gap-2'>
          <button className='rounded-lg bg-gray-200 px-3 py-1 text-sm'>
            Thêm thành viên +
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className='relative flex items-center gap-2 px-2 pb-6'>
        <input
          type='text'
          placeholder='Tìm kiếm theo tên hoặc mã sinh viên...'
          value={searchKeyword}
          onChange={e => setSearchKeyword(e.target.value)}
          className='flex-1 rounded-full border px-4 py-2 pr-10 focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
        <IoSearchOutline className='absolute right-4 h-5 w-5 text-gray-400' />
      </div>

      {/* Pagination (Top) */}
      {totalPages > 1 && (
        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {/* Cards grid */}
      {filteredStudents.length > 0 ? (
        <div className='grid grid-cols-1 justify-items-center gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'>
          {currentStudents.map(student => (
            <StudentManageTable key={student.id} student={student} />
          ))}
          {/* Placeholders: Giúp duy trì khoảng cách lưới nhất quán */}
          {Array.from({ length: itemsPerPage - currentStudents.length }).map(
            (_, index) => (
              <div key={`placeholder-${index}`} className='h-12 w-54'></div>
            )
          )}
        </div>
      ) : (
        <div className='py-10 text-center text-gray-500'>
          Không tìm thấy sinh viên nào phù hợp với từ khóa {searchKeyword}.
        </div>
      )}

      {/* Pagination (Bottom) */}
      {totalPages > 1 && (
        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
