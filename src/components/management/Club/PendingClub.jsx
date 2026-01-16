import { useClubInfo } from '../../../hooks/useClubInfo'; // Import the hook
import Content from '../../common/Frame/AttachedItem/Content';
import ListAvatar from '../../gallery/ListAvatar';

export default function PendingClub({ club, onClubClick }) {
  const displayId = club.requestId || club.clubId || club.id;
  const isMemberUpdate = Array.isArray(club.members);

  // Use the custom hook to get details for the specific clubId
  const { clubInfo, loading } = useClubInfo(club.clubId);

  // DATA MAPPING
  // 1. Name: Priority -> NewName (from request) > clubInfo (from hook) > default
  const name = club.newName || clubInfo?.name || club.name || 'Loading club...';

  // 2. Avatar: Priority -> NewAvatar (from request) > clubInfo (from hook) > default
  const avatarUrl =
    club.newAvatarUrl ||
    clubInfo?.avatarUrl ||
    club.avatarUrl ||
    'https://placehold.co/150';

  // 3. Description logic
  let description =
    club.newIntroduction || club.introduction || clubInfo?.introduction || '';
  if (isMemberUpdate && !description) {
    const changes = club.members.filter(m => m.newUserId !== null);
    description = `Personnel change request for ${changes.length} positions.`;
  }

  return (
    <div
      className='mb-4 cursor-pointer rounded-xl border border-transparent bg-white transition duration-200 ease-in-out hover:border-blue-100 hover:shadow-lg'
      onClick={() => onClubClick && onClubClick(displayId)}
    >
      <div className='p-5'>
        <div className='flex items-start justify-between'>
          <div className='flex flex-grow items-start space-x-4'>
            {/* CLUB AVATAR */}
            <div className='relative'>
              <img
                src={avatarUrl}
                alt='Avatar'
                className={`h-20 w-20 flex-shrink-0 rounded-lg border border-gray-200 object-cover shadow-md ${loading ? 'animate-pulse bg-gray-200' : ''}`}
              />
            </div>

            <div className='flex min-w-0 flex-1 flex-col'>
              <div className='flex items-center gap-2'>
                {/* CLUB NAME */}
                <p
                  className={`truncate text-xl font-bold text-gray-900 ${loading ? 'h-6 w-32 animate-pulse rounded bg-gray-100' : ''}`}
                >
                  {!loading && name}
                </p>

                {/* TYPE TAG */}
                {club.requestId && (
                  <span
                    className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${
                      isMemberUpdate
                        ? 'border-blue-100 bg-blue-50 text-blue-600'
                        : 'border-orange-100 bg-orange-50 text-orange-600'
                    }`}
                  >
                    {isMemberUpdate ? 'Personnel' : 'Info Change'}
                  </span>
                )}
              </div>

              {!club.requestId && (
                <div className='flex items-center'>
                  <ListAvatar clubId={club.clubId || club.id} />
                  <span className='mt-0.5 text-sm text-gray-500'>
                    {club.numberOfMember || 0} members
                  </span>
                </div>
              )}

              <div className='mt-2 text-sm text-gray-700'>
                <Content description={description} />
              </div>

              {/* PERSONNEL CHANGE PREVIEW */}
              {isMemberUpdate && club.members && (
                <div className='mt-3 flex flex-wrap gap-2'>
                  {club.members
                    .filter(m => m.newUserId)
                    .slice(0, 2)
                    .map((m, idx) => (
                      <div
                        key={idx}
                        className='flex items-center rounded border border-blue-100/50 bg-blue-50/50 px-2 py-1 text-[10px] text-gray-600'
                      >
                        <span className='mr-1 font-bold text-blue-700'>
                          {m.roleName}:
                        </span>
                        <span className='text-gray-900'>{m.newUserName}</span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
