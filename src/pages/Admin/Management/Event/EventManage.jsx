import { useState } from 'react';
import ManagementFrame from '../../../../components/management/Club/ManagementFrame';
import ListEvent from '../../../../components/management/Event/ListEvent';
// Dữ liệu mẫu
const TEST = [
  {
    id: 1,
    imgUrl: 'https://picsum.photos/seed/tech/600/300',
    title: 'Web Hackathon 2025',
    clubName: 'Tech Club',
    description: 'A 24-hour coding challenge...',
    status: 'On Going', // ✅ Thêm trường status
  },
  {
    id: 2,
    imgUrl: 'https://picsum.photos/seed/green/600/300',
    title: 'Eco Day',
    clubName: 'Green Life Club',
    description: 'Tree planting campaign...',
    status: 'Not Start', // ✅ Thêm trường status
  },
  {
    id: 3,
    imgUrl: 'https://picsum.photos/seed/art/600/300',
    title: 'Creative Night',
    clubName: 'Art Club',
    description: 'An evening of painting...',
    status: 'Ended', // ✅ Thêm trường status
  },
  {
    id: 4,
    imgUrl: 'https://picsum.photos/seed/sports/600/300',
    title: 'Football Championship',
    clubName: 'Sports Club',
    description: 'Inter-college football tournament...',
    status: 'On Pending', // ✅ Thêm trường status
  },
  {
    id: 5,
    imgUrl: 'https://picsum.photos/seed/sports/600/300',
    title: 'Football Championship',
    clubName: 'Sports Club',
    description: 'Inter-college football tournament...',
    status: 'On Pending', // ✅ Thêm trường status
  },
];
export default function EventManage() {
  const [activeTab, setActiveTab] = useState('All');
  // Hàm lọc dữ liệu theo trạng thái của tab
  const getFilteredEvents = tabKey => {
    if (tabKey === 'All') {
      return TEST;
    }
    // Lọc các sự kiện có 'status' khớp với 'tabKey'
    return TEST.filter(event => event.status === tabKey);
  };
  // Định nghĩa nội dung cho mỗi Tab
  const tabContent = {
    // Tab 'All' hiển thị tất cả sự kiện
    All: getFilteredEvents('All'),

    // Các tab còn lại chỉ hiển thị sự kiện theo trạng thái
    OnPending: getFilteredEvents('On Pending'),
    NotStart: getFilteredEvents('Not Start'),
    OnGoing: getFilteredEvents('On Going'),
    Ended: getFilteredEvents('Ended'),
  };
  // Hàm render list sự kiện cho tab hiện tại
  const renderEventList = events => {
    if (events.length === 0) {
      return <p>Không có sự kiện nào trong danh mục này.</p>;
    }
    return (
      <div style={{ maxHeight: '400px' }}>
        {events.map(event => (
          // Sử dụng hàm map() để render danh sách, KEY là bắt buộc!
          <ListEvent key={event.id} event={event} />
        ))}
      </div>
    );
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
      {renderEventList(tabContent[activeTab])}
    </ManagementFrame>
  );
}
