import { useState } from 'react';
import PaginationComponent from '../../../../components/common/PaginationComponent';
import RollbackButton from '../../../../components/common/RollbackButton';
import FeedbackTicket from '../../../../components/management/FeedbackTicket';

export default function FeedbackManage() {
  const reports = Array.from({ length: 120 }, (_, i) => ({
    id: i + 1,
    name: 'Tên sinh viên',
    code: 'CE' + String(i + 1).padStart(6, '0'),
    avatar: `https://i.pravatar.cc/48?img=${(i % 70) + 1}`,
    role: i % 2 === 0 ? 'Comment' : 'Post',
    status: i % 3 === 0 ? 'Unprocessed' : 'Imported',
  }));

  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(1);
  const itemsPerPage = 36;

  const filteredReports =
    filter === 'All'
      ? reports
      : reports.filter(report => report.status === filter);

  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentReports = filteredReports.slice(start, start + itemsPerPage);

  return (
    <div className='p-4'>
      {/* Rollback button */}
      <RollbackButton
        onClick={() => (window.location.href = '/management/event')}
        label='Back to event'
      />

      {/* Header */}
      <div className='mb-3 flex items-center justify-between px-2 py-3'>
        <h1 className='text-2xl font-semibold'>Feedback list:</h1>
      </div>
      {/* Feedback Table */}
      <div className='grid grid-cols-1 gap-4'>
        {currentReports.map(report => (
          <FeedbackTicket
            key={report.id}
            student={report}
            onDetailClick={() =>
              alert(`Viewing details for report ${report.id}`)
            }
          />
        ))}
      </div>

      {/* Pagination */}
      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
