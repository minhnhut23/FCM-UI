export default function ListAvatar() {
  const members = [
    'https://tse4.mm.bing.net/th/id/OIP.T45Xgb6Yr836ofy98vQBjAHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
    'https://i.pinimg.com/1200x/b2/67/9c/b2679c9fcd426805f046f3be1150f179.jpg',
    'https://i.pinimg.com/736x/50/8e/34/508e34131fd91e487d61e2fd049992a3.jpg',
    'https://i.pinimg.com/736x/56/f4/87/56f4872991f1dbfb51422f5b9a23114c.jpg',
    'https://i.pinimg.com/736x/4c/05/11/4c0511149db597d6d0ca59cb6c28bf3a.jpg', // lấy list ảnh lên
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
