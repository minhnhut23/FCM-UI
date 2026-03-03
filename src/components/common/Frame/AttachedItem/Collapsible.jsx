import PropTypes from 'prop-types';
import { useState } from 'react';

export default function Collapsible({ text }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className='rounded-lg border border-gray-200 bg-gray-50 p-4 text-gray-600 shadow-sm transition-all duration-300'>
      <div
        className={`transition-all duration-300 ${
          expanded ? 'max-h-[400px] overflow-y-auto' : ''
        }`}
      >
        <p className={expanded ? 'line-clamp-10' : 'line-clamp-2'}>{text}</p>
      </div>
      <button
        className='mt-2 text-sm text-blue-600 hover:underline'
        onClick={() => setExpanded(prev => !prev)}
      >
        {expanded ? 'Collapse' : 'Expand'}
      </button>
    </div>
  );
}

Collapsible.propTypes = {
  text: PropTypes.string.isRequired,
};
