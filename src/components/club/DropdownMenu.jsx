import React from 'react';
import DropdownItem from './DropdownItem';

export default function DropdownMenu({ items }) {
  return (
    <div className='absolute right-0 z-10 mt-2 w-60 rounded-lg bg-white shadow-xl'>
      <div className='py-1'>
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <DropdownItem
              icon={item.icon}
              text={item.text}
              onClick={item.onClick}
              className={item.className}
            />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
