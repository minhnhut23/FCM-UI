import { MinusCircle, PlusCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { clubService } from '../../../services/clubService';

export default function MemberInputList({
  members,
  onMemberChange,
  onAddMember,
  onRemoveMember,
}) {
  const [roles, setRoles] = useState([]);
  const [rolesLoaded, setRolesLoaded] = useState(false);

  const [presidentRoleId, setPresidentRoleId] = useState(null);

  useEffect(() => {
    async function loadRoles() {
      try {
        const data = await clubService.fetchRole();

        // Chuẩn hoá dữ liệu trả về
        const roleList = data.map(r => ({
          value: r.id,
          label: r.name,
        }));
        setRoles(roleList);
        const presidentRole = roleList.find(r => r.label === 'President');
        if (presidentRole) {
          setPresidentRoleId(presidentRole.value);
        }
        setRolesLoaded(true); // Đánh dấu đã load xong roles
      } catch (error) {
        console.error('Failed to load roles:', error);
      }
    }

    loadRoles();
  }, []);
  useEffect(() => {
    if (!rolesLoaded || members.length === 0 || !presidentRoleId) {
      return; // Đảm bảo roles đã có sẵn và President ID đã được tìm thấy
    }

    // Chỉ gán nếu thành viên đầu tiên chưa có vai trò hoặc vai trò khác President
    if (members[0] && members[0].role !== presidentRoleId) {
      // Hạn chế log spam bằng cách chỉ gọi khi cần thay đổi
      if (members[0].role !== presidentRoleId) {
        onMemberChange(members[0].id, 'role', presidentRoleId);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rolesLoaded, presidentRoleId]); // Bỏ members và onMemberChange khỏi dependency để tránh loop

  return (
    <div className='space-y-3 border-t pt-4'>
      <h3 className='text-lg font-semibold text-gray-700'>
        Thành viên ban đầu
      </h3>

      {members.map((member, index) => {
        const isPresident = index === 0;
        // Lọc danh sách vai trò
        let rolesToDisplay = roles;

        if (!isPresident && rolesLoaded) {
          // Đối với các thành viên khác, loại bỏ vai trò President khỏi danh sách chọn
          rolesToDisplay = roles.filter(role => role.value !== presidentRoleId);
        } else if (isPresident && presidentRoleId && rolesLoaded) {
          // Đối với President, chỉ hiện thị President
          rolesToDisplay = roles.filter(role => role.value === presidentRoleId);
        } else if (!rolesLoaded) {
          // Nếu roles chưa load, hiển thị loading
          rolesToDisplay = [];
        }

        return (
          <div
            key={member.id}
            className='flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4'
          >
            <label className='w-40 pt-2 text-sm font-medium'>
              Student Code {index + 1}
            </label>
            <input
              type='text'
              value={member.studentCode}
              onChange={e =>
                onMemberChange(member.id, 'studentCode', e.target.value)
              }
              className='w-full flex-1 rounded-md border border-gray-300 p-2'
              placeholder='Enter Student Code'
              required={true}
              readOnly={isPresident}
            />

            <select
              value={member.role || ''}
              onChange={e => onMemberChange(member.id, 'role', e.target.value)}
              className='w-30 cursor-pointer rounded-md border border-gray-300 p-2 text-sm'
              disabled={isPresident || !rolesLoaded}
            >
              {rolesToDisplay.map(role => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>

            {members.length > 1 && (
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
          Add member
        </button>
      </div>
    </div>
  );
}
