import { useNavigate } from 'react-router';
import Avatar from '../../common/Frame/Avatar';

export default function StudentManageTable({ student }) {
  const navigate = useNavigate();

  return (
    <div className='flex w-54 items-center gap-3 rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md'>
      <Avatar
        src={student.avatar}
        onClick={() => navigate(`/profile/${student.id}`)}
      />

      <div className='flex flex-col'>
        <p className='text-sm leading-tight font-semibold'>{student.name}</p>
        <span className='text-xs text-gray-500'>{student.code}</span>
      </div>
    </div>
  );
}
