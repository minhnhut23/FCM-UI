import React from 'react';

export default function ClubListFrame({ clubs, renderItem }) {
  if (!clubs || clubs.length === 0) {
    return <p className='p-4 text-center text-gray-500'>No clubs available.</p>;
  }

  return (
    <div className='mb-3'>
      {clubs.map((club, index) => {
        //  tìm ID từ các trường
        const itemKey = club.requestId || club.clubId || club.id || index;

        return (
          <React.Fragment key={itemKey}>{renderItem(club)}</React.Fragment>
        );
      })}
    </div>
  );
}
