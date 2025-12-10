import { useCallback, useEffect, useState } from 'react';
import {
  IoAddCircleOutline,
  IoCalendarOutline,
  IoChatbubbles,
  IoCheckmarkCircleOutline,
  IoChevronBack,
  IoCloseCircleOutline,
  IoPeople,
  IoTimeOutline,
} from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';
import ImageCarousel from '../../../components/gallery/ImageCarousel';
import { eventService } from '../../../services/eventService';

// Dữ liệu ban đầu (Giữ nguyên)
const initialEventState = {
  id: null,
  name: 'Đang tải...',
  status: 'PENDING',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  introduction: 'Đang tải chi tiết sự kiện...',
  content: '',
  reason: '',
  plan: '',
  images: [],
};

// Hàm định dạng ngày/giờ (Giữ nguyên)
const formatDateTime = (date, time) => {
  if (!date || !time) return 'Chưa xác định';
  const parts = date.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]} lúc ${time}`;
  }
  return `${date} lúc ${time}`;
};

// Hàm xác định màu sắc và icon dựa trên trạng thái (Giữ nguyên)
const getStatusDisplay = status => {
  switch (status) {
    case 'ACTIVE':
      return {
        text: 'ACTIVE',
        style: 'bg-green-100 text-green-700 border-green-300',
        icon: <IoCheckmarkCircleOutline className='mr-1 h-5 w-5' />,
      };
    case 'ENDED':
      return {
        text: 'ENDED',
        style: 'bg-red-100 text-red-700 border-red-300',
        icon: <IoTimeOutline className='mr-1 h-5 w-5' />,
      };
    case 'PENDING':
      return {
        text: 'PENDING',
        style: 'bg-yellow-100 text-yellow-700 border-yellow-300',
        icon: <IoTimeOutline className='mr-1 h-5 w-5' />,
      };
    case 'REJECTED':
      return {
        text: 'REJECTED',
        style: 'bg-red-200 text-red-800 border-red-400',
        icon: <IoChatbubbles className='mr-1 h-5 w-5' />,
      };
    default:
      return {
        text: status || 'UNKNOWN',
        style: 'bg-gray-100 text-gray-700 border-gray-300',
        icon: null,
      };
  }
};

// Component chính
export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(initialEventState);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 💡 STATE: Quản lý trạng thái tham gia sự kiện
  const [isJoined, setIsJoined] = useState(false);
  const [isParticipationLoading, setIsParticipationLoading] = useState(false);

  // --- HÀM TẢI TRẠNG THÁI THAM GIA ---
  const checkJoin = useCallback(async eventId => {
    if (!eventId) return;
    setIsParticipationLoading(true);
    try {
      // Gọi API checkJoin (đã được sửa tên)
      const response = await eventService.checkJoin(eventId);
      // Cập nhật trạng thái tham gia dựa trên response { joined: boolean, ... }
      setIsJoined(response.joined);
    } catch (err) {
      console.error('Error checking participation:', err);
      setIsJoined(false);
    } finally {
      setIsParticipationLoading(false);
    }
  }, []);

  // --- HÀM THAM GIA SỰ KIỆN ---
  const handleJoinEvent = useCallback(async () => {
    if (!event.id || isParticipationLoading) return;

    setIsParticipationLoading(true);
    try {
      // Gọi API joinEvent
      await eventService.joinEvent(event.id);
      setIsJoined(true);
      alert('Tham gia sự kiện thành công!');
    } catch (e) {
      setError(`Tham gia sự kiện thất bại: ${e.message}`);
    } finally {
      setIsParticipationLoading(false);
    }
  }, [event.id, isParticipationLoading]);

  // --- HÀM HỦY THAM GIA SỰ KIỆN ---
  const handleCancelJoin = useCallback(async () => {
    if (!event.id || isParticipationLoading) return;
    if (!window.confirm('Bạn có chắc chắn muốn hủy tham gia sự kiện này?'))
      return;

    setIsParticipationLoading(true);
    try {
      // Gọi API cancelJoinEvent
      await eventService.cancelJoinEvent(event.id);
      setIsJoined(false);
      alert('Hủy tham gia sự kiện thành công!');
    } catch (e) {
      setError(`Hủy tham gia sự kiện thất bại: ${e.message}`);
    } finally {
      setIsParticipationLoading(false);
    }
  }, [event.id, isParticipationLoading]);

  // --- HÀM TẢI DỮ LIỆU ---
  const fetchEventDetail = useCallback(async eventId => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await eventService.getEventDetail(eventId);

      setEvent({
        ...initialEventState,
        ...response,
        images: response.images || [],
        introduction: response.introduction || 'Không có giới thiệu.',
        content: response.content || 'Không có nội dung chi tiết.',
        reason: response.reason || 'Không có lý do/mục tiêu.',
        plan: response.plan || 'Không có kế hoạch hoạt động.',
      });
    } catch (err) {
      console.error('Error fetching event detail:', err);
      setError(
        'Không thể tải chi tiết sự kiện. ID không tồn tại hoặc lỗi server.'
      );
      setEvent(initialEventState);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // --- EFFECT: Gọi API khi component mount ---
  useEffect(() => {
    if (id) {
      fetchEventDetail(id);
      // 💡 Gọi hàm checkJoin (đã được sửa tên)
      checkJoin(id);
    } else {
      setError('Không tìm thấy ID sự kiện.');
      setIsLoading(false);
    }
  }, [id, fetchEventDetail, checkJoin]);

  // --- HÀM CHUYỂN TRANG (Giữ nguyên) ---
  const handleFeedbackClick = useCallback(() => {
    if (event.id) {
      navigate(`/management/event/feedback-list/${event.id}`);
    }
  }, [event.id, navigate]);

  const handleParticipantClick = useCallback(() => {
    if (event.id) {
      navigate(`/management/event/participants/${event.id}`);
    }
  }, [event.id, navigate]);

  // Lấy style và text cho trạng thái
  const statusDisplay = getStatusDisplay(event.status);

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
    <div className='bg-white p-6'>
      {/* Header và Actions */}
      <div className='mb-8 flex items-center justify-between pb-4'>
        <a
          href='#'
          className='flex items-center text-base font-medium text-blue-600 transition hover:text-blue-800'
        >
          <IoChevronBack className='mr-1 h-5 w-5' />
          Quay lại Danh sách Sự kiện
        </a>

        <div className='flex space-x-3 text-sm'>
          {/* Danh sách tham gia */}
          <button
            onClick={handleParticipantClick}
            disabled={!event.id}
            className='flex items-center space-x-1 rounded-full bg-blue-100 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-200 disabled:opacity-50'
          >
            <IoPeople className='h-5 w-5' />
            <span>Danh sách tham gia</span>
          </button>
          {/* Feedback list */}
          <button
            onClick={handleFeedbackClick}
            disabled={!event.id}
            className='flex items-center space-x-1 rounded-full bg-purple-100 px-4 py-2 font-medium text-purple-700 transition hover:bg-purple-200 disabled:opacity-50'
          >
            <IoChatbubbles className='h-5 w-5' />
            <span>Feedback list</span>
          </button>
        </div>
      </div>

      {/* Tiêu đề & Trạng thái & Thời gian */}
      <div className='mb-8'>
        <div className='flex items-center justify-between'>
          <h1 className='text-2xl leading-tight font-extrabold text-gray-900'>
            {event.name}
          </h1>
          {/* 💡 NÚT HÀNH ĐỘNG CỦA NGƯỜI DÙNG: JOIN/CANCEL JOIN */}
          {event.status === 'ACTIVE' && (
            <button
              onClick={isJoined ? handleCancelJoin : handleJoinEvent}
              disabled={isParticipationLoading}
              className={`flex min-w-[120px] items-center space-x-1 rounded-full px-4 py-2 font-semibold transition ${
                isJoined
                  ? 'bg-red-500 text-white hover:bg-red-600' // Đã tham gia -> Nút Cancel
                  : 'bg-green-500 text-white hover:bg-green-600' // Chưa tham gia -> Nút Join
              } disabled:opacity-50`}
            >
              {isParticipationLoading ? (
                <span>Đang xử lý...</span>
              ) : isJoined ? (
                <>
                  <IoCloseCircleOutline className='h-5 w-5' />
                  <span>Hủy Tham gia</span>
                </>
              ) : (
                <>
                  <IoAddCircleOutline className='h-5 w-5' />
                  <span>Tham gia Sự kiện</span>
                </>
              )}
            </button>
          )}
        </div>
        {/* Status Chip */}
        <div
          className={`mt-3 inline-flex items-center rounded-full px-4 py-1 text-base font-semibold ${statusDisplay.style}`}
        >
          {statusDisplay.icon}
          {statusDisplay.text}
        </div>

        {/* Thông tin Ngày giờ */}
        <div className='mt-4 grid grid-cols-1 gap-4 text-sm md:grid-cols-2'>
          <div className='flex items-center space-x-2 text-gray-700'>
            <IoCalendarOutline className='h-5 w-5 text-gray-500' />
            <span className='font-medium'>Bắt đầu:</span>
            <span>{formatDateTime(event.startDate, event.startTime)}</span>
          </div>
          <div className='flex items-center space-x-2 text-gray-700'>
            <IoTimeOutline className='h-5 w-5 text-gray-500' />
            <span className='font-medium'>Kết thúc:</span>
            <span>{formatDateTime(event.endDate, event.endTime)}</span>
          </div>
        </div>
      </div>

      {/* Hình ảnh */}
      <div className='mb-8'>
        <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
          Hình ảnh Sự kiện
        </h3>
        <div className='overflow-hidden rounded-xl shadow-lg'>
          <ImageCarousel images={event.images} />
        </div>
      </div>

      {/* Nội dung chi tiết - Dùng bố cục section rõ ràng */}
      <div className='space-y-10'>
        {/* Giới thiệu */}
        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Giới thiệu Chung
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.introduction}
          </p>
        </div>

        {/* Nội dung (Content) */}
        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Nội dung Chi tiết
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.content}
          </p>
        </div>

        {/* Lý do và mục tiêu */}
        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Lý do & Mục tiêu
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.reason}
          </p>
        </div>

        {/* Kế hoạch hoạt động */}
        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Kế hoạch Hoạt động
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.plan}
          </p>
        </div>
      </div>
    </div>
  );
}
