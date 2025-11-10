export default function StudentManageTable({ student }) {
  return (
    <div className='flex w-54 items-center gap-3 rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md'>
      <img
        src={student.avatar}
        alt='Avatar'
        className='h-12 w-12 rounded-full border border-gray-200 shadow-sm'
      />

      <div className='flex flex-col'>
        <p className='text-sm leading-tight font-semibold'>{student.name}</p>
        <span className='text-xs text-gray-500'>{student.code}</span>
      </div>
    </div>
  );
}
