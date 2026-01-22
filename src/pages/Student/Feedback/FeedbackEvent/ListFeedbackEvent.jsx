import { PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import PaginationComponent from '../../../../components/common/Frame/AttachedItem/PaginationComponent';
import FeedbackTicket from '../../../../components/management/Feedback/FeedbackTicket';

export default function ListFeedbackEvent() {
  const navigate = useNavigate();

  // Dữ liệu giả lập cho Event (Feedback từ sinh viên)
  const [reports] = useState(
    Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      studentName: `Student ${i + 1}`,
      studentCode: `SE${180000 + i}`,
      avatar: `https://i.pravatar.cc/150?u=${i}`,
      comment: 'The event organization was professional and helpful.',
    }))
  );

  const [page, setPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(reports.length / itemsPerPage);
  const currentData = reports.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className='p-4'>
      <BackButton />
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        <h1 className='text-2xl font-bold tracking-tight text-orange-600'>
          Feedback list
        </h1>
        <button
          onClick={() => navigate('/event/feedback/create')}
          className='rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
        >
          <PlusIcon className='mr-1 inline h-4 w-4' />
          Create
        </button>
      </div>

      <div className='grid grid-cols-1 gap-4'>
        {currentData.map(item => (
          <FeedbackTicket
            key={item.id}
            avatar={item.avatar}
            title={item.studentName}
            subtitle={`Student Code: ${item.studentCode}`}
            content={item.comment}
            onDetailClick={() =>
              navigate(`/management/event/feedback/${item.id}`)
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
