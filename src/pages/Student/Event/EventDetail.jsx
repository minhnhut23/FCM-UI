import { useCallback, useEffect, useState } from 'react';
import {
  IoAddCircleOutline,
  IoCalendarOutline,
  IoChatbubbles,
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoCreateOutline,
  IoPeople,
  IoTimeOutline,
} from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';
import Swal from 'sweetalert2';
import BackButton from '../../../components/common/Frame/AttachedItem/BackButton';
import ImageCarousel from '../../../components/gallery/ImageCarousel';
import { useAuth } from '../../../hooks/useAuth';
import { eventService } from '../../../services/eventService';
import { feedbackService } from '../../../services/feedbackService';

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

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin, isStudent } = useAuth();

  const [event, setEvent] = useState(initialEventState);
  const [hasFeedback, setHasFeedback] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isJoined, setIsJoined] = useState(false);
  const [isParticipationLoading, setIsParticipationLoading] = useState(false);
  const [canManage, setCanManage] = useState(false);
  const [isPermLoading, setIsPermLoading] = useState(true);

  const checkFeedbackExists = useCallback(async eventId => {
    try {
      const response = await feedbackService.getEventFeedbackForm(eventId);
      if (response) setHasFeedback(true);
    } catch (err) {
      setHasFeedback(false);
    }
  }, []);

  const fetchEventDetail = useCallback(async eventId => {
    setIsLoading(true);
    try {
      const response = await eventService.getEventDetail(eventId);
      setEvent({ ...initialEventState, ...response });
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const checkStatus = useCallback(async eventId => {
    try {
      const [permRes, joinRes] = await Promise.all([
        eventService.isManagerEvent(eventId),
        eventService.checkJoin(eventId),
      ]);
      setCanManage(permRes.isManager);
      setIsJoined(joinRes.joined);
    } catch (err) {
      console.error(err);
    } finally {
      setIsPermLoading(false);
    }
  }, []);

  useEffect(() => {
    if (id) {
      fetchEventDetail(id);
      checkStatus(id);
      checkFeedbackExists(id);
    }
  }, [id, fetchEventDetail, checkStatus, checkFeedbackExists]);

  const isEventEnded = useCallback(() => {
    if (!event.endDate || !event.endTime) return false;
    const endDateTime = new Date(`${event.endDate}T${event.endTime}`);
    return new Date() > endDateTime;
  }, [event.endDate, event.endTime]);

  const handleJoinEvent = async () => {
    setIsParticipationLoading(true);
    try {
      await eventService.joinEvent(event.id);
      setIsJoined(true);
      Swal.fire('Success', 'Joined successfully!', 'success');
    } catch (e) {
      Swal.fire(
        'Error',
        e.response?.data?.message || 'Failed to join',
        'error'
      );
    } finally {
      setIsParticipationLoading(false);
    }
  };

  const handleCancelJoin = async () => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'You will not be able to join this event unless you register again!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, cancel it!',
    });

    if (result.isConfirmed) {
      setIsParticipationLoading(true);
      try {
        await eventService.cancelJoinEvent(event.id);
        setIsJoined(false);
        Swal.fire(
          'Cancelled!',
          'Your registration has been cancelled.',
          'success'
        );
      } catch (e) {
        Swal.fire('Error', 'Failed to cancel registration', 'error');
      } finally {
        setIsParticipationLoading(false);
      }
    }
  };

  const handleCreateFeedback = async () => {
    try {
      await feedbackService.createFeedbackForm(event.id);
      await Swal.fire('Success', 'Feedback form created!', 'success');
      setHasFeedback(true);
    } catch (e) {
      Swal.fire('Error', 'Failed to create feedback form', 'error');
    }
  };

  const formatDateTime = (date, time) => {
    if (!date || !time) return 'Not specified';
    const parts = date.split('-');
    return parts.length === 3
      ? `${parts[2]}/${parts[1]}/${parts[0]}, ${time}`
      : `${date}, ${time}`;
  };

  const statusDisplay = (status => {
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
      default:
        return {
          text: status || 'UNKNOWN',
          style: 'bg-gray-100 text-gray-700 border-gray-300',
          icon: null,
        };
    }
  })(event.status);

  if (isLoading && event.id === null)
    return <div className='p-12 text-center text-gray-500'>Loading...</div>;

  return (
    <div className='bg-white px-6'>
      <div className='mb-8 flex items-center justify-between pb-4'>
        <BackButton />
        <div className='flex space-x-3 text-sm'>
          <button
            onClick={() => navigate(`/event/participants/${event.id}`)}
            className='flex items-center space-x-1 rounded-full bg-blue-100 px-4 py-2 font-medium text-blue-700 transition hover:bg-blue-200'
          >
            <IoPeople className='h-5 w-5' /> <span>Participants List</span>
          </button>
          <button
            onClick={() =>
              navigate(`/management/event/${event.id}/checkattend`)
            }
            className='flex items-center space-x-1 rounded-full bg-purple-100 px-4 py-2 font-medium text-purple-700 transition hover:bg-purple-200'
          >
            <IoCheckmarkCircleOutline className='h-5 w-5' />{' '}
            <span>Attendance</span>
          </button>
          {hasFeedback && canManage && (
            <button
              onClick={() => navigate(`/event/feedback-list/${event.id}`)}
              className='flex items-center space-x-1 rounded-full bg-orange-100 px-4 py-2 font-medium text-orange-700 transition hover:bg-orange-200'
            >
              <IoChatbubbles className='h-5 w-5' /> <span>Feedback List</span>
            </button>
          )}
        </div>
      </div>

      <div className='mb-8'>
        <div className='flex items-center justify-between'>
          <h1 className='text-2xl font-extrabold text-gray-900'>
            {event.name}
          </h1>
          <div className='flex items-center'>
            {!isPermLoading &&
              (isEventEnded() ? (
                <>
                  {canManage && !hasFeedback && (
                    <button
                      onClick={handleCreateFeedback}
                      className='flex items-center space-x-1 rounded-full bg-indigo-600 px-5 py-2.5 font-bold text-white shadow-lg transition hover:bg-indigo-700'
                    >
                      <IoCreateOutline className='h-5 w-5' />{' '}
                      <span>Create Feedback Form</span>
                    </button>
                  )}
                  {!canManage && isJoined && hasFeedback && (
                    <button
                      onClick={() => navigate(`/event/feedback/create`)}
                      className='flex items-center space-x-1 rounded-full bg-orange-500 px-6 py-2.5 font-bold text-white shadow-lg transition hover:bg-orange-600'
                    >
                      <IoChatbubbles className='h-5 w-5' />{' '}
                      <span>Give Feedback</span>
                    </button>
                  )}
                </>
              ) : (
                (isAdmin || (isStudent && event.status === 'UPCOMING')) &&
                (isJoined ? (
                  <button
                    onClick={handleCancelJoin}
                    disabled={isParticipationLoading}
                    className='flex min-w-[150px] items-center justify-center space-x-1 rounded-full bg-red-500 px-4 py-2 font-semibold text-white transition hover:bg-red-600 disabled:opacity-50'
                  >
                    <IoCloseCircleOutline className='h-5 w-5' />
                    <span>
                      {isParticipationLoading ? 'Processing...' : 'Cancel Join'}
                    </span>
                  </button>
                ) : (
                  <button
                    onClick={handleJoinEvent}
                    disabled={isParticipationLoading}
                    className='flex min-w-[150px] items-center justify-center space-x-1 rounded-full bg-green-500 px-4 py-2 font-semibold text-white transition hover:bg-green-600 disabled:opacity-50'
                  >
                    <IoAddCircleOutline className='h-5 w-5' />
                    <span>
                      {isParticipationLoading ? 'Processing...' : 'Join Event'}
                    </span>
                  </button>
                ))
              ))}
          </div>
        </div>

        <div
          className={`mt-3 inline-flex items-center rounded-full px-4 py-1 text-base font-semibold ${statusDisplay.style}`}
        >
          {statusDisplay.icon} {statusDisplay.text}
        </div>

        <div className='mt-4 grid grid-cols-1 gap-4 text-sm text-gray-700 md:grid-cols-2'>
          <div className='flex items-center space-x-2'>
            <IoCalendarOutline className='h-5 w-5 text-gray-500' />
            <span>
              Start time: {formatDateTime(event.startDate, event.startTime)}
            </span>
          </div>
          <div className='flex items-center space-x-2'>
            <IoTimeOutline className='h-5 w-5 text-gray-500' />
            <span>
              End time: {formatDateTime(event.endDate, event.endTime)}
            </span>
          </div>
        </div>
      </div>

      <div className='mb-8'>
        <h3 className='mb-3 text-xl font-bold text-gray-800'>Event Gallery</h3>
        <div className='overflow-hidden rounded-xl shadow-lg'>
          <ImageCarousel images={event.images} />
        </div>
      </div>

      <div className='space-y-10 pb-20'>
        {[
          { title: 'Introduction', content: event.introduction },
          { title: 'Detailed Description', content: event.content },
          { title: 'Purpose & Objectives', content: event.reason },
          { title: 'Action Plan', content: event.plan },
        ].map((section, idx) => (
          <div key={idx}>
            <h3 className='mb-3 text-xl font-bold text-gray-800'>
              {section.title}
            </h3>
            <p className='leading-relaxed whitespace-pre-line text-gray-700'>
              {section.content || 'N/A'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
