import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import TabNavbar from '../../../components/club/TabNavbar';
import TabRenderContent from '../../../components/club/TabRenderContent';
import ClubIntro from '../../../components/common/Club/ClubDetail.jsx';
import { clubService } from '../../../services/clubService';

export default function ClubPage() {
  // Lấy ID từ URL
  const { id } = useParams();
  // Tabs
  const [activeTab, setActiveTab] = useState('Post');
  const tabs = ['Post', 'Members', 'Events', 'Fund', 'Vote'];
  const initialClubInfo = {
    id: null,
    numberOfMember: 0,
    name: 'F-Code',
    introduction: 'Coder',
    rule: null,
    avatarUrl: null,
    backgroundUrl: null,
    status: 'ACTIVE',
    posts: [],
  };

  // Lấy dữ liệu từ API
  const [clubData, setClubData] = useState(initialClubInfo);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClubDetails = async () => {
      try {
        const data = await clubService.fetchClubDetails(id);
        console.log('Fetched club details:', data);
        const userStatus = data.currentUserStatus || 'NOT_JOINED';
        setClubData(prev => ({
          ...prev,
          ...data, // Ghi đè bằng data (JSON)
          currentUserStatus: userStatus,
        }));
      } catch (err) {
        console.error('Error fetching clubs:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchClubDetails();
  }, [id]);
  if (loading) return <p className='p-4 text-center'>Loading clubs...</p>;
  if (error)
    return <p className='p-4 text-center text-red-500'>Error: {error}</p>;
  return (
    <div>
      <ClubIntro club={clubData} />
      <TabNavbar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className='mt-4'>
        <TabRenderContent
          activeTab={activeTab}
          // Truyền toàn bộ dữ liệu mẫu vào content renderer
          data={clubData}
        />
      </div>
    </div>
  );
}
