export default function StudentManageTable({ student }) {
  return (
    <div className='relative mb-3 w-64 rounded-b-lg px-3 py-3 shadow-md'>
      <div className='flex items-center'>
        <img
          src={student.avatar}
          alt='Avatar'
          className='h-15 w-15 rounded-full border-2 border-neutral-100'
        />
        <div className='flex grow flex-col px-5'>
          <p className='text-md font-semibold'>{student.name}</p>
          <span className='ml-1 text-xs text-gray-500'>{student.code}</span>
        </div>
      </div>
    </div>
  );
}
