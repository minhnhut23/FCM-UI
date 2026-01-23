import { useCallback } from 'react';
import { useNavigate } from 'react-router';
import ClubItem from '../../common/Club/ClubItem';

export default function ListLandingClubs({ clubs }) {
  const navigate = useNavigate(); // điều hướng sang trang detail
  // Hàm giả định xử lý việc nhấp vào CLB
  const handleClubClick = useCallback(
    clubId => {
      // Tìm dữ liệu của club cụ thể trong danh sách dựa trên clubId
      const targetClub = clubs.find(c => c.id === clubId);

      if (!targetClub) return;

      // Kiểm tra trạng thái để điều hướng đúng trang
      if (targetClub.status === 'PENDING' || targetClub.status === 'Pending') {
        // Điều hướng sang trang xem chi tiết đơn đăng ký của Sinh viên
        navigate(`/club/create/${clubId}`);
      } else {
        // Điều hướng sang trang chính thức của CLB
        navigate(`/club/${clubId}`);
      }
    },
    [navigate, clubs] // Thêm clubs vào dependencies để hàm cập nhật khi dữ liệu thay đổi
  );
  if (!clubs || clubs.length === 0) {
    return <p>No clubs available in this category.</p>;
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
