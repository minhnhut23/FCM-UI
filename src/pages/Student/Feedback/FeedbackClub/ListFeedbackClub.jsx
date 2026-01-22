import { useState } from 'react';
import { useNavigate } from 'react-router';
import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import PaginationComponent from '../../../../components/common/Frame/AttachedItem/PaginationComponent';
import FeedbackTicket from '../../../../components/management/Feedback/FeedbackTicket';

export default function FeedbackClubPage() {
  const navigate = useNavigate();

  // Dữ liệu giả lập cho Club (Feedback về hoạt động CLB)
  const [clubData] = useState(
    Array.from({ length: 30 }, (_, i) => ({
      id: i + 1,
      clubName: `FPT Guitar Club ${i + 1}`,
      category: 'Music & Arts',
      logo: `https://picsum.photos/seed/${i}/200`,
      lastFeedback: 'Great environment for learning new skills.',
    }))
  );

  const [page, setPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(clubData.length / itemsPerPage);
  const currentData = clubData.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className='p-4'>
      <BackButton />
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        <h1 className='text-2xl font-semibold'>Feedback list</h1>
        <button
          onClick={() => navigate('/event/feedback/create')}
          className='rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
        >
          Create
        </button>
      </div>

      <div className='grid grid-cols-1 gap-4'>
        {currentData.map(item => (
          <FeedbackTicket
            key={item.id}
            avatar={item.logo}
            title={item.clubName}
            subtitle={`Category: ${item.category}`}
            content={item.lastFeedback}
            onDetailClick={() =>
              navigate(`/management/club/feedback/${item.id}`)
            }
          />
        ))}
      </div>

      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
