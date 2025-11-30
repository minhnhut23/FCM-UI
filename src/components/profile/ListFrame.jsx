import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import ClubCard from './ClubCard';

export default function ListFrame({ list }) {
  const clubs = [
    { id: 1, name: 'CLB bóng chày' },
    { id: 2, name: 'CLB bóng bàn' },
    { id: 3, name: 'CLB bóng bầu dục' },
    { id: 4, name: 'CLB ca kịch' },
    { id: 5, name: 'CLB võ' },
  ];
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const handlePrev = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  const handleNext = () => {
    if (startIndex + visibleCount < clubs.length) {
      // sẽ thay đổi thành club.length
      setStartIndex(startIndex + 1);
    }
  };
  return (
    <div className='mb-4'>
      {' '}
      <h2 className='mb-3 p-4 text-lg font-semibold'>{list}</h2>
      <div className='flex items-center justify-center'>
        {/* Nút trái */}
        <button
          onClick={handlePrev}
          disabled={startIndex === 0}
          className='rounded-full p-2 disabled:opacity-30'
        >
          <ChevronLeft />
        </button>
        <div className='flex gap-4'>
          {clubs.slice(startIndex, startIndex + visibleCount).map(club => (
            <ClubCard key={club.name} name={club.name} />
          ))}
        </div>
        {/* Nút phải */}
        <button
          onClick={handleNext}
          disabled={startIndex + visibleCount >= 5}
          className='rounded-full p-2 disabled:opacity-30'
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
