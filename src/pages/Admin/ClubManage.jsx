import { useState } from 'react';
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
        <div>📌 Danh sách CLB đang hoạt động</div>
      ) : (
        <div>🕒 Danh sách CLB đang chờ duyệt</div>
      )}
    </ManagementFrame>
  );
}
