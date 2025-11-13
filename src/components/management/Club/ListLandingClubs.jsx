import ClubInfo from '../../common/Club/ClubInfo';

export default function ListLandingClubs({ clubs }) {
  if (!clubs || clubs.length === 0) {
    return <p>Không có câu lạc bộ nào trong danh mục này.</p>;
  }
  return (
    <div className='mb-3 px-1'>
      {clubs.map(club => (
        // Truyền chi tiết của MỘT CLB xuống component con
        <ClubInfo key={club.id} club={club} />
      ))}
    </div>
  );
}
