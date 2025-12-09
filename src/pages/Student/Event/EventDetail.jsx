import { useCallback, useEffect, useState } from 'react';
import { IoChatbubbles, IoChevronBack, IoPeople } from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';
import PostGallery from '../../../components/gallery/PostGallery ';
import { eventService } from '../../../services/eventService';

// Dữ liệu
const initialEventState = {
  id: null,
  name: 'Đang tải...',
  status: 'ACTIVE',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  introduction: 'Đang tải chi tiết sự kiện...',
  content: '',
  reason: '',
  plan: '',
  images: [], // Thêm các trường khác từ API nếu có
};

// Component chính
export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(initialEventState);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  // --- HÀM TẢI DỮ LIỆU ---
  const fetchEventDetail = useCallback(async eventId => {
    setIsLoading(true);
    setError(null);
    try {
      // GỌI API LẤY CHI TIẾT
      const response = await eventService.getEventDetail(eventId); // Cập nhật state với dữ liệu API (sử dụng các trường mới: name, introduction, content, ...)

      setEvent(response);
    } catch (err) {
      console.error('Error fetching event detail:', err);
      setError(
        'Không thể tải chi tiết sự kiện. ID không tồn tại hoặc lỗi server.'
      );
      setEvent(initialEventState); // Reset về trạng thái ban đầu
    } finally {
      setIsLoading(false);
    }
  }, []);
  // --- EFFECT: Gọi API khi component mount ---
  useEffect(() => {
    if (id) {
      fetchEventDetail(id);
    } else {
      setError('Không tìm thấy ID sự kiện.');
      setIsLoading(false);
    }
  }, [id, fetchEventDetail]); // Lấy URL ảnh đầu tiên

  if (isLoading && event.id === null) {
    return (
      <div className='mx-auto max-w-4xl p-12 text-center text-xl text-gray-500'>
        Đang tải chi tiết sự kiện...
      </div>
    );
  }
  if (error) {
    return (
      <div className='mx-auto max-w-4xl p-12 text-center text-xl text-red-500'>
        {error}
      </div>
    );
  }
  return (
    <div className='mx-auto max-w-4xl rounded-xl bg-white p-4 shadow-lg sm:p-6'>
      {/* Header và Back Link */}
      <div className='mb-6 flex items-center justify-between pb-4'>
        <a
          href='#'
          className='flex items-center text-sm font-medium text-blue-600 transition hover:text-blue-800'
        >
          <IoChevronBack className='mr-1 h-4 w-4' />
          Back to event
        </a>

        <div className='flex space-x-3 text-sm'>
          {/* Nút chỉnh sửa chỉ hiển thị nếu ĐÃ duyệt hoặc là người tạo */}
          <button className='flex items-center space-x-1 rounded-full bg-gray-100 px-3 py-1.5 text-gray-700 transition hover:bg-gray-200'>
            <IoPeople />
            <span>Danh sách tham gia</span>
          </button>
          <button className='flex items-center space-x-1 rounded-full bg-gray-100 px-3 py-1.5 text-gray-700 transition hover:bg-gray-200'>
            <IoChatbubbles />
            <span>Feedback list</span>
          </button>
        </div>
      </div>

      {/* Tiêu đề & Trạng thái */}
      <h1 className='mb-6 text-3xl font-extrabold text-gray-900'>
        {event.name}
      </h1>
      {/* Hình ảnh */}
      <div className='mb-2'>
        <h3 className='mb-2 text-xl font-bold text-gray-800'>Hình ảnh</h3>
        <div className='overflow-hidden rounded-xl border shadow-lg'>
          <PostGallery images={event.images} />
        </div>
      </div>

      <div className='mb-8 grid grid-cols-1 gap-4 text-sm md:grid-cols-3'>
        <div className='rounded-lg border bg-gray-50 p-3'>
          <p className='text-xs font-medium text-gray-500'>Thời gian diễn ra</p>
          <p className='text-lg font-semibold'>
            {event.startTime} - {event.endTime}
          </p>
        </div>
        <div className='rounded-lg border bg-gray-50 p-3'>
          <p className='text-xs font-medium text-gray-500'>Trạng thái</p>
          <p className='text-lg font-semibold'>{event.status}</p>
        </div>
      </div>

      <hr className='mb-8' />

      {/* Nội dung chi tiết */}
      <div className='space-y-8'>
        {/* Giới thiệu */}
        <div>
          <h3 className='mb-2 text-xl font-bold text-gray-800'>Giới thiệu</h3>
          <p className='whitespace-pre-line text-gray-700'>
            {event.introduction}
          </p>
        </div>

        {/* Nội dung (Có vẻ là nội dung chính, có thể hợp nhất với Giới thiệu) */}
        <div>
          <h3 className='mb-2 text-xl font-bold text-gray-800'>Nội dung</h3>
          <p className='whitespace-pre-line text-gray-700'>{event.content}</p>
        </div>

        {/* Lý do và mục tiêu */}
        <div>
          <h3 className='mb-2 text-xl font-bold text-gray-800'>
            Lý do và mục tiêu
          </h3>
          <p className='whitespace-pre-line text-gray-700'>{event.reason}</p>
        </div>

        {/* Kế hoạch hoạt động */}
        <div>
          <h3 className='mb-2 text-xl font-bold text-gray-800'>
            Kế hoạch hoạt động
          </h3>
          <p className='whitespace-pre-line text-gray-700'>{event.plan}</p>
        </div>
      </div>
    </div>
  );
}
