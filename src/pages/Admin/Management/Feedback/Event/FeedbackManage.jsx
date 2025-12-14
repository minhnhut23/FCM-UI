import { useState } from 'react';
import { useNavigate } from 'react-router';
import PaginationComponent from '../../../../../components/common/Frame/AttachedItem/PaginationComponent';
import RollbackButton from '../../../../../components/common/Frame/AttachedItem/RollbackButton';
import FeedbackTicket from '../../../../../components/management/Feedback/FeedbackTicket';

export default function FeedbackManage() {
  const navigate = useNavigate();

  const reports = Array.from({ length: 120 }, (_, i) => ({
    id: i + 1,
    name: 'Tên sinh viên',
    code: 'CE' + String(i + 1).padStart(6, '0'),
    avatar: `https://i.pravatar.cc/48?img=${(i % 70) + 1}`,
  }));

  const [page, setPage] = useState(1);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(reports.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentReports = reports.slice(start, start + itemsPerPage);

  return (
    <div className='p-4'>
      <RollbackButton
        onClick={() => navigate('/management/event')}
        label='Back to event'
      />

      <h1 className='mb-3 px-2 py-3 text-2xl font-semibold text-gray-800'>
        Feedback list:
      </h1>

      <div className='grid grid-cols-1 gap-4'>
        {currentReports.map(report => (
          <FeedbackTicket
            key={report.id}
            student={report}
            onDetailClick={() =>
              navigate(`/management/event/feedback/${report.id}`)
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
