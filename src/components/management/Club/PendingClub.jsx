<<<<<<< HEAD
import Content from '../../common/Frame/AttachedItem/Content';
=======
import Content from '../../common/Content';
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa
import ListAvatar from '../../gallery/ListAvatar';

// Giả định: Bạn sẽ truyền các hàm xử lý hành động (onAccept, onRefuse) từ component cha
export default function PendingClub({ club, onClubClick }) {
  const {
    id: clubId, // Thêm clubId để dùng trong hành động
    avtUrl,
    name,
    numberOfMember,
    introduction,
  } = club;

  return (
    // 1. CONTAINER CHÍNH: Thay mb-3 và px-6 py-3 bằng p-5, thêm hover:shadow-lg
    <div className='mb-4 rounded-xl bg-white transition duration-200 ease-in-out hover:shadow-lg'>
      <div className='p-5' onClick={() => onClubClick && onClubClick(clubId)}>
        {/* CONTAINER CHUNG (Flexbox) */}
        <div className='flex items-start justify-between'>
          {/* LEFT: AVATAR, TÊN, SỐ TV, GIỚI THIỆU */}
          <div className='flex flex-grow'>
            {/* KHỐI AVATAR VÀ NỘI DUNG (Căn ngang) */}
            <div className='flex flex-grow items-start space-x-4'>
              {/* Avatar: H-20 W-20 và bo góc nhẹ (Giống ClubItem) */}
              <img
                src={avtUrl || 'https://i.pravatar.cc/64'}
                alt='Avatar'
                className='h-20 w-20 flex-shrink-0 rounded-lg border border-gray-200 object-cover shadow-md'
              />

              {/* Container Nội dung chính (Tên, Số thành viên, Giới thiệu) */}
              <div className='flex min-w-0 flex-1 flex-col'>
                {/* Tên CLB */}
                <p className='truncate text-xl leading-snug font-bold text-gray-900'>
                  {name || 'CLB Mới'}
                </p>

                {/* Số lượng thành viên */}
                <div className='flex items-center'>
                  <ListAvatar />
                  <span className='mt-0.5 text-sm text-gray-500'>
                    {numberOfMember || 0} members
                  </span>
                </div>

                {/* Nội dung Giới thiệu */}
                <div className='mt-2 text-sm text-gray-700'>
                  <Content
                    description={introduction || 'Chưa có giới thiệu.'}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
