import ListAvatar from '../../gallery/ListAvatar';
import Content from '../Frame/Content';

export default function ClubInfo({ club }) {
  const {
    avtUrl,
    backgroundUrl,
    status,
    name,
    numberOfMember,
    rule,
    introduction,
  } = club;
  return (
    <div className='relative mb-3 rounded-b-lg px-6 py-3 shadow-md'>
      {/* Header */}
      <div className='absolute'>
        <img
          src={avtUrl}
          alt='Avatar'
          className='h-15 w-15 rounded-full border-2 border-neutral-100'
        />
      </div>
      <div className='ml-15 flex items-center justify-between space-x-2'>
        <div className='flex flex-col'>
          <div className='flex items-center justify-between'>
            <p className='text-md font-semibold'>{name} </p>
          </div>
          <div className='flex items-center'>
            <ListAvatar />
            <span className='ml-1 text-xs text-gray-500'>
              {numberOfMember} members
            </span>
          </div>
        </div>
        {/* Button */}
        <div className='flex items-center'>
          <button className='min-w-[100px] rounded-full bg-gray-200 px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-300 hover:text-black'>
            {status === 'ACTIVE' ? (
              <span className='font-normaltext text-green-600'> • </span>
            ) : null}

            {status
              ? status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()
              : ''}
          </button>
        </div>
      </div>

      {/* Content */}
      <Content description={introduction} />
    </div>
  );
}
