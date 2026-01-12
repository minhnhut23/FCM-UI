import { FaUser } from 'react-icons/fa';
import { IoPencilSharp } from 'react-icons/io5';
import { Link } from 'react-router';
import Content from '../common/Frame/AttachedItem/Content';

export default function Profile({
  avatarURL,
  name,
  nickname,
  code,
  email,
  introduction,
  onEditClick,
}) {
  return (
    <div className='bg-white p-4'>
      <div className='mb-4 flex items-center justify-between'>
        {' '}
        <h1 className='mb-3 text-lg font-semibold'>My Profile</h1>
        <div>
          <Link
            to='/profile/edit'
            className='flex items-center gap-1 text-orange-500 hover:text-orange-700'
            onClick={onEditClick}
          >
            <IoPencilSharp size={23} /> Edit
          </Link>
        </div>
      </div>

      <div className='flex items-start gap-3'>
        {/* Avatar */}
        <div className='h-32 w-32 items-center justify-center overflow-hidden rounded-full border border-gray-300 bg-gray-100'>
          {avatarURL ? (
            <img
              src={avatarURL}
              alt='avatar'
              className='h-32 w-32 rounded-full object-cover'
            />
          ) : (
            <div className='flex h-32 w-32 items-center justify-center bg-gray-200 text-sm text-gray-500'>
              <FaUser size={70} />
            </div>
          )}
        </div>

        {/* Info */}
        <div className='flex-1'>
          <div className='text-xl font-semibold'>
            {name}{' '}
            {nickname && (
              <span className='text-xl text-gray-500'>• {nickname}</span>
            )}
          </div>
          <div className='flex justify-between'>
            <div className='text-base text-gray-600'>{code}</div>
            <div className='text-base text-gray-600 italic'>{email}</div>
          </div>
          {introduction && <Content description={introduction} />}
        </div>
      </div>
    </div>
  );
}
