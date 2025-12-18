<<<<<<< HEAD
import { useNavigate } from 'react-router';
=======
import Content from '../../common/Content';
>>>>>>> 1268676814dfd0bc95b2d47d681ec3e1edc2a5fa

import { useAuth } from '../../../hooks/useAuth';
import Content from '../../common/Frame/AttachedItem/Content';

export default function ListEvent({ item }) {
  const navigate = useNavigate();
  const { images = [], name, introduction, status, id } = item;
  const { userRole } = useAuth();
  const isRole = roleToCheck => userRole === roleToCheck;
  const isAdmin = isRole('admin');
  const isStudent = isRole('student');
  const isGuest = !userRole || isRole('guest');
  // Lấy URL hình ảnh đầu tiên, nếu không có thì dùng placeholder
  const imgUrl =
    images && images.length > 0
      ? images[0].imageUrl
      : 'https://picsum.photos/600/300';

  // 💡 Sửa lỗi tham chiếu description: giờ dùng introduction
  const descriptionToShow = introduction;

  // Hàm tạo màu sắc và text cho status
  const getStatusStyle = status => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-green-100 text-green-700 hover:bg-green-200';
      case 'ENDED':
        return 'bg-red-100 text-red-700 hover:bg-red-200';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200';
      default:
        return 'bg-gray-200 text-gray-700 hover:bg-gray-300';
    }
  };

  const statusStyle = getStatusStyle(status);
  // ID sự kiện để chuyển hướng
  const handleEventClick = () => {
    if (isAdmin) {
      navigate(`/management/event/detail/${id}`);
      return;
    } // 2. Vai trò Sinh viên hoặc Khách (chỉ xem)

    if (isStudent || isGuest) {
      navigate(`/event/detail/${id}`);
      return;
    }
    navigate(`/`);
  };
  return (
    <div className='mb-4' onClick={handleEventClick}>
      <img
        src={imgUrl}
        alt={name}
        className='h-60 w-full rounded-t-lg object-cover'
      />

      <div className='relative rounded-b-lg px-6 py-3 shadow-md'>
        {/* Header */}
        <div className='flex items-center justify-between space-x-2'>
          <div className='flex items-center justify-between'>
            <p className='text-xl font-semibold'>{name}</p>
          </div>
          {/* Button Status */}
          <button
            className={`min-w-[100px] rounded-full px-3 py-2 text-base transition ${statusStyle}`}
          >
            {status}
          </button>
        </div>
        {/* Content */}

        <Content description={descriptionToShow} />
      </div>
    </div>
  );
}
