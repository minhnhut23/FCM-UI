import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';
import MemberPlate from '../../../components/management/Club/MemberList/MemberPlate';
import { useClubPermission } from '../../../hooks/useClubPermission';
import { clubService } from '../../../services/clubService';
import { userService } from '../../../services/userService'; // Thêm userService

export default function ClubMember() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [allMembers, setAllMembers] = useState([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null); // State lưu user hiện tại

  const itemsPerPage = 6;

  const {
    isPresident,
    isManager,
    loading: permLoading,
  } = useClubPermission(id);

  // 1. Lấy thông tin User hiện tại khi component mount
  useEffect(() => {
    userService.getCurrentUser().then(setCurrentUser);
  }, []);

  const fetchAllData = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const response = await clubService.fetchClubMembers(id, 0, 999);
      const data = response.content || response;

      const mappedMembers = (data || []).map(m => ({
        id: m.id,
        userId: m.userId, // Lưu userId để so sánh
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

  // --- LOGIC XỬ LÝ SEARCH & PHÂN TRANG GIỮ NGUYÊN ---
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

  // --- CÁC HÀM ACTION GIỮ NGUYÊN ---
  const handleRequestChangeRole = member => {
    navigate(`/club/${id}/members/${member.id}/request-role-change`, {
      state: { student: member },
    });
  };

  const handleKickMember = async (memberId, reason) => {
    try {
      await clubService.kickMember(memberId, id, reason);
      setSuccessMessage('Member has been kicked!');
      fetchAllData();
      setTimeout(() => setSuccessMessage(''), 4000);
    } catch (error) {
      const serverMessage =
        error.response?.data?.message || 'Something went wrong';
      Swal.fire({ title: 'Action Failed', text: serverMessage, icon: 'error' });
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
        <h2 className='text-sm font-bold tracking-widest text-gray-500 uppercase'>
          Members ({filteredMembers.length})
        </h2>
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
        {displayMembers.map(member => {
          // 2. Kiểm tra xem thành viên này có phải là tôi không
          const isMe = member.userId === currentUser?.id;

          return (
            <MemberPlate
              key={member.id}
              // Truyền thêm prop hoặc xử lý trực tiếp name
              student={{
                ...member,
                name: isMe ? `${member.name} (Me)` : member.name,
              }}
              onChangePosition={
                isPresident && !isMe
                  ? () => handleRequestChangeRole(member)
                  : null
              }
              onKickOut={
                isPresident && !isMe
                  ? reason => handleKickMember(member.id, reason)
                  : null
              }
            />
          );
        })}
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
