import ListEvent from '../../../components/management/Event/ListEvent';

export default function Event() {
  const TEST = [
    {
      id: 1,
      imgUrl: 'https://picsum.photos/seed/tech/600/300',
      title: 'Web Hackathon 2025',
      clubName: 'Tech Club',
      description: 'A 24-hour coding challenge...',
      status: 'On Going', // ✅ Thêm trường status
    },
    {
      id: 2,
      imgUrl: 'https://picsum.photos/seed/green/600/300',
      title: 'Eco Day',
      clubName: 'Green Life Club',
      description: 'Tree planting campaign...',
      status: 'Not Start', // ✅ Thêm trường status
    },
    {
      id: 3,
      imgUrl: 'https://picsum.photos/seed/art/600/300',
      title: 'Creative Night',
      clubName: 'Art Club',
      description: 'An evening of painting...',
      status: 'Ended', // ✅ Thêm trường status
    },
    {
      id: 4,
      imgUrl: 'https://picsum.photos/seed/sports/600/300',
      title: 'Football Championship',
      clubName: 'Sports Club',
      description: 'Inter-college football tournament...',
      status: 'On Pending', // ✅ Thêm trường status
    },
    {
      id: 5,
      imgUrl: 'https://picsum.photos/seed/sports/600/300',
      title: 'Football Championship',
      clubName: 'Sports Club',
      description: 'Inter-college football tournament...',
      status: 'On Pending', // ✅ Thêm trường status
    },
  ];

  return (
    <div style={{ maxHeight: '400px' }}>
      {TEST.map(event => (
        // Sử dụng hàm map() để render danh sách, KEY là bắt buộc!
        <ListEvent key={event.id} event={event} />
      ))}
    </div>
  );
}
