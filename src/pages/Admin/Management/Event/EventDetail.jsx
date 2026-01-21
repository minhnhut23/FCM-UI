import { useCallback, useEffect, useState } from 'react';
import {
  IoCalendarOutline,
  IoChatbubbles,
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoLocationOutline,
  IoPeople,
  IoTimeOutline, // Thêm icon location
  IoWalletOutline, // Thêm icon budget
} from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';
import ReasonPopup from '../../../../components/club/ReasonPopup';
import BackButton from '../../../../components/common/Frame/AttachedItem/BackButton';
import ImageCarousel from '../../../../components/gallery/ImageCarousel';
import { eventService } from '../../../../services/eventService';

const initialEventState = {
  id: null,
  name: 'Loading...',
  status: 'PENDING',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  introduction: 'Loading event details...',
  content: '',
  reason: '',
  plan: '',
  images: [],
  // Bổ sung các trường mới
  location: '',
  budget: null,
  eventType: null,
  note: '',
  signatureUrl: '',
};

// Giữ nguyên các hàm helper của bạn
const formatDateTime = (date, time) => {
  if (!date || !time) return 'Not set';
  const parts = date.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]} at ${time}`;
  }
  return `${date} at ${time}`;
};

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
        icon: <IoCloseCircleOutline className='mr-1 h-5 w-5' />,
      };
    default:
      return {
        text: status || 'UNKNOWN',
        style: 'bg-gray-100 text-gray-700 border-gray-300',
        icon: null,
      };
  }
};

export default function AdminEventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(initialEventState);
  const [isLoading, setIsLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [showRejectPopup, setShowRejectPopup] = useState(false);

  const fetchEventDetail = useCallback(async eventId => {
    setIsLoading(true);
    try {
      const response = await eventService.getEventDetail(eventId);
      setEvent({
        ...initialEventState,
        ...response,
        images: response.images || [],
        introduction: response.introduction || 'No introduction.',
        content: response.content || 'No detailed content.',
        reason: response.reason || 'No goals/reasons.',
        plan: response.plan || 'No activity plan.',
        // Map các trường mới từ JSON
        location: response.location || 'Not set',
        budget: response.budget || 0,
        eventType: response.eventType || 'N/A',
        note: response.note || '',
        signatureUrl: response.signatureUrl || '',
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (id) fetchEventDetail(id);
  }, [id, fetchEventDetail]);

  const handleApprove = async () => {
    if (!window.confirm('Confirm APPROVE this event?')) return;
    setIsActionLoading(true);
    try {
      await eventService.approveEvent(event.id);
      setEvent(prev => ({ ...prev, status: 'ACTIVE' }));
    } catch (e) {
      alert('Approval failed!');
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleRejectConfirm = async reasonText => {
    setIsActionLoading(true);
    try {
      const payload = { reason: reasonText };
      await eventService.rejectEvent(event.id, payload);
      setEvent(prev => ({ ...prev, status: 'REJECTED' }));
      setShowRejectPopup(false);
    } catch (e) {
      alert('Rejection failed!');
    } finally {
      setIsActionLoading(false);
    }
  };

  if (isLoading && event.id === null)
    return (
      <div className='p-20 text-center text-gray-400 italic'>Loading...</div>
    );

  const statusDisplay = getStatusDisplay(event.status);

  return (
    <div className='bg-white p-6'>
      {/* Header và Cụm nút chức năng quản lý - GIỮ NGUYÊN */}
      <div className='mb-8 flex items-center justify-between pb-4'>
        <BackButton />
        <div className='flex space-x-2 text-sm'>
          <button
            onClick={() => navigate(`/event/participants/${event.id}`)}
            className='flex items-center space-x-1 rounded-full bg-blue-100 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-200'
          >
            <IoPeople className='h-5 w-5' />
            <span>Participants</span>
          </button>
          <button
            onClick={() =>
              navigate(`/management/event/feedback-list/${event.id}`)
            }
            className='flex items-center space-x-1 rounded-full bg-orange-100 px-4 py-2 font-medium text-orange-700 transition hover:bg-orange-200'
          >
            <IoChatbubbles className='h-5 w-5' />
            <span>Feedbacks</span>
          </button>
        </div>
      </div>

      {/* Tiêu đề và Nút Duyệt/Từ chối - GIỮ NGUYÊN */}
      <div className='mb-8'>
        <div className='flex items-center justify-between'>
          <h1 className='text-2xl leading-tight font-extrabold text-gray-900'>
            {event.name}
          </h1>

          {event.status === 'PENDING' && (
            <div className='flex space-x-2'>
              <button
                onClick={() => setShowRejectPopup(true)}
                disabled={isActionLoading}
                className='flex items-center space-x-1 rounded-full bg-red-500 px-4 py-2 font-semibold text-white hover:bg-red-600 disabled:opacity-50'
              >
                <IoCloseCircleOutline className='h-5 w-5' />
                <span>Reject</span>
              </button>
              <button
                onClick={handleApprove}
                disabled={isActionLoading}
                className='flex items-center space-x-1 rounded-full bg-green-500 px-4 py-2 font-semibold text-white hover:bg-green-600 disabled:opacity-50'
              >
                <IoCheckmarkCircleOutline className='h-5 w-5' />
                <span>Approve</span>
              </button>
            </div>
          )}
        </div>

        <div
          className={`mt-3 inline-flex items-center rounded-full border px-4 py-1 text-base font-semibold ${statusDisplay.style}`}
        >
          {statusDisplay.icon} {statusDisplay.text}
        </div>

        {/* Thời gian & Bổ sung Location/Budget/Type - GIỮ CẤU TRÚC GRID */}
        <div className='mt-4 grid grid-cols-1 gap-4 text-sm md:grid-cols-2'>
          <div className='flex items-center space-x-2 text-gray-700'>
            <IoCalendarOutline className='h-5 w-5 text-gray-500' />
            <span className='font-medium'>Start:</span>
            <span>{formatDateTime(event.startDate, event.startTime)}</span>
          </div>
          <div className='flex items-center space-x-2 text-gray-700'>
            <IoTimeOutline className='h-5 w-5 text-gray-500' />
            <span className='font-medium'>End:</span>
            <span>{formatDateTime(event.endDate, event.endTime)}</span>
          </div>
          {/* TRƯỜNG MỚI */}
          <div className='flex items-center space-x-2 text-gray-700'>
            <IoLocationOutline className='h-5 w-5 text-gray-500' />
            <span className='font-medium'>Location:</span>
            <span>{event.location}</span>
          </div>
          <div className='flex items-center space-x-2 text-gray-700'>
            <IoWalletOutline className='h-5 w-5 text-gray-500' />
            <span className='font-medium'>Budget:</span>
            <span>{event.budget?.toLocaleString()} VND</span>
          </div>
        </div>
      </div>

      {/* Gallery - GIỮ NGUYÊN */}
      <div className='mb-8'>
        <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
          Event Gallery
        </h3>
        <div className='overflow-hidden rounded-xl shadow-lg'>
          <ImageCarousel images={event.images} />
        </div>
      </div>

      {/* Nội dung chi tiết xếp chồng - GIỮ NGUYÊN VÀ THÊM CÁC PHẦN MỚI */}
      <div className='space-y-10'>
        {/* Trường mới: Signature */}
        {event.signatureUrl && (
          <div>
            <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
              Signature Proof
            </h3>
            <div className='max-w-xs overflow-hidden rounded-lg border'>
              <img
                src={event.signatureUrl}
                alt='Signature'
                className='w-full'
              />
            </div>
          </div>
        )}

        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Introduction
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.introduction}
          </p>
        </div>

        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Detailed Content
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.content}
          </p>
        </div>

        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Goals & Reasons
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.reason}
          </p>
        </div>

        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Activity Plan
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.plan}
          </p>
        </div>

        {/* Trường mới: Note */}
        {event.note && (
          <div>
            <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>Note</h3>
            <div className='rounded-lg border border-orange-200 bg-orange-50 p-4 text-orange-800'>
              {event.note}
            </div>
          </div>
        )}
      </div>

      <ReasonPopup
        show={showRejectPopup}
        onClose={() => setShowRejectPopup(false)}
        onConfirm={handleRejectConfirm}
        isSubmitting={isActionLoading}
        title='Reject Event'
        description={`Provide reason for rejecting "${event.name}"`}
      />
    </div>
  );
}
