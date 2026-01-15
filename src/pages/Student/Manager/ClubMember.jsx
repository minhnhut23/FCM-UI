import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';
import MemberPlate from '../../../components/management/Club/MemberList/MemberPlate';
import { clubService } from '../../../services/clubService';

export default function ClubMember() {
  const { id } = useParams();

  const [allMembers, setAllMembers] = useState([]);
  const [currentUserRole, setCurrentUserRole] = useState(''); // Lưu role của người đang xem
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const itemsPerPage = 6;

  const fetchAllData = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      // 1. Tải danh sách thành viên
      const response = await clubService.fetchClubMembers(id, 0, 999);
      const data = response.content || response;

      const mappedMembers = (data || []).map(m => ({
        id: m.id,
        userId: m.userId,
        name: m.name || 'Unknown',
        code: m.code || 'N/A',
        role: m.clubRole?.toLowerCase() || 'member',
        status: m.status,
        joinedDate: m.joinedDate,
      }));

      setAllMembers(mappedMembers);

      // 2. Tìm role của chính User hiện tại trong danh sách vừa tải về
      // Giả sử bạn có userId của người đang logged in (lấy từ localStorage hoặc context)
      const loggedInUserId = JSON.parse(localStorage.getItem('user'))?.id;
      const me = mappedMembers.find(m => m.userId === loggedInUserId);
      if (me) {
        setCurrentUserRole(me.role);
      }
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // --- LOGIC PHÂN QUYỀN ---

  // 1. Ai được xem nút "View Requests"? (Bản quản trị: President, Vice President, Treasure)
  const canViewRequests = ['president', 'vice_president', 'treasure'].includes(
    currentUserRole
  );

  // 2. Ai được quyền chỉnh sửa/đuổi thành viên? (Chỉ President)
  const isPresident = currentUserRole === 'president';

  // --- SEARCH & PAGINATION ---
  const filteredMembers = useMemo(() => {
    const lowerQuery = query.toLowerCase().trim();
    return allMembers.filter(
      m =>
        m.name.toLowerCase().includes(lowerQuery) ||
        m.code.toLowerCase().includes(lowerQuery)
    );
  }, [allMembers, query]);

  const displayMembers = useMemo(() => {
    const startIndex = (page - 1) * itemsPerPage;
    return filteredMembers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredMembers, page]);

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage) || 1;

  const handleActionSuccess = msg => {
    setSuccessMessage(msg);
    fetchAllData();
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <div className='mx-auto max-w-7xl p-4'>
      {/* Search Input */}
      <div className='mb-6'>
        <input
          type='text'
          placeholder='Search members by name or student code...'
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className='w-full rounded-xl border border-gray-200 p-3 shadow-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100'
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

        {/* Nút Requests: Chỉ hiện nếu là President/Vice President/Treasure */}
        {canViewRequests && (
          <Link
            to={`/club/${id}/member/requests`}
            className='rounded-xl bg-orange-50 px-4 py-2 text-sm font-bold text-orange-600 hover:bg-orange-100'
          >
            View Requests
          </Link>
        )}
      </div>

      <div
        className={`grid grid-cols-1 gap-6 transition-opacity md:grid-cols-2 ${isLoading ? 'opacity-50' : 'opacity-100'}`}
      >
        {displayMembers.map(student => (
          <MemberPlate
            key={student.id}
            student={student} // Truyền student để hiển thị Tên, Code, Role bình thường
            // QUAN TRỌNG:
            // Nếu là President mới truyền hàm xử lý.
            // Nếu là Member/Vice/Treasure, truyền null.
            // Bên trong MemberPlate, bạn cần check: {onChangePosition && <button>...</button>}
            onChangePosition={
              isPresident
                ? () => handleActionSuccess('Updated position!')
                : null
            }
            onKickOut={
              isPresident ? () => handleActionSuccess('Member removed!') : null
            }
          />
        ))}
      </div>

      <div className='mt-10'>
        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>

      {successMessage && (
        <div className='fixed right-6 bottom-6 z-50 rounded-xl bg-gray-900 px-6 py-3 text-sm font-bold text-white shadow-2xl'>
          {successMessage}
        </div>
      )}
    </div>
  );
}
