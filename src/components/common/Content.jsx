import { useState } from 'react';

export default function Content({ description }) {
  const [isShow, setIsShow] = useState(false);
  return (
    <div>
      {description.length >= 150 && !isShow ? (
        <p className='py-1 text-sm break-words text-gray-800'>
          {description.substring(0, 150) + '...'}{' '}
          <span
            onClick={() => {
              setIsShow(true);
            }}
            className='text-light text-sm text-neutral-400 transition-all duration-150 hover:cursor-pointer hover:font-medium hover:text-neutral-500 hover:underline'
          >
            show more
          </span>
        </p>
      ) : (
        <p className='py-1 text-sm break-words text-gray-800'>
          {description}{' '}
          {description.length >= 150 ? (
            <span
              onClick={() => {
                setIsShow(false);
              }}
              className='text-light text-sm text-neutral-400 transition-all duration-150 hover:cursor-pointer hover:font-medium hover:text-neutral-500 hover:underline'
            >
              show less
            </span>
          ) : null}
        </p>
      )}
    </div>
  );
}
