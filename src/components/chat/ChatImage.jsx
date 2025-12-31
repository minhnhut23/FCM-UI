import { useState } from 'react';

const ChatImage = ({ url, onLoaded }) => {
  const [loading, setLoading] = useState(true);

  return (
    <div className='relative w-full overflow-hidden rounded-lg bg-black/5'>
      <img
        src={url}
        className={`block h-auto max-h-[300px] w-full object-contain transition-opacity duration-300 ${
          loading ? 'opacity-0' : 'opacity-100'
        }`}
        onLoad={() => {
          setLoading(false);
          onLoaded();
        }}
      />
      {loading && (
        <div className='absolute inset-0 flex items-center justify-center text-[10px] text-gray-400'>
          Đang tải...
        </div>
      )}
    </div>
  );
};
export default ChatImage;
