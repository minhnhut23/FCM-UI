import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import RollbackButton from '../../../components/common/Frame/AttachedItem/RollbackButton';
import JoinRequest from '../../../components/management/Member/Request/JoinRequest';
import MemberRequestsFrame from '../../../components/management/Member/Request/MemberRequestsFrame';
import OutRequest from '../../../components/management/Member/Request/OutRequest';
import { clubService } from '../../../services/clubService';

export default function MemberRequests() {
  const [activeTab, setActiveTab] = useState('Join Request');
  const { id } = useParams();
  const [clubData, setClubData] = useState(null);

  useEffect(() => {
    const getDetails = async () => {
      try {
        const response = await clubService.fetchClubDetails(id);
        setClubData(response.data || response);
      } catch (error) {
        console.error('Lỗi lấy thông tin club:', error);
      }
    };
    getDetails();
  }, [id]);

  return (
    <div className='p-4'>
      {/* Back Link */}
      <RollbackButton
        onClick={() => (window.location.href = '/club/member')}
        label='Back to club'
      />

      {/* Tiêu đề */}
      <div className='mb-3 px-2 py-3'>
        <h1 className='text-2xl font-semibold text-gray-800'>
          {clubData
            ? `${clubData.name} Member Management`
            : 'Loading Club Name...'}{' '}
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
    </div>
  );
}
