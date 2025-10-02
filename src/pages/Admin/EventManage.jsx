import { useState } from 'react';
import ManagementFrame from '../../components/management/ManagementFrame';

// Dữ liệu mẫu (thường được định nghĩa bên ngoài component chính hoặc trong file riêng)
const MOCK_EVENTS = [
  { id: 1, name: 'Hội chợ công nghệ', status: 'OnGoing', date: '2025-10-15' },
  { id: 2, name: 'Giải bóng đá nội bộ', status: 'Ended', date: '2025-09-01' },
  {
    id: 3,
    name: 'Buổi giới thiệu sách',
    status: 'NotStart',
    date: '2025-11-20',
  },
  {
    id: 4,
    name: 'Workshop lập trình',
    status: 'OnPending',
    date: '2025-12-05',
  },
  {
    id: 5,
    name: 'Ngày hội tình nguyện',
    status: 'OnGoing',
    date: '2025-10-25',
  },
  { id: 6, name: 'Hội thảo khởi nghiệp', status: 'Ended', date: '2025-08-10' },
];
export default function EventManage() {
  const [activeTab, setActiveTab] = useState('Active');
  // Hàm lọc dữ liệu theo trạng thái của tab
  const getFilteredEvents = tabKey => {
    if (tabKey === 'All') {
      return MOCK_EVENTS;
    }
    // Lọc các sự kiện có 'status' khớp với 'tabKey'
    return MOCK_EVENTS.filter(event => event.status === tabKey);
  };
  // Định nghĩa nội dung cho mỗi Tab
  const tabContent = {
    // Tab 'All' hiển thị tất cả sự kiện
    All: getFilteredEvents('All'),

    // Các tab còn lại chỉ hiển thị sự kiện theo trạng thái
    OnPending: getFilteredEvents('OnPending'),
    NotStart: getFilteredEvents('NotStart'),
    OnGoing: getFilteredEvents('OnGoing'),
    Ended: getFilteredEvents('Ended'),
  };

  return (
    <ManagementFrame
      title='Event Managememt'
      placeholder='Find club'
      extraButton=''
      tabs={Object.keys(tabContent)}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {tabContent[activeTab]}
    </ManagementFrame>
  );
}
