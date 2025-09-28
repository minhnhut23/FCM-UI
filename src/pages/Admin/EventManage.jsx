import { useState } from 'react';
import ManagementFrame from '../../components/management/ManagementFrame';

export default function EventManage() {
  const [activeTab, setActiveTab] = useState('Active');

  return (
    <ManagementFrame
      title='Event Managememt'
      placeholder='Find club'
      extraButton=''
      tabs={['All', 'Pending']}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {activeTab === 'All' ? (
        <div>📌 Danh sách event</div>
      ) : (
        <div>🕒 Danh sách Event đang chờ duyệt</div>
      )}
    </ManagementFrame>
  );
}
