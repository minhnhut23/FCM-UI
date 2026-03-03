export default function ReportTicket({ student, role, onDetailClick }) {
  const roleColor =
    role === 'Post'
      ? 'text-yellow-500'
      : role === 'Comment'
        ? 'text-neutral-500'
        : '';

  return (
    <div className='flex w-full items-center justify-between gap-3 rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md'>
      <div className='flex items-center gap-3'>
        <img
          src={student.avatar}
          alt='Avatar'
          className='h-16 w-16 rounded-full border border-gray-200 shadow-sm'
        />
        <div className='flex flex-col'>
          <p className='text-md leading-tight font-semibold'>
            {student.name}{' '}
            <span className={`ml-2 text-sm ${roleColor}`}>{role}</span>
          </p>
          <span className='text-sm text-gray-500'>{student.code}</span>
        </div>
      </div>

      <button
        className='rounded-3xl bg-neutral-200 px-4 py-2 text-sm hover:bg-neutral-400 hover:text-white'
        onClick={onDetailClick}
      >
        Details
      </button>
    </div>
  );
}
