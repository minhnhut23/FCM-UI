import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import ClubItem from '../../../../components/common/Club/ClubItem';
import ClubListFrame from '../../../../components/common/Club/ClubListFrame';
import ManagementFrame from '../../../../components/management/Club/ManagementFrame';
import PendingClub from '../../../../components/management/Club/PendingClub';
import { clubService } from '../../../../services/clubService';

export default function ClubManage() {
  const [activeTab, setActiveTab] = useState('Active');
  const navigate = useNavigate();

  // STATE CHO TỪNG LOẠI DỮ LIỆU
  const [activeClubs, setActiveClubs] = useState([]);
  const [pendingClubs, setPendingClubs] = useState([]);
  const [updateClubs, setUpdateClubs] = useState([]); // List các CLB chờ duyệt Update

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch 3 loại dữ liệu cùng lúc
        // Giả định backend có api fetchUpdateRequests hoặc filter theo status 'UPDATING'
        const [allClubsResponse, pendingClubsData, updateClubsData] =
          await Promise.all([
            clubService.fetchAllClubs(),
            clubService.fetchPendingClubs(),
            clubService.fetchAllUpdateClubRequests({ status: 'PENDING' }),
          ]);

        // 1. Xử lý Active Clubs
        const allClubs = allClubsResponse || [];
        if (Array.isArray(allClubs)) {
          setActiveClubs(allClubs.filter(club => club.status === 'ACTIVE'));
        }

        // 2. Xử lý Pending Clubs (Tạo mới)
        if (Array.isArray(pendingClubsData)) {
          setPendingClubs(
            pendingClubsData.filter(club => club.status === 'PENDING')
          );
        }

        // 3. Xử lý Update Clubs (Cập nhật thông tin)
        const updateData = updateClubsData?.content || updateClubsData || [];
        setUpdateClubs(updateData);
      } catch (err) {
        setError(err.message || 'Cannot load club data.');
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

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

  // Điều hướng riêng cho duyệt Update
  const handleUpdateClubClick = useCallback(
    clubId => {
      navigate(`/management/club/update-request/${clubId}`);
    },
    [navigate]
  );

  if (loading) return <p className='p-4 text-center'>Loading clubs...</p>;
  if (error)
    return <p className='p-4 text-center text-red-500'>Error: {error}</p>;

  return (
    <ManagementFrame
      title='Club Management'
      placeholder='Find club'
      extraButton='+ New Club'
      // Cấu trúc Tab kèm chấm đỏ:
      // Chú thích: Component ManagementFrame cần hỗ trợ render badge hoặc object tab
      tabs={['Active', 'Pending', 'Update']}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* Tab Active */}
      {activeTab === 'Active' && (
        <ClubListFrame
          clubs={activeClubs}
          renderItem={club => (
            <div key={club.id || club.clubId}>
              {' '}
              {/* Key nằm ở thẻ ngoài cùng của renderItem */}
              <ClubItem club={club} onClubClick={handleAllClubClick} />
            </div>
          )}
        />
      )}

      {/* Tab Pending */}
      {activeTab === 'Pending' && (
        <ClubListFrame
          clubs={pendingClubs}
          renderItem={club => (
            <div key={club.id}>
              <PendingClub club={club} onClubClick={handlePendingClubClick} />
            </div>
          )}
        />
      )}

      {/* Tab Update */}
      {activeTab === 'Update' && (
        <ClubListFrame
          clubs={updateClubs}
          renderItem={club => (
            <div key={club.requestId}>
              <PendingClub club={club} onClubClick={handleUpdateClubClick} />
            </div>
          )}
        />
      )}
    </ManagementFrame>
  );
}
