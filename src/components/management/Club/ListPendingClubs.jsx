import PendingClub from './PendingClub';

export default function ListPendingClubs({ clubs }) {
  if (!clubs || clubs.length === 0) {
    return <p>Không có câu lạc bộ nào trong danh mục này.</p>;
  }
  return (
    <div className='mb-3 px-1'>
      {clubs.map(club => (
        // Truyền chi tiết của MỘT CLB xuống component con
        <PendingClub key={club.id} club={club} />
      ))}
    </div>
  );
}
