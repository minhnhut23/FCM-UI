import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';
import MemberPlate from '../../../components/management/Club/MemberList/MemberPlate';
import { clubService } from '../../../services/clubService';

export default function ClubMember() {
  const { id } = useParams();

  // States quản lý dữ liệu
  const [allMembers, setAllMembers] = useState([]); // Lưu toàn bộ thành viên tải từ API
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const itemsPerPage = 6; // Hiển thị 6 người trên 1 trang

  // 1. FETCH DATA: Tải toàn bộ thành viên (Sửa API size lớn hoặc bỏ paging ở service)
  const fetchAllData = useCallback(async () => {
    if (!id) return;

    setIsLoading(true);
    setError(null);
    try {
      // Lưu ý: Để search được hết, API này nên trả về toàn bộ thành viên
      // (Ví dụ truyền size: 999 hoặc Backend không phân trang)
      const response = await clubService.fetchClubMembers(id, 0, 999);

      const data = response.content || response; // Xử lý cả Pageable và Array trực tiếp
      const mappedMembers = (data || []).map(m => ({
        id: m.id,
        userId: m.userId,
        name: m.name || 'Unknown',
        code: m.code || 'N/A',
        role: m.clubRole?.toLowerCase(),
        status: m.status,
        joinedDate: m.joinedDate,
      }));

      setAllMembers(mappedMembers);
    } catch (err) {
      console.error('Error:', err);
      setError('Không thể tải danh sách thành viên.');
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // 2. SEARCH LOGIC: Tìm kiếm trên TOÀN BỘ danh sách
  const filteredMembers = useMemo(() => {
    const lowerQuery = query.toLowerCase().trim();
    if (!lowerQuery) return allMembers;

    return allMembers.filter(
      m =>
        m.name.toLowerCase().includes(lowerQuery) ||
        m.code.toLowerCase().includes(lowerQuery)
    );
  }, [allMembers, query]);

  // 3. PAGINATION LOGIC: Cắt mảng filteredMembers để hiển thị theo trang
  const displayMembers = useMemo(() => {
    const startIndex = (page - 1) * itemsPerPage;
    return filteredMembers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredMembers, page]);

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage) || 1;

  // Reset về trang 1 khi người dùng gõ tìm kiếm
  const handleSearchChange = e => {
    setQuery(e.target.value);
    setPage(1);
  };

  // -------------------- ACTIONS --------------------
  const handleActionSuccess = msg => {
    setSuccessMessage(msg);
    fetchAllData(); // Tải lại dữ liệu ngầm sau khi update
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  if (isLoading && allMembers.length === 0) {
    return (
      <div className='flex h-64 items-center justify-center text-lg text-gray-500'>
        <div className='mr-2 h-8 w-8 animate-spin rounded-full border-4 border-orange-500 border-t-transparent'></div>
        Loading members...
      </div>
    );
  }

  return (
    <div className='mx-auto max-w-7xl p-4'>
      {error && (
        <div className='mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600'>
          {error}
        </div>
      )}

      {/* Search Input: Search xuyên trang */}
      <div className='mb-6'>
        <input
          type='text'
          placeholder='Search members by name or student code...'
          value={query}
          onChange={handleSearchChange}
          className='w-full rounded-xl border border-gray-200 p-3 shadow-sm transition-all outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100'
        />
      </div>

      <div className='mb-6 flex items-center justify-between'>
        <p className='text-sm font-medium tracking-wider text-gray-500 uppercase'>
          Result:{' '}
          <span className='font-bold text-orange-600'>
            {filteredMembers.length}
          </span>{' '}
          members
        </p>
        <Link
          to={`/club/${id}/member/requests`}
          className='rounded-xl bg-orange-50 px-4 py-2 text-sm font-bold text-orange-600 hover:bg-orange-100'
        >
          View Requests
        </Link>
      </div>

      {/* Grid hiển thị displayMembers (đã được slice) */}
      <div
        className={`grid grid-cols-1 gap-6 transition-opacity md:grid-cols-2 ${isLoading ? 'opacity-50' : 'opacity-100'}`}
      >
        {displayMembers.length > 0 ? (
          displayMembers.map(student => (
            <MemberPlate
              key={student.id}
              student={student}
              onChangePosition={() => handleActionSuccess('Updated position!')}
              onKickOut={() => handleActionSuccess('Member removed!')}
            />
          ))
        ) : (
          <div className='col-span-full py-20 text-center text-gray-400'>
            No members found for {query}.
          </div>
        )}
      </div>

      {/* Pagination Component: Luôn hiển thị */}
      <div className='mt-10'>
        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={newPage => {
            setPage(newPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>

      {/* Success toast */}
      {successMessage && (
        <div className='fixed right-6 bottom-6 z-50 animate-bounce rounded-xl bg-gray-900 px-6 py-3 text-sm font-bold text-white shadow-2xl'>
          {successMessage}
        </div>
      )}
    </div>
  );
}
