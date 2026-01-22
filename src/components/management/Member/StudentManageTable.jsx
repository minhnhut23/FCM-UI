import { IoPerson } from 'react-icons/io5';
import { useNavigate } from 'react-router';

export default function StudentManageTable({ student }) {
  const navigate = useNavigate();
  return (
    <div
      className='flex w-54 items-center gap-3 rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md'
      onClick={() => navigate(`/profile/${student.id}`)}
    >
      {student?.avatarURL ? (
        <img
          src={student.avatarURL}
          alt='Avatar'
          className='h-10 w-10 cursor-pointer rounded-full border border-black'
        />
      ) : (
        <div className='flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-gray-500'>
          {/* smaller icon, shifted down */}
          <IoPerson className='mt-1 h-10 w-10 translate-y-1 text-gray-700' />
        </div>
      )}

      <div className='flex flex-col'>
        <p className='text-sm leading-tight font-semibold'>{student.name}</p>
        <span className='text-xs text-gray-500'>{student.code}</span>
      </div>
    </div>
  );
}
