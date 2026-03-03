import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import BackButton from '../../../../../components/common/Frame/AttachedItem/BackButton';
import PaginationComponent from '../../../../../components/common/Frame/AttachedItem/PaginationComponent';
import FeedbackTicket from '../../../../../components/management/Feedback/FeedbackTicket';
import { feedbackService } from '../../../../../services/feedbackService';

export default function FeedbackManage() {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const itemsPerPage = 4;
  const [feedbacks, setFeedbacks] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // Dữ liệu mẫu với các mức độ đánh giá hiển thị trực tiếp
  const mockFeedbacks = [
    {
      id: 1,
      name: 'Nguyễn Văn A', // Tên người feedback
      code: 'SE160123', // Mã số
      content: 'Excellent', // Mức độ đánh giá
      createdAt: '2024-03-20',
    },
    {
      id: 2,
      name: 'Trần Thị B',
      code: 'IA150456',
      content: 'Good',
      createdAt: '2024-03-19',
    },
    {
      id: 3,
      name: 'Lê Văn C',
      code: 'GD170789',
      content: 'Average',
      createdAt: '2024-03-18',
    },
    {
      id: 4,
      name: 'Phạm Minh D',
      code: 'SE180111',
      content: 'Poor',
      createdAt: '2024-03-17',
    },
  ];

  useEffect(() => {
    setLoading(true);
    feedbackService
      .getFeedbacks(page, itemsPerPage)
      .then(data => {
        const apiData = data.content || [];
        // Nếu API chưa có dữ liệu, dùng mock data để hiện thị "Good/Excellent" ra ngoài
        setFeedbacks(apiData.length > 0 ? apiData : mockFeedbacks);
        setTotalPages(data.totalPages || 1);
      })
      .catch(() => {
        setFeedbacks(mockFeedbacks);
        setTotalPages(1);
      })
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div className='p-6'>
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
        {loading ? (
          <div className='py-8 text-center text-slate-500'>Loading data...</div>
        ) : feedbacks.length === 0 ? (
          <div className='py-8 text-center text-slate-500'>
            No feedback available.
          </div>
        ) : (
          feedbacks.map(feedback => (
            <FeedbackTicket
              key={feedback.id}
              // Truyền toàn bộ object chứa tên, mã số và "Excellent/Good..."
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
