import { IoPerson } from 'react-icons/io5';

const Avatar = ({ src, onClick, classname = '' }) => {
  return (
    <div className={`${classname}`}>
      {src ? (
        <img
          src={src}
          alt='Avatar'
          // Giữ nguyên style border đen như code gốc của bạn
          className='h-10 w-10 cursor-pointer rounded-full border border-black object-cover'
          onClick={onClick}
        />
      ) : (
        <div
          onClick={onClick}
          className='flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-gray-500'
        >
          <IoPerson className='mt-1 h-10 w-10 translate-y-1 text-gray-700' />
        </div>
      )}
    </div>
  );
};

export default Avatar;
