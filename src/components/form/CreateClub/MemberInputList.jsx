import { MinusCircle, PlusCircle, Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { clubService } from '../../../services/clubService';
import { userService } from '../../../services/userService';

export default function MemberInputList({
  members,
  onMemberChange,
  onAddMember,
  onRemoveMember,
}) {
  const [roles, setRoles] = useState([]);
  const [rolesLoaded, setRolesLoaded] = useState(false);
  const [presidentRoleId, setPresidentRoleId] = useState(null);

  // THÊM STATE ĐỂ LƯU KẾT QUẢ TÌM KIẾM VÀ QUẢN LÝ DROPDOWN
  const [searchResults, setSearchResults] = useState({}); // { memberId: [user1, user2, ...] }
  const [activeSearchId, setActiveSearchId] = useState(null); // Để kiểm soát dropdown nào đang mở

  // Xử lý khi chọn một user từ dropdown
  const handleUserSelect = useCallback(
    (memberId, selectedUser) => {
      onMemberChange(memberId, 'userId', selectedUser.id);
      onMemberChange(memberId, 'name', selectedUser.name);
      onMemberChange(memberId, 'code', selectedUser.code);
      onMemberChange(memberId, 'role', '');

      // Đóng dropdown sau khi chọn
      setSearchResults(prev => ({ ...prev, [memberId]: [] }));
      setActiveSearchId(null);
    },
    [onMemberChange]
  );

  // ========== TÌM KIẾM NGƯỜI DÙNG ==========
  const handleUserSearch = useCallback(
    async (searchTerm, memberId) => {
      searchTerm = searchTerm.trim();

      // Cho phép gõ, chỉ reset userId/code và không gọi API nếu chưa đủ 3 ký tự
      if (!searchTerm || searchTerm.length < 3) {
        onMemberChange(memberId, 'userId', '');
        onMemberChange(memberId, 'code', '');

        // Hiển thị thông báo trong dropdown
        setSearchResults(prev => ({ ...prev, [memberId]: [] }));
        setActiveSearchId(memberId);
        return;
      }

      try {
        const response = await userService.searchUsers(searchTerm);
        const users = response.data?.content || [];

        // LƯU TOÀN BỘ KẾT QUẢ VÀO STATE
        setSearchResults(prev => ({ ...prev, [memberId]: users }));
        setActiveSearchId(memberId);

        if (users.length === 0) {
          // Nếu không tìm thấy, reset userId và code
          onMemberChange(memberId, 'userId', '');
          onMemberChange(memberId, 'code', '');
        }
        // KHÔNG tự động gán user đầu tiên
      } catch (error) {
        console.error('User search failed:', error);
        setSearchResults(prev => ({ ...prev, [memberId]: [] }));
        onMemberChange(memberId, 'userId', '');
        onMemberChange(memberId, 'code', '');
      }
    },
    [onMemberChange]
  );

  // ========== TẢI ROLES VÀ GÁN ROLE CHO PRESIDENT ==========
  useEffect(() => {
    async function loadRoles() {
      try {
        const data = await clubService.fetchRole();

        const roleList = data.map(r => ({
          value: r.id,
          label: r.name,
        }));
        setRoles(roleList);

        const presidentRole = roleList.find(r => r.label === 'President');
        if (presidentRole) {
          setPresidentRoleId(presidentRole.value);
        }
        setRolesLoaded(true);
      } catch (error) {
        console.error('Failed to load roles:', error);
      }
    }

    loadRoles();
  }, []);

  useEffect(() => {
    if (!rolesLoaded || members.length === 0 || !presidentRoleId) {
      return;
    }

    const presidentMember = members.find(m => m.isPresident);

    if (presidentMember && presidentMember.role !== presidentRoleId) {
      onMemberChange(presidentMember.id, 'role', presidentRoleId);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rolesLoaded, presidentRoleId, members.length]);

  // Xử lý click bên ngoài (nên dùng ref để đóng dropdown, nhưng ta chỉ cần reset activeSearchId)
  useEffect(() => {
    // Bạn có thể cần triển khai logic đóng dropdown chi tiết hơn trong môi trường thực tế
    // Ví dụ: sử dụng useRef và kiểm tra event.target.closest()
  }, []);

  return (
    <div className='space-y-3 border-t pt-4'>
      <h3 className='text-lg font-semibold text-gray-700'>
        Thành viên ban đầu
      </h3>

      {members.map((member, index) => {
        const isPresident = member.isPresident;
        let rolesToDisplay = roles;

        if (!isPresident && rolesLoaded) {
          rolesToDisplay = roles.filter(role => role.value !== presidentRoleId);
        } else if (isPresident && presidentRoleId && rolesLoaded) {
          rolesToDisplay = roles.filter(role => role.value === presidentRoleId);
        } else if (!rolesLoaded) {
          rolesToDisplay = [];
        }

        // Giá trị hiển thị trong ô input
        // Nếu đã có userId (đã chọn), hiển thị Mã - Tên, nếu không, hiển thị giá trị đang gõ (member.name)
        const displayValue = member.userId
          ? `${member.code || 'N/A'} - ${member.name}`
          : member.name;

        // Kiểm tra xem có kết quả tìm kiếm để hiển thị dropdown không
        const currentResults = searchResults[member.id] || [];
        const isDropdownOpen =
          activeSearchId === member.id &&
          (currentResults.length > 0 || member.name.length >= 3);

        return (
          <div
            key={member.id}
            className='relative flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4' // Thêm relative cho dropdown
          >
            <label className='w-40 pt-2 text-sm font-medium'>
              {isPresident ? 'President' : `Thành viên ${index + 1}`}
            </label>

            {/* INPUT/SEARCH FIELD */}
            <div className='relative w-full flex-1'>
              <input
                type='text'
                value={displayValue}
                onChange={e => {
                  if (!isPresident) {
                    // Cập nhật tạm thời name (search term)
                    onMemberChange(member.id, 'name', e.target.value);
                    // GỌI SEARCH API
                    handleUserSearch(e.target.value, member.id);
                  }
                }}
                onFocus={() => setActiveSearchId(member.id)}
                onBlur={() => {
                  // Đóng dropdown sau một khoảng trễ nhỏ để cho phép click vào kết quả
                  setTimeout(() => {
                    setActiveSearchId(null);
                  }, 200);
                }}
                className={`w-full rounded-md border p-2 ${isPresident ? 'bg-gray-100 text-gray-600' : 'bg-white'}`}
                placeholder={
                  isPresident
                    ? 'Tên Chủ tịch CLB'
                    : 'Tìm kiếm Tên hoặc Mã Sinh viên...'
                }
                required={true}
                readOnly={isPresident}
              />

              {!isPresident && (
                <Search
                  size={18}
                  className='pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-400'
                />
              )}

              {/* HIỂN THỊ DROPDOWN KẾT QUẢ TÌM KIẾM */}
              {isDropdownOpen && (
                <div className='absolute z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg'>
                  {currentResults.length > 0 ? (
                    currentResults.map(user => (
                      <div
                        key={user.id}
                        onClick={() => handleUserSelect(member.id, user)}
                        className='cursor-pointer p-2 transition-colors hover:bg-blue-100'
                      >
                        <span>{user.name}</span>
                        <span className='ml-2 text-sm text-gray-500'>
                          ({user.code})
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className='p-2 text-sm text-gray-500'>
                      {member.name.trim().length < 3
                        ? 'Nhập tối thiểu 3 ký tự để tìm kiếm'
                        : 'Không tìm thấy người dùng.'}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* SELECT ROLE */}
            <select
              value={member.role || ''}
              onChange={e => onMemberChange(member.id, 'role', e.target.value)}
              className='w-30 cursor-pointer rounded-md border border-gray-300 p-2 text-sm'
              disabled={isPresident || !rolesLoaded}
            >
              {isPresident && rolesLoaded ? (
                <option key={presidentRoleId} value={presidentRoleId}>
                  President
                </option>
              ) : (
                <option value='' disabled>
                  Chọn vai trò
                </option>
              )}
              {rolesToDisplay.map(role => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>

            {members.length > 1 && !isPresident && (
              <button
                type='button'
                onClick={() => onRemoveMember(member.id)}
                className='p-1 text-red-500 transition hover:text-red-700'
                title='Delete'
              >
                <MinusCircle size={24} />
              </button>
            )}
          </div>
        );
      })}

      <div className='flex justify-start'>
        <button
          type='button'
          onClick={onAddMember}
          className='mt-2 flex items-center text-sm font-medium text-blue-500 transition hover:text-blue-700'
        >
          <PlusCircle className='mr-1' size={20} />
          Thêm thành viên
        </button>
      </div>
    </div>
  );
}
