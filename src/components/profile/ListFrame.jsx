import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import ClubCard from './ClubCard';

export default function ListFrame({ list, data = [], isLoading }) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const hasNavigation = data.length > visibleCount;

  const handlePrev = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  const handleNext = () => {
    if (startIndex + visibleCount < data.length) {
      setStartIndex(startIndex + 1);
    }
  };

  if (isLoading) {
    return (
      <div className='animate-pulse p-8 text-center text-slate-400'>
        Đang tải dữ liệu {list}...
      </div>
    );
  }

  return (
    <div className='mb-4'>
      <h2 className='mb-3 border-b border-slate-50 p-4 text-lg font-semibold'>
        {list}
      </h2>

      <div className='mt-4 flex items-center justify-center gap-2'>
        {hasNavigation && (
          <button
            onClick={handlePrev}
            disabled={startIndex === 0}
            className='rounded-full p-2 transition-all hover:bg-slate-100 disabled:opacity-20'
          >
            <ChevronLeft />
          </button>
        )}
        <div className='flex min-h-[100px] gap-4'>
          {data.length > 0 ? (
            data.slice(startIndex, startIndex + visibleCount).map(item => {
              // 1. Xác định ID duy nhất
              const id = item.id;

              // 2. Kiểm tra xem đây là Event hay Club dựa trên các field đặc trưng
              // Nếu có eventName hoặc eventId thì là trang event, ngược lại là club
              const isEvent = !!item.location;
              const targetPath = isEvent
                ? `/event/detail/${id}`
                : `/club/${id}`;

              return (
                <Link
                  key={id}
                  to={targetPath}
                  className='block cursor-pointer transition-transform hover:scale-[1.02]'
                >
                  <ClubCard
                    name={item.name}
                    background={item.backgroundUrl || item.images?.[0]}
                  />
                </Link>
              );
            })
          ) : (
            <p className='py-8 text-sm text-slate-400 italic'>
              Không có dữ liệu trong danh sách này.
            </p>
          )}
        </div>
        {hasNavigation && (
          <button
            onClick={handleNext}
            disabled={startIndex + visibleCount >= data.length}
            className='rounded-full p-2 transition-all hover:bg-slate-100 disabled:opacity-20'
          >
            <ChevronRight />
          </button>
        )}
      </div>
    </div>
  );
}
