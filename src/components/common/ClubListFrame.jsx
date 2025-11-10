import React from 'react';

export default function ClubListFrame({ clubs, renderItem }) {
  if (!clubs || clubs.length === 0) {
    return (
      <p className='p-4 text-center text-gray-500'>
        Không có câu lạc bộ nào trong danh mục này.
      </p>
    );
  }

  return (
    <div className='mb-3 px-1'>
      {clubs.map(club => (
        // Sử dụng renderItem để component cha quyết định cách render từng item
        <React.Fragment key={club.id}>{renderItem(club)}</React.Fragment>
      ))}
    </div>
  );
}
