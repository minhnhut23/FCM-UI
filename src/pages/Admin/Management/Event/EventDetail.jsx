import { useCallback, useEffect, useState } from 'react';
import {
  IoChatbubbles,
  IoChevronBack,
  IoPencil,
  IoPeople,
} from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';
import PostGallery from '../../../../components/gallery/PostGallery';
import { eventService } from '../../../../services/eventService';

// Khởi tạo state rỗng hoặc loading
const initialEventState = {
  id: null,
  name: 'Loading...',
  status: 'Loading...',
  isPending: true,
  isApproved: false,
  introduction: '',
  content: '',
  plan: '',
  images: [],
  startDate: '',
  startTime: '',
  endDate: '',
  endTime: '',
};

// Component chính
export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(initialEventState);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const handleFeedbackClick = useCallback(() => {
    // Đảm bảo event.id đã được tải
    if (event.id) {
      // Thay đổi đường dẫn này theo routing của bạn
      navigate(`/management/event/feedback`);
    }
  }, [event.id, navigate]);
  // --- HÀM FETCH DỮ LIỆU ---
  const fetchEvent = useCallback(async eventId => {
    setIsLoading(true);
    setError(null);
    console.log('Fetching event with ID:', eventId);
    try {
      const data = await eventService.getEventDetail(eventId);
      console.log('API Data received successfully:', data);
      setEvent({
        ...data,
        isPending: data.status === 'PENDING',
        isApproved: data.status === 'ACTIVE',
      });
    } catch (err) {
      console.error('Error fetching event detail:', err);
      setError('Không thể tải chi tiết sự kiện.');
      setEvent(initialEventState); // Reset state khi lỗi
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (id) {
      fetchEvent(id);
    }
  }, [id, fetchEvent]);

  // --- XỬ LÝ DUYỆT SỰ KIỆN ---
  const handleApprove = useCallback(async () => {
    if (!event.id) return;

    try {
      setIsLoading(true);
      await eventService.approveEvent(event.id); // 💡 Cập nhật UI với trạng thái API: ACTIVE

      setEvent(prev => ({
        ...prev,
        status: 'ACTIVE', // SỬA: Dùng trạng thái API (ACTIVE)
        isApproved: true,
        isPending: false,
      }));
    } catch (e) {
      setError(`Duyệt sự kiện thất bại: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  }, [event.id]);
  // --- XỬ LÝ TỪ CHỐI SỰ KIỆN ---
  const handleReject = useCallback(async () => {
    if (!event.id) return;

    try {
      setIsLoading(true); // Thêm lại trạng thái loading
      await eventService.rejectEvent(event.id); // 💡 Cập nhật UI với trạng thái API: REJECTED

      setEvent(prev => ({
        ...prev,
        status: 'REJECTED', // SỬA: Dùng trạng thái API (REJECTED)
        isApproved: false,
        isPending: false,
      }));
    } catch (e) {
      setError(`Từ chối sự kiện thất bại: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  }, [event.id]);
  // Hàm xác định màu sắc dựa trên trạng thái
  const getStatusStyles = status => {
    switch (status) {
      case 'ACTIVE': // Trạng thái sau khi được Duyệt
      case 'APPROVED': // Nếu Backend trả về APPROVED
        return 'bg-green-100 text-green-700';
      case 'REJECTED': // Trạng thái sau khi bị Từ chối
        return 'bg-red-100 text-red-700';
      case 'PENDING': // Trạng thái Chờ duyệt
        return 'bg-neutral-100 text-neutral-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (isLoading && event.id === null) {
    return <p className='py-10 text-center'>Đang tải chi tiết sự kiện...</p>;
  }

  if (error) {
    return <p className='py-10 text-center text-red-600'>{error}</p>;
  }

  // --- START RETURN JSX ---
  return (
    <div className='mx-auto max-w-4xl rounded-xl bg-white p-4 shadow-lg sm:p-6'>
      {/* Header và Back Link */}
      <div className='mb-6 flex items-center justify-between border-b pb-4'>
        <a
          href='#'
          className='flex items-center text-sm font-medium text-blue-600 transition hover:text-blue-800'
        >
          <IoChevronBack className='mr-1 h-4 w-4' />
          Back to event
        </a>

        <div className='flex space-x-3 text-sm'>
          {/* Các nút hành động khác */}
          {/* ... (Giữ nguyên các nút Chỉnh sửa, Danh sách tham gia, Feedback list) ... */}
          <button className='flex items-center space-x-1 rounded-full bg-gray-100 px-3 py-1.5 text-gray-700 transition hover:bg-gray-200'>
            <IoPencil />
            <span>Chỉnh sửa</span>
          </button>
          <button className='flex items-center space-x-1 rounded-full bg-gray-100 px-3 py-1.5 text-gray-700 transition hover:bg-gray-200'>
            <IoPeople />
            <span>Danh sách tham gia</span>
          </button>
          <button
            onClick={handleFeedbackClick} // 💡 THÊM XỬ LÝ SỰ KIỆN
            disabled={!event.id} // Vô hiệu hóa nếu ID chưa có
            className='flex items-center space-x-1 rounded-full bg-gray-100 px-3 py-1.5 text-gray-700 transition hover:bg-gray-200'
          >
            <IoChatbubbles />
            <span>Feedback list</span>
          </button>
        </div>
      </div>

      {/* Tiêu đề & Trạng thái */}
      <h1 className='mb-6 text-3xl font-extrabold text-gray-900'>
        {event.name}
      </h1>

      <div className='mb-8 grid grid-cols-1 gap-4 text-sm md:grid-cols-3'>
        <div className='rounded-lg border bg-gray-50 p-3'>
          <p className='text-xs font-medium text-gray-500'>Thời gian diễn ra</p>
          <p className='text-lg font-semibold'>
            {event.startDate} {event.startTime} - {event.endDate}{' '}
            {event.endTime}
          </p>
        </div>
        <div className='flex flex-col justify-center rounded-lg border p-3'>
          <p className='text-xs font-medium text-gray-500'>Trạng thái</p>
          <p
            className={`rounded-full p-1 text-center text-lg font-bold ${getStatusStyles(event.status)}`}
          >
            {event.status}
          </p>
        </div>
      </div>

      {/* Duyệt/Từ chối (Chỉ hiện khi Chờ duyệt) */}
      {event.isPending && (
        <div className='mb-8 flex justify-end space-x-4'>
          <button
            onClick={handleApprove}
            disabled={isLoading}
            className='rounded-lg border border-green-500 px-6 py-2 font-bold text-green-500 shadow-md transition hover:bg-green-50 hover:text-green-600 disabled:opacity-50'
          >
            {isLoading ? 'Đang xử lý...' : 'Duyệt'}
          </button>
          <button
            onClick={handleReject}
            disabled={isLoading}
            className='rounded-lg border border-red-500 px-6 py-2 font-bold text-red-500 shadow-md transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50'
          >
            {isLoading ? 'Đang xử lý...' : 'Từ chối'}
          </button>
        </div>
      )}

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

        {/* Hình ảnh */}
        <div>
          <h3 className='mb-2 text-xl font-bold text-gray-800'>Hình ảnh</h3>
          <div className='overflow-hidden rounded-xl border shadow-lg'>
            <PostGallery images={event.images || []} />
          </div>
        </div>

        {/* Nội dung (content) */}
        <div>
          <h3 className='mb-2 text-xl font-bold text-gray-800'>
            Nội dung chi tiết
          </h3>
          <p className='whitespace-pre-line text-gray-700'>{event.content}</p>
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
