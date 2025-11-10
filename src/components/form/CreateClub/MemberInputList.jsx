import { MinusCircle, PlusCircle } from 'lucide-react';

const roles = [
  { value: 'member', label: 'member' },
  { value: 'vice_president', label: 'vice_president' },
  { value: 'treasurer', label: 'treasurer' },
  { value: 'secretary', label: 'secretary' },
];

export default function MemberInputList({
  members,
  onMemberChange,
  onAddMember,
  onRemoveMember,
}) {
  return (
    <div className='space-y-3 border-t pt-4'>
      <h3 className='text-lg font-semibold text-gray-700'>
        Thành viên ban đầu
      </h3>

      {members.map((member, index) => (
        <div
          key={member.id}
          className='flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4'
        >
          <label className='w-40 pt-2 text-sm font-medium'>
            Mã SV #{index + 1}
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
          >
            {roles.map(role => (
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
      ))}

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
