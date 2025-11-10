export default function Message({ avatar, name, message }) {
  return (
    <div className='pt-2'>
      <div className='flex w-full items-center space-x-3 rounded-lg p-3'>
        <img
          src={`${avatar}`}
          alt='Avatar'
          className='h-10 w-10 rounded-full border border-black'
        />
        <div>
          <p className='font-bold text-black'>{name}</p>
          <p className='text-sm text-gray-600'>{message}</p>
        </div>
      </div>
    </div>
  );
}
