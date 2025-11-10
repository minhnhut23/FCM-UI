import { useState } from 'react';
import { useParams } from 'react-router';
import JoinRequest from '../../../components/management/Member/Request/JoinRequest';
import MemberRequestsFrame from '../../../components/management/Member/Request/MemberRequestsFrame';
import OutRequest from '../../../components/management/Member/Request/OutRequest';

export default function MemberRequests() {
  const [activeTab, setActiveTab] = useState('Join Request');
  const { id } = useParams();
  return (
    <div className='p-4'>
      {/* Back Link */}
      <a
        href='#'
        className='text-sm font-medium text-blue-600 transition hover:text-blue-800'
      >
        ← Back to CLB
      </a>

      {/* Tiêu đề */}
      <h1 className='mt-2 mb-6 text-2xl font-bold text-gray-900'>
        Quản lý thành viên
      </h1>
      {/* Tab Switcher */}
      <MemberRequestsFrame
        tabs={['Join Request', 'Out Request']}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      >
        {activeTab === 'Join Request' ? (
          <JoinRequest clubId={id}></JoinRequest>
        ) : (
          <OutRequest clubId={id}></OutRequest>
        )}
      </MemberRequestsFrame>
    </div>
  );
}
