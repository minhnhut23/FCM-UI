import Content from '../../common/Frame/Content';

export default function ListEvent({ event }) {
  const { imgUrl, title, clubName, description, status } = event;
  return (
    <div className='mb-4'>
      <img
        src={imgUrl || 'https://picsum.photos/600/300'}
        alt={title}
        className='h-60 w-full rounded-t-lg object-cover'
      />

      <div className='relative rounded-b-lg px-6 py-3 shadow-md'>
        {/* Header */}
        <div className='flex items-center justify-between space-x-2'>
          <div className='flex items-center justify-between'>
            <p className='text-xl font-semibold'>
              {title}
              <span className=''> - {clubName}</span>
            </p>
          </div>
          {/* Button */}
          <button className='min-w-[100px] rounded-full bg-gray-200 px-3 py-2 text-base text-gray-700 transition hover:bg-gray-300 hover:text-black'>
            {status}
          </button>
        </div>
        {/* Content */}
        <Content description={description} />
      </div>
    </div>
  );
}
