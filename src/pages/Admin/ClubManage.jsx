import { useState } from 'react';
import ListActiveClub from '../../components/management/ListActiveClub';
import ListPendingClub from '../../components/management/ListPendingClub';
import ManagementFrame from '../../components/management/ManagementFrame';

export default function ClubManage() {
  const [activeTab, setActiveTab] = useState('Active');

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
        <ListActiveClub></ListActiveClub>
      ) : (
        <ListPendingClub></ListPendingClub>
      )}
    </ManagementFrame>
  );
}
