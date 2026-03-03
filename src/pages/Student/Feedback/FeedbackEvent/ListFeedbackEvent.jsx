import { PlusIcon } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import PaginationComponent from '../../../../components/common/Frame/AttachedItem/PaginationComponent';
import FeedbackTicket from '../../../../components/management/Feedback/FeedbackTicket';
import { feedbackService } from '../../../../services/feedbackService';

export default function ListFeedbackEvent() {
  const navigate = useNavigate();
  const { id: eventId } = useParams(); // Get eventId from URL parameters

  const [feedbacks, setFeedbacks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const fetchFeedbackList = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await feedbackService.getEventFeedbackList(eventId);
      setFeedbacks(data || []);
    } catch (err) {
      console.error('Failed to fetch feedback list:', err);
    } finally {
      setIsLoading(false);
    }
  }, [eventId]);

  useEffect(() => {
    if (eventId) {
      fetchFeedbackList();
    }
  }, [fetchFeedbackList]);

  // Pagination logic
  const totalPages = Math.ceil(feedbacks.length / itemsPerPage);
  const currentData = feedbacks.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  if (isLoading) {
    return (
      <div className='flex min-h-screen items-center justify-center font-bold tracking-widest text-gray-400 uppercase'>
        Loading feedbacks...
      </div>
    );
  }

  return (
    <div className='p-4'>
      <BackButton />
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        <h1 className='text-2xl font-bold tracking-tight text-orange-600'>
          Feedback list
        </h1>
        {/* Only show Create if needed, but usually feedback forms are created in EventDetail */}
        <button
          onClick={() => navigate(`/event/${eventId}/feedback/create`)}
          className='rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
        >
          <PlusIcon className='mr-1 inline h-4 w-4' />
          Create Form
        </button>
      </div>

      <div className='grid grid-cols-1 gap-4'>
        {feedbacks.length === 0 ? (
          <div className='py-10 text-center text-gray-500 italic'>
            No feedback submitted yet.
          </div>
        ) : (
          currentData.map(item => (
            <FeedbackTicket
              key={item.id}
              // Assuming your FormAnswerRecordResponse has user details or you use a generic placeholder
              item={item}
              onDetailClick={() =>
                navigate(
                  `/event/feedback-detail/${eventId}/${item.formId}/${item.userId}`
                )
              }
            />
          ))
        )}
      </div>

      {feedbacks.length > itemsPerPage && (
        <PaginationComponent
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
