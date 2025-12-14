import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import PaginationComponent from '../../../../components/common/Frame/AttachedItem/PaginationComponent';
import RollbackButton from '../../../../components/common/Frame/AttachedItem/RollbackButton';
import FeedbackTicket from '../../../../components/management/Feedback/FeedbackTicket';
import { feedbackService } from '../../../../services/feedbackService';

export default function FeedbackManage() {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const itemsPerPage = 4;
  const [feedbacks, setFeedbacks] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    feedbackService
      .getFeedbacks(page, itemsPerPage)
      .then(data => {
        setFeedbacks(data.content || []);
        setTotalPages(data.totalPages || 1);
      })
      .catch(() => {
        setFeedbacks([]);
        setTotalPages(1);
      })
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div className='p-4'>
      <RollbackButton
        onClick={() => navigate('/event')}
        label='Back to event'
      />

      {/* Tiêu đề + nút bên phải */}
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        <h1 className='text-2xl font-semibold'>Feedback list:</h1>
        <button
          onClick={() => navigate('/event/feedback/create')}
          className='rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 active:scale-105 active:bg-blue-900'
        >
          Create
        </button>
      </div>

      <div className='grid grid-cols-1 gap-4'>
        {loading ? (
          <div className='py-8 text-center'>Loading data...</div>
        ) : feedbacks.length === 0 ? (
          <div className='py-8 text-center'>No feedback available.</div>
        ) : (
          feedbacks.map(feedback => (
            <FeedbackTicket
              key={feedback.id}
              student={feedback}
              onDetailClick={() =>
                navigate(`/management/event/feedback/${feedback.id}`)
              }
            />
          ))
        )}
      </div>

      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
