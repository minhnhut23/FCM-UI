<<<<<<< HEAD
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import ClubItem from '../../../../components/common/Club/ClubItem';
import ClubListFrame from '../../../../components/common/Club/ClubListFrame';
=======
import { useEffect, useState } from 'react';
import ClubInfo from '../../../../components/common/ClubInfo';
import ClubListFrame from '../../../../components/common/ClubListFrame';
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa
import ManagementFrame from '../../../../components/management/Club/ManagementFrame';
import PendingClub from '../../../../components/management/Club/PendingClub';
import { clubService } from '../../../../services/clubService';

export default function ClubManage() {
  const [activeTab, setActiveTab] = useState('Active');
  const navigate = useNavigate();
  // SỬ DỤNG STATE RIÊNG CHO MỖI LOẠI DỮ LIỆU
  const [activeClubs, setActiveClubs] = useState([]);
  const [pendingClubs, setPendingClubs] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      setError(null);
      try {
        // clubService.fetchAllClubs() trả về object { content: [...] }
        // clubService.fetchPendingClubs() trả về MẢNG trực tiếp [...]
        const [allClubsResponse, pendingClubsData] = await Promise.all([
          clubService.fetchAllClubs(),
          clubService.fetchPendingClubs(),
        ]);

        // --- 1. Xử lý Active Clubs (Từ allClubsResponse) ---
        // Lấy mảng CLB từ trường "content"
        const allClubs = allClubsResponse || [];

        if (Array.isArray(allClubs)) {
          // Lọc các CLB có status là 'ACTIVE'. (Có thể có thêm DRAFT, PENDING, REJECTED)
          setActiveClubs(allClubs.filter(club => club.status === 'ACTIVE'));
        } else {
          console.error('Error: Active Club data is not an array.');
        }

        // --- 2. Xử lý Pending Clubs (Từ pendingClubsData) ---
        // Dữ liệu pendingClubsData là MẢNG trực tiếp (như mẫu bạn cung cấp)

        if (Array.isArray(pendingClubsData)) {
          // Vì API này có vẻ đã lọc sẵn, ta chỉ cần đảm bảo status là PENDING
          setPendingClubs(
            pendingClubsData.filter(club => club.status === 'PENDING')
          );
        } else {
          console.error('Error: Pending Club data is not an array.');
        }
      } catch (err) {
        setError(err.message || 'Cannot load club data.');
        console.error('Error fetching clubs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);
  // Hàm giả định xử lý việc nhấp vào CLB

  const handleAllClubClick = useCallback(
    clubId => {
      navigate(`/club/${clubId}`);
    },
    [navigate]
  );

  const handlePendingClubClick = useCallback(
    clubId => {
      navigate(`/management/club/create/${clubId}`);
    },
    [navigate]
  );
  if (loading) return <p className='p-4 text-center'>Loading clubs...</p>;
  if (error)
    return <p className='p-4 text-center text-red-500'>Error: {error}</p>;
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
          renderItem={club => (
            <ClubItem club={club} onClubClick={handleAllClubClick} />
          )}
        />
      ) : (
        <ClubListFrame
          clubs={pendingClubs} // Sử dụng renderItem để hiển thị PendingClub
          renderItem={club => (
            <PendingClub club={club} onClubClick={handlePendingClubClick} />
          )}
        />
      )}
    </ManagementFrame>
  );
}
