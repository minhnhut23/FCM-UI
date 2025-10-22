import { useState } from 'react';
import ListLandingClub from '../../../../components/management/ListLandingClub';
import ListPendingClub from '../../../../components/management/ListPendingClub';
import ManagementFrame from '../../../../components/management/ManagementFrame';

export default function ClubManage() {
  const [activeTab, setActiveTab] = useState('Active');
  const CLUBS_DATA = [
    {
      id: 1,
      avt: 'https://images.unsplash.com/photo-1502720705749-3cfa19b2b3c7?w=100&h=100&fit=crop',
      clubName: 'Green Earth Club',
      members: 128,
      state: 'Active',
      description:
        'A student community promoting sustainable living and environmental awareness through green projects.',
    },
    {
      id: 2,
      avt: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&h=100&fit=crop',
      clubName: 'Tech Innovators',
      members: 95,
      state: 'Active',
      description:
        'A club for technology enthusiasts focusing on innovation and modern software development hong có nhớ hong có bíc cho nó dài.',
    },
    {
      id: 3,
      avt: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&h=100&fit=crop',
      clubName: 'Art & Design Hub',
      members: 74,
      state: 'Active',
      description:
        'Creative minds collaborating on visual design, painting, and multimedia projects.',
    },
    {
      id: 4,
      avt: 'https://images.unsplash.com/photo-1515169067865-5387ec356754?w=100&h=100&fit=crop',
      clubName: 'Sports United',
      members: 203,
      state: 'Active',
      description:
        'Encouraging teamwork and sportsmanship through football, volleyball, and other activities.',
    },
  ];
  // Lọc dữ liệu
  const activeClubs = CLUBS_DATA.filter(club => club.state === 'Active');
  const pendingClubs = CLUBS_DATA.filter(club => club.state === 'Pending');
  return (
    <ManagementFrame
      title='Club Managememt'
      placeholder='Find club'
      extraButton='+ New Club'
      tabs={['Active', 'Pending']}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {activeTab === 'Active' ? (
        <ListLandingClub clubs={activeClubs}></ListLandingClub>
      ) : (
        <ListPendingClub></ListPendingClub>
      )}
    </ManagementFrame>
  );
}
