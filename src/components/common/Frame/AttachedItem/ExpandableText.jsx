import { useState } from 'react';

export default function ExpandableText({ text, maxLines = 2 }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!text) return null;

  return (
    <div className='space-y-1'>
      <p
        className={`whitespace-pre-wrap text-gray-600 transition-all duration-300 ${
          isExpanded ? '' : 'overflow-hidden'
        }`}
        style={
          !isExpanded
            ? {
                display: '-webkit-box',
                WebkitLineClamp: maxLines,
                WebkitBoxOrient: 'vertical',
              }
            : {}
        }
      >
        {text}
      </p>

      <button
        onClick={e => {
          e.stopPropagation(); // Ngăn sự kiện click vào Card nếu có
          setIsExpanded(!isExpanded);
        }}
        className='mt-1 text-sm font-bold text-gray-600 transition-colors hover:text-gray-800'
      >
        {isExpanded ? 'Show less' : 'Show more'}
      </button>
    </div>
  );
}
