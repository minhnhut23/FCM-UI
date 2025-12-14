import { useState } from 'react';
import FilterButtons from '../../../../components/common/Frame/AttachedItem/FilterButtons';
import PaginationComponent from '../../../../components/common/Frame/AttachedItem/PaginationComponent';
import ReportTicket from '../../../../components/management/ReportTicket';

export default function ReportManage() {
  // Create fake data (replace with API data if needed)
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
  const itemsPerPage = 4;
  const filteredReports =
    filter === 'All'
      ? reports
      : reports.filter(report => report.status === filter);
  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentReports = filteredReports.slice(start, start + itemsPerPage);
  return (
    <div className='px-4'>
      {/* Filter Buttons */}
      <FilterButtons
        filter={filter}
        onFilterChange={setFilter}
        options={[
          { value: 'All', label: 'All Reports' },
          { value: 'Unprocessed', label: 'Unprocessed Reports' },
        ]}
        className='justify-start pb-6'
        buttonClassName='px-8 py-2'
      />
      {/* Reports Grid */}
      <div className='grid grid-cols-1 gap-4'>
        {currentReports.map(report => (
          <ReportTicket
            key={report.id}
            student={report}
            role={report.role}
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
