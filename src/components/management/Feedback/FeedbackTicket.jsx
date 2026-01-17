import Avatar from '../../common/Frame/Avatar';

export default function FeedbackTicket({ student, onDetailClick }) {
  return (
    <div className='flex w-full items-center justify-between gap-3 rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md'>
      <div className='flex items-center gap-3'>
        <Avatar src={student.avatar} onClick={() => {}} />
        <div className='flex flex-col'>
          <p className='text-md font-semibold'>{student.name}</p>
          <span className='text-sm text-gray-500'>{student.code}</span>
          <p className='mt-1 font-medium'> {student.content}</p>
        </div>
      </div>
      <button
        className='rounded-3xl bg-gray-100 px-4 py-2 text-sm duration-300 hover:bg-blue-800 hover:font-medium hover:text-white'
        onClick={onDetailClick}
      >
        Details
      </button>
    </div>
  );
}
