import { useCallback, useEffect, useState } from 'react';
import {
  IoAddCircleOutline,
  IoCalendarOutline,
  IoChatbubbles,
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoPeople,
  IoTimeOutline,
} from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';
import Swal from 'sweetalert2';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import ImageCarousel from '../../../components/gallery/ImageCarousel';
import { useAuth } from '../../../hooks/useAuth';
import { eventService } from '../../../services/eventService';

// Initial state
const initialEventState = {
  id: null,
  name: 'Loading...',
  status: 'PENDING',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  introduction: 'Loading...',
  content: '',
  reason: '',
  plan: '',
  images: [],
};

// Helper: Format DateTime
const formatDateTime = (date, time) => {
  if (!date || !time) return 'Not specified';
  const parts = date.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}, ${time}`;
  }
  return `${date}, ${time}`;
};

// Helper: Get status display properties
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

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(initialEventState);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAdmin, isStudent } = useAuth();
  // Participation State
  const [isJoined, setIsJoined] = useState(false);
  const [isParticipationLoading, setIsParticipationLoading] = useState(false);

  // --- FETCH PARTICIPATION STATUS ---
  const checkJoin = useCallback(async eventId => {
    if (!eventId) return;
    setIsParticipationLoading(true);
    try {
      const response = await eventService.checkJoin(eventId);
      setIsJoined(response.joined);
    } catch (err) {
      console.error('Error checking participation:', err);
      setIsJoined(false);
    } finally {
      setIsParticipationLoading(false);
    }
  }, []);

  // --- JOIN EVENT ---
  const handleJoinEvent = useCallback(async () => {
    if (!event.id || isParticipationLoading) return;

    setIsParticipationLoading(true);
    try {
      await eventService.joinEvent(event.id);
      setIsJoined(true);

      // Thông báo thành công đẹp hơn alert
      Swal.fire({
        title: 'Success!',
        text: 'Joined event successfully!',
        icon: 'success',
        confirmButtonColor: '#10b981', // green-500
      });
    } catch (e) {
      // Bắt lỗi từ backend tương tự như phần kick member
      const serverMessage =
        e.response?.data?.error ||
        e.response?.data?.message ||
        'Failed to join event';

      Swal.fire({
        title: 'Action Failed',
        text: serverMessage, // Sẽ hiển thị: "Event has already started"
        icon: 'error',
        confirmButtonColor: '#ef4444', // red-500
      });

      console.error('Join event error:', e);
    } finally {
      setIsParticipationLoading(false);
    }
  }, [event.id, isParticipationLoading]);
  // --- CANCEL JOIN ---
  const handleCancelJoin = useCallback(async () => {
    if (!event.id || isParticipationLoading) return;

    // Dùng Swal để hỏi xác nhận thay vì window.confirm
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to cancel your participation?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, cancel it!',
    });

    if (!result.isConfirmed) return;

    setIsParticipationLoading(true);
    try {
      await eventService.cancelJoinEvent(event.id);
      setIsJoined(false);
      Swal.fire(
        'Cancelled!',
        'Successfully cancelled participation.',
        'success'
      );
    } catch (e) {
      const serverMessage =
        e.response?.data?.error ||
        e.response?.data?.message ||
        'Error occurred';
      Swal.fire('Can not cancel participation', serverMessage, 'error');
    } finally {
      setIsParticipationLoading(false);
    }
  }, [event.id, isParticipationLoading]);

  // --- FETCH DATA ---
  const fetchEventDetail = useCallback(async eventId => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await eventService.getEventDetail(eventId);

      setEvent({
        ...initialEventState,
        ...response,
        images: response.images || [],
        introduction: response.introduction || 'No introduction provided.',
        content: response.content || 'No detailed content available.',
        reason: response.reason || 'No specific purpose or objectives stated.',
        plan: response.plan || 'No action plan provided.',
      });
    } catch (err) {
      console.error('Error fetching event detail:', err);
      setError(
        'Could not load event details. The ID may not exist or there was a server error.'
      );
      setEvent(initialEventState);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (id) {
      fetchEventDetail(id);
      checkJoin(id);
    } else {
      setError('Event ID not found.');
      setIsLoading(false);
    }
  }, [id, fetchEventDetail, checkJoin]);

  const handleFeedbackClick = useCallback(() => {
    if (event.id) {
      navigate(`/event/feedback-list/${event.id}`);
    }
  }, [event.id, navigate]);

  const handleParticipantClick = useCallback(() => {
    if (event.id) {
      navigate(`/event/participants/${event.id}`);
    }
  }, [event.id, navigate]);

  const statusDisplay = getStatusDisplay(event.status);

  if (isLoading && event.id === null) {
    return (
      <div className='mx-auto max-w-4xl p-12 text-center text-xl text-gray-500'>
        Loading...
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
    <div className='bg-white px-6'>
      {/* Header and Actions */}
      <div className='mb-8 flex items-center justify-between pb-4'>
        <BackButton />

        <div className='flex space-x-3 text-sm'>
          <button
            onClick={handleParticipantClick}
            disabled={!event.id}
            className='flex items-center space-x-1 rounded-full bg-blue-100 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-200 disabled:opacity-50'
          >
            <IoPeople className='h-5 w-5' />
            <span>Participants List</span>
          </button>
          <button
            onClick={() =>
              navigate(`/management/event/${event.id}/checkattend`)
            }
            className='flex items-center space-x-1 rounded-full bg-purple-100 px-4 py-2 font-medium text-purple-700 transition hover:bg-purple-200'
          >
            <IoChatbubbles className='h-5 w-5' />
            <span>Attendance</span>
          </button>
          <button
            onClick={handleFeedbackClick}
            disabled={!event.id}
            className='flex items-center space-x-1 rounded-full bg-orange-100 px-4 py-2 font-medium text-orange-700 transition hover:bg-orange-200 disabled:opacity-50'
          >
            <IoChatbubbles className='h-5 w-5' />
            <span>Feedback List</span>
          </button>
        </div>
      </div>

      {/* Title & Actions & Times */}
      <div className='mb-8'>
        <div className='flex items-center justify-between'>
          <h1 className='text-2xl leading-tight font-extrabold text-gray-900'>
            {event.name}
          </h1>
          {isAdmin ||
            (isStudent && event.status === 'ACTIVE' && (
              <button
                onClick={isJoined ? handleCancelJoin : handleJoinEvent}
                disabled={isParticipationLoading}
                className={`flex min-w-[150px] items-center justify-center space-x-1 rounded-full px-4 py-2 font-semibold transition ${
                  isJoined
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-green-500 text-white hover:bg-green-600'
                } disabled:opacity-50`}
              >
                {isParticipationLoading ? (
                  <span>Processing...</span>
                ) : isJoined ? (
                  <>
                    <IoCloseCircleOutline className='h-5 w-5' />
                    <span>Cancel Join</span>
                  </>
                ) : (
                  <>
                    <IoAddCircleOutline className='h-5 w-5' />
                    <span>Join Event</span>
                  </>
                )}
              </button>
            ))}
        </div>

        {/* Status Chip */}
        <div
          className={`mt-3 inline-flex items-center rounded-full px-4 py-1 text-base font-semibold ${statusDisplay.style}`}
        >
          {statusDisplay.icon}
          {statusDisplay.text}
        </div>

        {/* DateTime Info */}
        <div className='mt-4 grid grid-cols-1 gap-4 text-sm md:grid-cols-2'>
          <div className='flex items-center space-x-2 text-gray-700'>
            <IoCalendarOutline className='h-5 w-5 text-gray-500' />
            <span className='font-medium'>Start time:</span>
            <span>{formatDateTime(event.startDate, event.startTime)}</span>
          </div>
          <div className='flex items-center space-x-2 text-gray-700'>
            <IoTimeOutline className='h-5 w-5 text-gray-500' />
            <span className='font-medium'>End time:</span>
            <span>{formatDateTime(event.endDate, event.endTime)}</span>
          </div>
        </div>
      </div>

      {/* Images Section */}
      <div className='mb-8'>
        <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
          Event Gallery
        </h3>
        <div className='overflow-hidden rounded-xl shadow-lg'>
          <ImageCarousel images={event.images} />
        </div>
      </div>

      {/* Detailed Content */}
      <div className='space-y-10'>
        {/* Introduction */}
        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Introduction
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.introduction}
          </p>
        </div>

        {/* Content */}
        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Detailed Description
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.content}
          </p>
        </div>

        {/* Reason/Objectives */}
        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Purpose & Objectives
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.reason}
          </p>
        </div>

        {/* Action Plan */}
        <div>
          <h3 className='mb-3 pb-1 text-xl font-bold text-gray-800'>
            Action Plan
          </h3>
          <p className='leading-relaxed whitespace-pre-line text-gray-700'>
            {event.plan}
          </p>
        </div>
      </div>
    </div>
  );
}
