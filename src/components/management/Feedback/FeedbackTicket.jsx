import Avatar from '../../common/Frame/Avatar';

export default function FeedbackTicket({
  avatar,
  title,
  subtitle,
  content,
  onDetailClick,
}) {
  return (
    <div className='flex w-full items-center justify-between gap-3 rounded-lg border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md'>
      <div className='flex items-center gap-3'>
        <Avatar src={avatar} onClick={() => {}} />
        <div className='flex flex-col'>
          <p className='text-md font-semibold text-gray-800'>{title}</p>
          <span className='text-sm text-gray-500'>{subtitle}</span>
          {content && (
            <p className='mt-1 text-sm font-medium text-gray-700 italic'>
              {content}
            </p>
          )}
        </div>
      </div>
      <button
        className='rounded-3xl bg-gray-100 px-4 py-2 text-sm font-medium duration-300 hover:bg-blue-800 hover:text-white'
        onClick={onDetailClick}
      >
        Details
      </button>
    </div>
  );
}
