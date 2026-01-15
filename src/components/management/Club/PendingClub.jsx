import Content from '../../common/Frame/AttachedItem/Content';
import ListAvatar from '../../gallery/ListAvatar';

export default function PendingClub({ club, onClubClick }) {
  // Ưu tiên requestId (cho Update) hoặc id (cho Pending)
  const displayId = club.requestId || club.clubId || club.id;

  // Dữ liệu hiển thị
  const avatarUrl =
    club.newAvatarUrl || club.avatarUrl || 'https://placehold.co/150';
  const name = club.newName || club.name || 'CLB Mới';
  const introduction =
    club.newIntroduction || club.introduction || 'Chưa có giới thiệu.';
  const numberOfMember = club.numberOfMember || 0;

  return (
    <div
      className='mb-4 cursor-pointer rounded-xl border border-transparent bg-white transition duration-200 ease-in-out hover:border-blue-100 hover:shadow-lg'
      onClick={() => onClubClick && onClubClick(displayId)}
    >
      <div className='p-5'>
        <div className='flex items-start justify-between'>
          <div className='flex flex-grow'>
            <div className='flex flex-grow items-start space-x-4'>
              <img
                src={avatarUrl}
                alt='Avatar'
                className='h-20 w-20 flex-shrink-0 rounded-lg border border-gray-200 object-cover shadow-md'
              />

              <div className='flex min-w-0 flex-1 flex-col'>
                <div className='flex items-center gap-2'>
                  <p className='truncate text-xl font-bold text-gray-900'>
                    {name}
                  </p>
                  {club.requestId && (
                    <span className='rounded-md border border-blue-100 bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-600 uppercase'>
                      Update Req
                    </span>
                  )}
                </div>
                {!club.requestId && (
                  <div className='flex items-center'>
                    {/* Dùng clubId gốc cho ListAvatar, không dùng requestId */}
                    <ListAvatar clubId={club.clubId || club.id} />
                    <span className='mt-0.5 text-sm text-gray-500'>
                      {numberOfMember} members
                    </span>
                  </div>
                )}

                <div className='mt-2 text-sm text-gray-700'>
                  <Content description={introduction} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
