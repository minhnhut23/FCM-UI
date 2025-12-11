import { useCallback } from 'react';
import { useNavigate } from 'react-router';
import ClubItem from '../../common/Club/ClubItem';

export default function ListLandingClubs({ clubs }) {
  const navigate = useNavigate(); // điều hướng sang trang detail
  // Hàm giả định xử lý việc nhấp vào CLB
  const handleClubClick = useCallback(
    clubId => {
      navigate(`/club/${clubId}`);
    },
    [navigate]
  );
  if (!clubs || clubs.length === 0) {
    return <p>Không có câu lạc bộ nào trong danh mục này.</p>;
  }
  return (
    <div className='mb-3 px-1'>
      {clubs.map(club => (
        // Truyền chi tiết của MỘT CLB xuống component con
        <ClubItem key={club.id} club={club} onClubClick={handleClubClick} />
      ))}
    </div>
  );
}
