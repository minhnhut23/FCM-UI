import { useState } from 'react';
import PaginationComponent from '../../../components/common/Frame/AttachedItem/PaginationComponent';
import ManagementFrame from '../../../components/management/Club/ManagementFrame';
import StatisticFrame from '../../../components/management/Statistic/StatisticFrame';

export default function Statistic() {
  const [activeTab, setActiveTab] = useState('Club');
  // === STATE PHÂN TRANG ===
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const size = 10;
  // --- Xử lý sự kiện chuyển trang ---
  const handlePageChange = newPage => {
    setPage(newPage - 1);
  };
  return (
    <ManagementFrame
      title='Club Managememt'
      placeholder='Find club'
      extraButton=''
      tabs={['Club', 'Event']}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {activeTab === 'Club' ? (
        <StatisticFrame list='Club' />
      ) : (
        <StatisticFrame list='Event' />
      )}

      <PaginationComponent
        page={page + 1}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </ManagementFrame>
  );
}
