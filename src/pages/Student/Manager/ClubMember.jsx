import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';
import MemberPlate from '../../../components/management/Club/MemberList/MemberPlate';
import { useClubPermission } from '../../../hooks/useClubPermission'; // Sử dụng Hook của bạn
import { clubService } from '../../../services/clubService';

export default function ClubMember() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [allMembers, setAllMembers] = useState([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const itemsPerPage = 6;

  // --- ỨNG DỤNG HOOK PHÂN QUYỀN ---
  const {
    isPresident,
    isManager,
    loading: permLoading,
  } = useClubPermission(id);

  const fetchAllData = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    try {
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
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // Logic: President bấm đổi role sẽ chuyển sang trang gửi Form cho Admin
  const handleRequestChangeRole = member => {
    navigate(`/club/${id}/members/${member.id}/request-role-change`, {
      state: { student: member },
    });
  };

  // --- SEARCH & PAGINATION (GIỮ NGUYÊN) ---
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
  // Logic: President bấm kick member
  const handleKickMember = async (memberId, reason) => {
    try {
      // Gọi thẳng service, không bọc lót dư thừa
      await clubService.kickMember(memberId, id, reason);
      handleActionSuccess('Member has been kicked!');
    } catch (error) {
      // Chỉ bắt lỗi ở đây để hiện thông báo Backend trả về
      const serverMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        'Something went wrong';

      Swal.fire({
        title: 'Action Failed',
        text: serverMessage,
        icon: 'error',
        confirmButtonColor: '#ef4444',
      });

      // Re-throw để MemberPlate tắt trạng thái 'isSubmitting'
      throw error;
    }
  };
  if (permLoading)
    return (
      <div className='p-20 text-center text-sm text-gray-400 italic'>
        Checking permissions...
      </div>
    );

  return (
    <div className='mx-auto max-w-7xl p-4'>
      {/* Search Input - TRẢ VỀ MÀU CAM */}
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
        <h2 className='text-sm font-bold tracking-widest text-gray-500 uppercase'>
          Members ({filteredMembers.length})
        </h2>

        {/* LOGIC: isManager thì mới xem được nút View Requests */}
        {isManager && (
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
            student={student}
            // LOGIC: Chỉ President mới có quyền thực hiện
            onChangePosition={
              isPresident ? () => handleRequestChangeRole(student) : null
            }
            onKickOut={
              isPresident
                ? reason => handleKickMember(student.id, reason)
                : null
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
