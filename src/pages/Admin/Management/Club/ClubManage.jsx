import { useEffect, useState } from 'react';
import ClubDetail from '../../../../components/common/Club/ClubDetail';
import ClubListFrame from '../../../../components/common/Club/ClubListFrame';
import ManagementFrame from '../../../../components/management/Club/ManagementFrame';
import PendingClub from '../../../../components/management/Club/PendingClub';
import { clubService } from '../../../../services/clubService';

export default function ClubManage() {
  const [activeTab, setActiveTab] = useState('Active');
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const data = await clubService.fetchAllClubs();

        // lấy dữ liệu của api
        if (Array.isArray(data)) {
          setClubs(data);
        } else {
          console.error('Unexpected data structure:', data);
        }
      } catch (err) {
        setError(err.message || 'Không thể kết nối đến máy chủ.');
        console.error('Error fetching clubs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchClubs();
  }, []);
  if (loading) return <p className='p-4 text-center'>Loading clubs...</p>;
  if (error)
    return <p className='p-4 text-center text-red-500'>Error: {error}</p>;
  // Lọc dữ liệu
  const activeClubs = clubs.filter(club => club.status === 'ACTIVE');
  const pendingClubs = clubs.filter(club => club.status === 'PENDING');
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
        <ClubListFrame
          clubs={activeClubs} // Sử dụng renderItem để hiển thị ClubInfo
          renderItem={club => <ClubDetail club={club} />}
        />
      ) : (
        <ClubListFrame
          clubs={pendingClubs} // Sử dụng renderItem để hiển thị PendingClub
          renderItem={club => <PendingClub club={club} />}
        />
      )}
    </ManagementFrame>
  );
}
