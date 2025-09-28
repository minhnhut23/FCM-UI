export default function ListAvatar() {
  const members = [
    'https://i.pravatar.cc/40?img=1',
    'https://i.pravatar.cc/40?img=2',
    'https://i.pravatar.cc/40?img=3',
    'https://i.pravatar.cc/40?img=4',
    'https://i.pravatar.cc/40?img=5', // lấy list ảnh lên
  ];
  return (
    <div>
      {/* -space để ảnh chồng lên nhau */}
      <div className='flex -space-x-3'>
        {members.map((url, index) => (
          <img
            key={url} //dùng url vì unique, thứ tự avt có thể thay đổi
            src={url}
            className='h-8 w-8 rounded-full border-2 border-white'
            alt={`Member ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
