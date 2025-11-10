import { useState } from 'react';
import ListLandingClub from '../../../components/management/Club/ListLandingClubs';
import StdClubPage from '../../../components/management/Member/ManageStdClubState';

export default function StdClubsState() {
  // Dữ liệu mẫu
  const TEST = [
    {
      id: 1,
      avt: 'https://images.unsplash.com/photo-1502720705749-3cfa19b2b3c7?w=100&h=100&fit=crop',
      clubName: 'Green Earth Club',
      members: 128,
      status: 'Joined',
      introduction:
        'A student community promoting sustainable living and environmental awareness through green projects.',
    },
    {
      id: 14,
      avt: 'https://images.unsplash.com/photo-1502720705749-3cfa19b2b3c7?w=100&h=100&fit=crop',
      clubName: 'Green Earth Club',
      members: 128,
      status: 'Joined',
      introduction:
        'A student community promoting sustainable living and environmental awareness through green projects.',
    },
    {
      id: 13,
      avt: 'https://images.unsplash.com/photo-1502720705749-3cfa19b2b3c7?w=100&h=100&fit=crop',
      clubName: 'Green Earth Club',
      members: 128,
      status: 'Joined',
      introduction:
        'A student community promoting sustainable living and environmental awareness through green projects.',
    },
    {
      id: 12,
      avt: 'https://images.unsplash.com/photo-1502720705749-3cfa19b2b3c7?w=100&h=100&fit=crop',
      clubName: 'Green Earth Club',
      members: 128,
      status: 'Joined',
      introduction:
        'A student community promoting sustainable living and environmental awareness through green projects.',
    },
    {
      id: 11,
      avt: 'https://images.unsplash.com/photo-1502720705749-3cfa19b2b3c7?w=100&h=100&fit=crop',
      clubName: 'Green Earth Club',
      members: 128,
      status: 'Joined',
      introduction:
        'A student community promoting sustainable living and environmental awareness through green projects.',
    },
    {
      id: 15,
      avt: 'https://images.unsplash.com/photo-1502720705749-3cfa19b2b3c7?w=100&h=100&fit=crop',
      clubName: 'Green Earth Club',
      members: 128,
      status: 'Joined',
      introduction:
        'A student community promoting sustainable living and environmental awareness through green projects.',
    },
    {
      id: 2,
      avt: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&h=100&fit=crop',
      clubName: 'Tech Innovators',
      members: 95,
      status: 'Followed',
      introduction:
        'A club for technology enthusiasts focusing on innovation and modern software development.',
    },
    {
      id: 3,
      avt: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&h=100&fit=crop',
      clubName: 'Art & Design Hub',
      members: 74,
      status: 'Administered',
      introduction:
        'Creative minds collaborating on visual design, painting, and multimedia projects.',
    },
    {
      id: 4,
      avt: 'https://images.unsplash.com/photo-1515169067865-5387ec356754?w=100&h=100&fit=crop',
      clubName: 'Sports United',
      members: 203,
      status: 'Joined',
      introduction:
        'Encouraging teamwork and sportsmanship through football, volleyball, and other activities.',
    },
  ];
  const [activeTab, setActiveTab] = useState('Joined');
  // Hàm lọc dữ liệu theo trạng thái của tab
  const getFilteredEvents = tabKey => {
    // Lọc các sự kiện có 'status' khớp với 'tabKey'
    return TEST.filter(club => club.status === tabKey);
  };
  // Định nghĩa nội dung cho mỗi Tab
  const tabContent = {
    Joined: getFilteredEvents('Joined'),

    Followed: getFilteredEvents('Followed'),
    Administered: getFilteredEvents('Administered'),
  };

  return (
    <StdClubPage
      tabs={Object.keys(tabContent)}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      <ListLandingClub clubs={tabContent[activeTab]} />
    </StdClubPage>
  );
}
