export default function ClubCard({ name, background }) {
  return (
    <div className='flex w-48 flex-col items-center overflow-hidden rounded-xl border border-gray-300 bg-white shadow-md'>
      {/* Ảnh banner CLB */}
      <div
        className='h-28 w-full'
        style={{
          backgroundImage: `url(${background || 'https://via.placeholder.com/300x150'})`, // Thêm ảnh mặc định nếu null
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>

      {/* Nội dung */}
      <div className='w-full p-2 text-center'>
        <h3
          className='truncate text-sm font-semibold text-gray-800'
          title={name} // Hiển thị tên đầy đủ khi di chuột vào
        >
          {name}
        </h3>
      </div>
    </div>
  );
}
