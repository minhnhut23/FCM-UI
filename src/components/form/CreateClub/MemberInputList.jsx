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
  const [searchResults, setSearchResults] = useState({});
  const [activeSearchId, setActiveSearchId] = useState(null);

  // 1. Fetch roles và nhận diện role "PRESIDENT" không phân biệt hoa thường
  useEffect(() => {
    async function loadRoles() {
      try {
        const data = await clubService.fetchRole();
        const roleList = data.map(r => ({ value: r.id, label: r.name }));
        setRoles(roleList);

        // Sửa ở đây: So sánh in hoa để khớp với dữ liệu từ API
        const pRole = roleList.find(r => r.label.toUpperCase() === 'PRESIDENT');

        if (pRole) setPresidentRoleId(pRole.value);
        setRolesLoaded(true);
      } catch (error) {
        console.error('Failed to load roles:', error);
      }
    }
    loadRoles();
  }, []);

  // 2. Đồng bộ President Role ID
  useEffect(() => {
    if (!rolesLoaded || !presidentRoleId) return;
    const president = members.find(m => m.isPresident);
    if (president && president.role !== presidentRoleId) {
      onMemberChange(president.id, 'role', presidentRoleId);
    }
  }, [rolesLoaded, presidentRoleId, members, onMemberChange]);

  const handleUserSearch = useCallback(
    async (searchTerm, memberId) => {
      const term = searchTerm.trim();
      if (term.length < 3) {
        setSearchResults(prev => ({ ...prev, [memberId]: [] }));
        return;
      }
      try {
        const response = await userService.searchUsers(term);
        setSearchResults(prev => ({
          ...prev,
          [memberId]: response.data?.content || [],
        }));
        setActiveSearchId(memberId);
      } catch (error) {
        console.error('Search failed:', error);
      }
    },
    [onMemberChange]
  );

  const selectUser = (memberId, user) => {
    onMemberChange(memberId, 'userId', user.id);
    onMemberChange(memberId, 'name', user.name); // Lưu tên riêng
    onMemberChange(memberId, 'code', user.code); // Lưu mã riêng
    onMemberChange(memberId, 'role', '');
    setSearchResults(prev => ({ ...prev, [memberId]: [] }));
    setActiveSearchId(null);
  };
  return (
    <div className='space-y-4 border-t pt-6'>
      <h3 className='text-xl font-bold text-gray-800'>Founding Members</h3>
      {members.map((member, index) => (
        <div
          key={member.id}
          className='relative flex flex-col gap-3 sm:flex-row sm:items-center'
        >
          <label className='w-32 text-sm font-bold text-gray-600'>
            {member.isPresident ? 'President' : `Member ${index + 1}`}
          </label>

          <div className='relative flex-1'>
            <input
              type='text'
              // Nếu có userId thì hiện Mã - Tên, nếu không thì hiện giá trị đang gõ
              value={
                member.userId && activeSearchId !== member.id
                  ? `${member.code} - ${member.name}`
                  : member.name
              }
              onChange={e => {
                const newValue = e.target.value;

                // Nếu đang có userId mà người dùng gõ/xóa (muốn chọn người khác)
                if (member.userId) {
                  onMemberChange(member.id, 'userId', null);
                  onMemberChange(member.id, 'code', '');
                }

                // Cập nhật tên đang gõ
                onMemberChange(member.id, 'name', newValue);

                // Gọi search
                handleUserSearch(newValue, member.id);
              }}
              onFocus={() => setActiveSearchId(member.id)}
              onBlur={() => setTimeout(() => setActiveSearchId(null), 200)}
              readOnly={member.isPresident}
              className={`w-full rounded-lg border p-2.5 ${member.isPresident ? 'bg-gray-100 italic' : 'bg-white'}`}
              placeholder={member.isPresident ? '' : 'Search name or ID...'}
            />
            {!member.isPresident && (
              <Search
                size={16}
                className='absolute top-3 right-3 text-gray-400'
              />
            )}

            {activeSearchId === member.id && !member.isPresident && (
              <div className='absolute z-20 mt-1 max-h-48 w-full overflow-y-auto rounded-lg border bg-white shadow-2xl'>
                {(searchResults[member.id] || []).length > 0 ? (
                  searchResults[member.id].map(u => (
                    <div
                      key={u.id}
                      onClick={() => selectUser(member.id, u)}
                      className='cursor-pointer border-b p-3 last:border-0 hover:bg-blue-50'
                    >
                      <p className='text-sm font-semibold'>{u.name}</p>
                      <p className='text-xs text-gray-500'>{u.code}</p>
                    </div>
                  ))
                ) : (
                  <div className='p-3 text-xs text-gray-400'>
                    {member.name.length < 3
                      ? 'Type 3+ chars...'
                      : 'No users found.'}
                  </div>
                )}
              </div>
            )}
          </div>

          <select
            value={member.role}
            onChange={e => onMemberChange(member.id, 'role', e.target.value)}
            disabled={member.isPresident || !rolesLoaded}
            className='w-44 rounded-lg border bg-white p-2.5 text-sm uppercase' // Thêm uppercase để đồng bộ giao diện
          >
            <option value='' disabled>
              Select Role
            </option>
            {roles
              .filter(r =>
                member.isPresident
                  ? r.value === presidentRoleId
                  : r.value !== presidentRoleId
              )
              .map(r => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
          </select>

          {!member.isPresident && (
            <button
              type='button'
              onClick={() => onRemoveMember(member.id)}
              className='text-red-400 hover:text-red-600'
            >
              <MinusCircle size={22} />
            </button>
          )}
        </div>
      ))}
      <button
        type='button'
        onClick={onAddMember}
        className='flex items-center text-sm font-bold text-blue-600 transition-colors hover:text-blue-800'
      >
        <PlusCircle size={18} className='mr-1' /> Add Founder Member
      </button>
    </div>
  );
}
