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
        const presidentRole = roleList.find(r => r.label === 'president');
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
    if (!rolesLoaded || members.length === 0 || roles.length === 0) {
      return; // Đảm bảo roles đã có sẵn
    }

    // 2. Set vai trò President cho thành viên đầu tiên (index 0)
    if (members[0] && members[0].role !== presidentRoleId) {
      onMemberChange(members[0].id, 'role', presidentRoleId);
      console.log('President role set to:', presidentRoleId);
    }
  }, [rolesLoaded, members, presidentRoleId, onMemberChange]); // Chạy lại khi members hoặc roles thay đổi

  return (
    <div className='space-y-3 border-t pt-4'>
      <h3 className='text-lg font-semibold text-gray-700'>
        Thành viên ban đầu
      </h3>

      {members.map((member, index) => {
        const isPresident = index === 0;

        // Lọc danh sách vai trò
        let rolesToDisplay = roles;
        if (!isPresident) {
          // Đối với các thành viên khác, loại bỏ vai trò President khỏi danh sách chọn
          rolesToDisplay = roles.filter(role => role.value !== presidentRoleId);
        } else if (isPresident && presidentRoleId && roles.length > 0) {
          // Đối với President, chỉ hiện thị President (Mặc dù nó bị disabled,
          // nhưng việc chỉ hiển thị President sẽ trông sạch sẽ hơn)
          rolesToDisplay = roles.filter(role => role.value === presidentRoleId);
        }

        // Nếu roles chưa load, hiển thị loading
        if (!rolesLoaded) {
          rolesToDisplay = [];
        }
        return (
          <div
            key={member.id}
            className='flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4'
          >
            <label className='w-40 pt-2 text-sm font-medium'>
              MSSV {index + 1}
            </label>
            <input
              type='text'
              value={member.studentCode}
              onChange={e =>
                onMemberChange(member.id, 'studentCode', e.target.value)
              }
              className='w-full flex-1 rounded-md border border-gray-300 p-2'
              placeholder='Nhập mã sinh viên'
              required={index === 0}
            />

            <select
              value={member.role}
              onChange={e => onMemberChange(member.id, 'role', e.target.value)}
              className='w-30 cursor-pointer rounded-md border border-gray-300 p-2 text-sm'
              disabled={index === 0}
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
