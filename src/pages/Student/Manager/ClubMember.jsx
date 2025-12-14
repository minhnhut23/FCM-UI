import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';
import MemberPlate from '../../../components/management/Club/MemberList/MemberPlate';
import { clubService } from '../../../services/clubService';

export default function ClubMember() {
  // Lấy id từ URL (Giả định id dùng UUID)
  // **Quan trọng: Nếu đường dẫn của bạn là /clubs/members, bạn phải lấy id từ một nơi khác (ví dụ: context, state cha)**
  const { id } = useParams();

  const [page, setPage] = useState(1); // Trang hiện tại (1-based)
  const [query, setQuery] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // API States
  const [apiMembers, setApiMembers] = useState([]); // Danh sách thành viên đã ánh xạ
  const [totalPages, setTotalPages] = useState(1); // Tổng số trang từ API
  const [totalItems, setTotalItems] = useState(0); // Tổng số thành viên từ API
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const itemsPerPage = 20; // Đặt bằng với pageSize trong Pageable của Backend (hiện tại là 20)

  // -------------------- FETCH DATA --------------------
  const fetchMembers = useCallback(async () => {
    if (!id) return;

    setIsLoading(true);
    setError(null);
    try {
      const response = await clubService.fetchClubMembers(
        id,
        page - 1, // API Spring dùng 0-based
        itemsPerPage
      );

      // Ánh xạ dữ liệu API sang định dạng mà MemberPlate mong muốn
      const mappedMembers = (response.content || []).map(m => ({
        id: m.id,
        name: m.name,
        code: m.code, // Sửa: Giữ nguyên khoảng trắng và chỉ chuyển sang chữ thường (lowercase)
        role: m.clubRole?.toLowerCase(), // ĐÃ XÓA .replace(/\s/g, '')
        avatar:
          m.avatarUrl ||
          `https://i.pravatar.cc/100?img=${Math.floor(Math.random() * 70) + 1}`, // Giả định
      }));

      setApiMembers(mappedMembers);
      setTotalPages(response.totalPages || 1);
      setTotalItems(response.totalElements || 0);

      // Đảm bảo trang hiện tại không vượt quá tổng số trang mới
      if (page > response.totalPages && response.totalPages > 0) {
        setPage(response.totalPages);
      } else if (response.totalPages === 0) {
        setPage(1);
      }
    } catch (err) {
      console.error('Error fetching club members:', err);
      setError('Không thể tải danh sách thành viên.');
    } finally {
      setIsLoading(false);
    }
  }, [id, page, query]); // Dependency array

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]); // Gọi lại khi fetchMembers thay đổi

  // -------------------- ACTIONS --------------------

  // Các hàm này cần gọi API PUT/DELETE tương ứng và fetchMembers lại
  const handleChangePosition = async (memberId, newRole) => {
    try {
      // TODO: Gọi API thay đổi vị trí tại đây. Ví dụ:
      // await memberService.changeMemberRole(id, memberId, newRole.toUpperCase());

      await fetchMembers(); // Tải lại dữ liệu sau khi thành công

      setSuccessMessage(`Vị trí đã được cập nhật thành công.`);
      setTimeout(() => setSuccessMessage(''), 4000);
    } catch (error) {
      console.error('Error changing position:', error);
      setError('Lỗi khi thay đổi vị trí thành viên.');
    }
  };

  const handleKickOut = async memberId => {
    const expelled = apiMembers.find(m => m.id === memberId);

    try {
      // TODO: Gọi API loại bỏ thành viên tại đây. Ví dụ:
      // await memberService.kickOutMember(id, memberId);

      await fetchMembers(); // Tải lại dữ liệu sau khi thành công

      if (expelled) {
        setSuccessMessage(`${expelled.name} đã bị loại bỏ thành công.`);
        setTimeout(() => setSuccessMessage(''), 4000);
      }
    } catch (error) {
      console.error('Error kicking out member:', error);
      setError('Lỗi khi loại bỏ thành viên.');
    }
  };

  // -------------------- RENDERING --------------------

  if (isLoading) {
    return (
      <div className='p-6 text-center text-lg text-gray-700'>
        Loading member list...
      </div>
    );
  }

  return (
    <div className='p-4'>
      {error && (
        <div className='mb-4 rounded-lg border border-red-300 bg-red-100 p-3 text-red-700'>
          {error}
        </div>
      )}

      {/* Search Input */}
      <input
        type='text'
        placeholder='Tìm kiếm theo tên hoặc mã số...'
        value={query}
        onChange={e => {
          setQuery(e.target.value);
          setPage(1); // Reset về trang 1 khi tìm kiếm
        }}
        className='mb-4 w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:ring-blue-500'
      />

      {/* Header */}
      <div className='mb-3 px-2 py-3'>
        <div className='flex items-center justify-between'>
          <h2 className='text-lg text-gray-600'>
            Total members: <span className='font-bold'>{totalItems}</span>
          </h2>
          <a
            href={`/club/${id}/member/requests`}
            className='rounded-full bg-gray-100 px-3 py-1 text-sm active:border-gray-300 active:bg-gray-200'
          >
            Request list
          </a>
        </div>
      </div>

      {/* Member plates */}
      <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
        {apiMembers.length > 0 ? (
          apiMembers.map(student => (
            <MemberPlate
              key={student.id}
              student={student}
              onChangePosition={handleChangePosition}
              onKickOut={handleKickOut}
            />
          ))
        ) : (
          <div className='py-10 text-center text-gray-500 md:col-span-2'>
            Không tìm thấy thành viên nào.
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {/* Success toast */}
      {successMessage && (
        <div className='fixed right-4 bottom-4 z-50 rounded-md bg-green-600 px-4 py-2 text-sm text-white shadow-lg'>
          {successMessage}
        </div>
      )}
    </div>
  );
}
