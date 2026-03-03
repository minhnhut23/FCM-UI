export default function DetailRow({ label, value, isLink = false }) {
  return (
    <div className='mb-4 flex items-start justify-between'>
      <div className='w-2/5 text-gray-700'>{label}</div>
      <div className='w-3/5 text-right font-semibold'>
        {isLink ? (
          <a
            href='#'
            className='text-blue-600 transition-colors hover:text-blue-800'
          >
            {value}
          </a>
        ) : (
          value
        )}
      </div>
    </div>
  );
}
