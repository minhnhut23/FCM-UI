import ListAvatar from '../../gallery/ListAvatar';
import Content from '../Frame/AttachedItem/Content';

export default function ClubItem({ club, onClubClick }) {
  const {
    id: clubId,
    avatarUrl,
    status, // Các giá trị có thể: 'ACTIVE', 'PENDING', 'Followed', 'Join', v.v.
    name,
    numberOfMember,
    introduction,
  } = club;

  const getActionButton = () => {
    let text = 'Join';
    let bgColor = 'bg-blue-600';
    let hoverColor = 'hover:bg-blue-700';

    // Xử lý logic trạng thái Pending
    if (status === 'PENDING' || status === 'Pending') {
      text = 'Pending';
      bgColor = 'bg-yellow-500';
      hoverColor = 'cursor-default';
    } else if (status === 'Followed') {
      text = 'Member';
      bgColor = 'bg-green-500';
      hoverColor = 'cursor-default';
    } else if (status === 'ACTIVE') {
      text = 'Active';
      bgColor = 'bg-green-600';
      hoverColor = 'cursor-default';
    } else if (status === 'FOLLOWED') {
      text = 'Administered';
      bgColor = 'bg-gray-500';
      hoverColor = 'cursor-default';
    }

    return (
      <button
        className={`min-w-[100px] rounded-full px-3 py-1.5 text-sm font-medium text-white shadow-sm transition ${bgColor} ${hoverColor}`}
        disabled={status !== 'Join' && status !== 'ACTIVE' && text !== 'Join'}
      >
        {text}
      </button>
    );
  };

  return (
    <div
      className='mb-4 cursor-pointer rounded-xl border border-transparent bg-white transition duration-200 ease-in-out hover:border-gray-100 hover:shadow-lg'
      onClick={() => onClubClick && onClubClick(clubId)}
    >
      <div className='p-5'>
        <div className='flex items-start justify-between'>
          <div className='flex flex-grow'>
            <div className='flex flex-grow items-start space-x-4'>
              <img
                src={avatarUrl || 'https://i.pravatar.cc/64'}
                alt='Avatar'
                className='h-20 w-20 flex-shrink-0 rounded-lg border border-gray-200 object-cover shadow-md'
              />

              <div className='flex min-w-0 flex-1 flex-col'>
                <div className='flex items-start justify-between'>
                  <p className='truncate text-xl leading-snug font-bold text-gray-900 transition hover:text-blue-600'>
                    {name || 'New Club'}
                  </p>
                </div>

                <div className='mt-1 flex items-center'>
                  <ListAvatar clubId={clubId} />
                  <span className='ml-2 text-sm text-gray-500'>
                    {numberOfMember || 0} members
                  </span>
                </div>

                <div className='mt-2 text-sm text-gray-700'>
                  {introduction ? (
                    <Content description={introduction} />
                  ) : (
                    <p className='text-gray-400 italic'>
                      No introduction available
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* HIỂN THỊ NÚT: Thêm điều kiện cho Pending */}
          <div className='ml-4 flex flex-shrink-0 flex-col items-center justify-center self-center'>
            {getActionButton()}
          </div>
        </div>
      </div>
    </div>
  );
}
