export default function ProfileFrame({
  avatar,
  name,
  nickname,
  studentId,
  email,
  bio,
}) {
  return (
    <div className='mb-3 rounded-lg bg-white p-4 shadow-sm'>
      <h1 className='mb-3 text-lg font-semibold'>My Profile</h1>

      <div className='flex items-start gap-3'>
        {/* Avatar */}
        <div className='h-25 w-25 overflow-hidden rounded-full border'>
          {avatar ? (
            <img
              src={avatar}
              alt='avatar'
              className='h-full w-full object-cover'
            />
          ) : (
            <div className='flex h-full w-full items-center justify-center bg-gray-200 text-sm text-gray-500'>
              No Img
            </div>
          )}
        </div>

        {/* Info */}
        <div className='flex-1'>
          <div className='text-base font-semibold'>
            {name}{' '}
            {nickname && <span className='text-gray-500'>• {nickname}</span>}
          </div>
          <div className='flex justify-between'>
            <div className='text-sm text-gray-600'>{studentId}</div>
            <div className='text-sm text-gray-600 italic'>{email}</div>
          </div>
          {bio && (
            <p className='mt-1 line-clamp-2 text-sm text-gray-700'>{bio}</p>
          )}
        </div>
      </div>
    </div>
  );
}
