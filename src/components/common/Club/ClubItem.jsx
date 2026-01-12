import ListAvatar from '../../gallery/ListAvatar';
import Content from '../Frame/AttachedItem/Content';

export default function ClubItem({ club, onClubClick }) {
  // Thêm onClubClick nếu muốn click vào card
  const {
    id: clubId, // Thêm id để có thể click vào card
    avatarUrl,
    status, // Sử dụng để quyết định nút hành động
    name,
    numberOfMember,
    introduction,
  } = club;

  // Logic hiển thị nút hành động
  const getActionButton = () => {
    let text = 'Join';
    let bgColor = 'bg-blue-600';
    let hoverColor = 'hover:bg-blue-700';

    if (status === 'Followed') {
      text = 'Member';
      bgColor = 'bg-green-500';
      hoverColor = 'cursor-default';
    } else if (status === 'Join') {
      text = '';
      bgColor = 'bg-yellow-500';
      hoverColor = 'cursor-default';
    } else if (status === 'FOLLOWED') {
      // Giả định có trạng thái FOLLOWED
      text = 'Administered';
      bgColor = 'bg-gray-400';
      hoverColor = 'cursor-default';
    }
    if (status === 'ACTIVE') {
      text = 'Active';
      bgColor = 'bg-green-500';
      hoverColor = 'cursor-default';
    }
    return (
      <button
        // onClick={() => handleActionButtonClick(clubId, status)} // Nếu có hàm xử lý cụ thể
        className={`min-w-[100px] rounded-full px-3 py-1.5 text-sm font-medium text-white transition ${bgColor} ${hoverColor}`}
        disabled={
          status === 'Join' ||
          status === 'Followed' ||
          status === 'Administered'
        }
      >
        {text}
      </button>
    );
  };

  return (
    <div
      className='mb-4 cursor-pointer rounded-xl bg-white transition duration-200 ease-in-out hover:shadow-lg'
      onClick={() => onClubClick && onClubClick(clubId)} // Gọi onClubClick nếu có
    >
      <div className='p-5'>
        {/* CONTAINER CHUNG (Flexbox) */}
        <div className='flex items-start justify-between'>
          {/* LEFT: AVATAR, TÊN, SỐ TV, GIỚI THIỆU, NÚT THEO DÕI */}
          <div className='flex flex-grow'>
            {/* KHỐI AVATAR VÀ NỘI DUNG (Căn ngang) */}
            <div className='flex flex-grow items-start space-x-4'>
              {/* Avatar: Vuông to (h-16 w-16) và bo góc nhẹ */}
              <img
                src={avatarUrl || 'https://i.pravatar.cc/64'} // Kích thước 64px
                alt='Avatar'
                className='h-20 w-20 flex-shrink-0 rounded-lg border border-gray-200 object-cover shadow-md'
              />

              {/* Container Nội dung chính (Tên, Số thành viên, Giới thiệu) */}
              <div className='flex min-w-0 flex-1 flex-col'>
                {/* HÀNG TRÊN: Tên CLB và Nút Theo dõi */}
                <div className='flex items-start justify-between'>
                  {/* Tên CLB */}
                  <p className='truncate text-xl leading-snug font-bold text-gray-900 transition hover:text-blue-600'>
                    {name || 'New Club'}
                  </p>

                  {/* NÚT THEO DÕI */}
                  {/* Hiển thị nút "Theo dõi" chỉ khi status không phải 'ACTIVE' hoặc 'PENDING' */}
                </div>
                <div className='flex items-center'>
                  <ListAvatar clubId={clubId} />
                  {/* Số lượng thành viên */}
                  <span className='mt-0.5 text-sm text-gray-500'>
                    {numberOfMember || 0} thành viên
                  </span>
                </div>
                {/* Nội dung Giới thiệu (Ẩn nếu quá ngắn, hoặc giới hạn số dòng) */}
                <div className='mt-2 text-sm text-gray-700'>
                  {introduction ? (
                    <Content description={introduction} />
                  ) : (
                    <p>Wibu ye yeah</p>
                  )}
                </div>
              </div>
            </div>
          </div>
          {status !== 'Join' &&
            status !== 'Followed' &&
            status !== 'Administrator' && (
              <div className='ml-4 flex flex-shrink-0 flex-col items-center justify-center self-center'>
                {getActionButton()}
              </div>
            )}
          {/* RIGHT: NÚT HÀNH ĐỘNG (Tham gia / Thành viên / Đang chờ) */}
        </div>
      </div>
    </div>
  );
}
