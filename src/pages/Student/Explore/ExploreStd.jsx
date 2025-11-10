import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import ClubListFrame from '../../../components/common/ClubListFrame';
import LandingExplore from '../../../components/explore/LandingExplore';
import { clubService } from '../../../services/clubService';

export default function ExploreStd() {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedClub, setSelectedClub] = useState(null); // State để lưu CLB được chọn

  const navigate = useNavigate(); // điều hướng sang trang detail
  // Hàm giả định xử lý việc nhấp vào CLB
  const handleClubClick = useCallback(
    clubId => {
      navigate(`/explore/clbpage/${clubId}`);
    },
    [navigate]
  );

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

  return (
    <div>
      <ClubListFrame
        clubs={clubs} // Sử dụng renderItem để hiển thị ClubInfo
        renderItem={club => (
          <LandingExplore
            club={club}
            key={club.id}
            onClubClick={handleClubClick}
          />
        )}
      />
    </div>
  );
}
