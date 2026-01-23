import { useCallback, useEffect, useState } from 'react';
import {
  IoAddCircleOutline,
  IoBuildOutline,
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
  const [hasFeedbackForm, setHasFeedbackForm] = useState(false);
  const [hasSubmittedFeedback, setHasSubmittedFeedback] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isJoined, setIsJoined] = useState(false);
  const [isParticipationLoading, setIsParticipationLoading] = useState(false);
  const [canManage, setCanManage] = useState(false);
  const [isPermLoading, setIsPermLoading] = useState(true);

  const checkFeedbackFormExists = useCallback(async eventId => {
    try {
      const response = await feedbackService.getEventFeedbackForm(eventId);
      setHasFeedbackForm(!!response);
    } catch (err) {
      setHasFeedbackForm(false);
    }
  }, []);

  const checkUserSubmittedFeedback = useCallback(async eventId => {
    try {
      const submitted =
        await feedbackService.hasSubmittedEventFeedback(eventId);
      setHasSubmittedFeedback(submitted);
    } catch (err) {
      setHasSubmittedFeedback(false);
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
      checkFeedbackFormExists(id);
      checkUserSubmittedFeedback(id);
    }
  }, [
    id,
    fetchEventDetail,
    checkStatus,
    checkFeedbackFormExists,
    checkUserSubmittedFeedback,
  ]);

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
      Swal.fire(
        'Success',
        'You have successfully joined the event!',
        'success'
      );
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
      text: 'Do you want to cancel your registration for this event?',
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

  const formatDateTime = (date, time) => {
    if (!date || !time) return 'Not specified';
    const parts = date.split('-');
    return parts.length === 3
      ? `${parts[2]}/${parts[1]}/${parts[0]}, ${time}`
      : `${date}, ${time}`;
  };

  const statusDisplay = (status => {
    switch (status) {
      case 'ONGOING':
        return {
          text: 'ONGOING',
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
          text: status || 'UPCOMING',
          style: 'bg-blue-100 text-blue-700 border-blue-300',
          icon: null,
        };
    }
  })(event.status);

  if (isLoading && event.id === null)
    return (
      <div className='p-12 text-center font-medium text-gray-500 italic'>
        Loading event details...
      </div>
    );

  return (
    <div className='bg-white px-6'>
      <div className='mb-8 flex items-center justify-between border-b border-gray-100 pb-4'>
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

          {hasFeedbackForm && (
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
          <h1 className='text-3xl leading-tight font-extrabold tracking-tight text-gray-900'>
            {event.name}
          </h1>
          <div className='flex items-center'>
            {!isPermLoading &&
              (isEventEnded() ? (
                <div className='flex items-center space-x-2'>
                  {!canManage &&
                    isJoined &&
                    hasFeedbackForm &&
                    (!hasSubmittedFeedback ? (
                      <button
                        onClick={() =>
                          navigate(`/event/feedback/create/${event.id}`)
                        }
                        className='flex items-center space-x-2 rounded-full bg-orange-500 px-6 py-2.5 font-bold text-white shadow-lg transition hover:bg-orange-600 active:scale-95'
                      >
                        <IoChatbubbles className='h-5 w-5' />{' '}
                        <span>Give Feedback</span>
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          navigate(`/event/feedback/edit/${event.id}`)
                        }
                        className='flex items-center space-x-2 rounded-full bg-blue-600 px-6 py-2.5 font-bold text-white shadow-md transition hover:bg-blue-700 active:scale-95'
                      >
                        <IoBuildOutline className='h-5 w-5' />{' '}
                        <span>Edit Feedback</span>
                      </button>
                    ))}
                </div>
              ) : (
                (isAdmin || (isStudent && event.status === 'UPCOMING')) &&
                (isJoined ? (
                  <button
                    onClick={handleCancelJoin}
                    disabled={isParticipationLoading}
                    className='flex min-w-[160px] items-center justify-center space-x-2 rounded-full bg-red-500 px-5 py-2.5 font-bold text-white transition hover:bg-red-600 disabled:opacity-50'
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
                    className='flex min-w-[160px] items-center justify-center space-x-2 rounded-full bg-green-500 px-5 py-2.5 font-bold text-white shadow-lg transition hover:bg-green-600 active:scale-95 disabled:opacity-50'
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
          className={`mt-4 inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-bold ${statusDisplay.style}`}
        >
          {statusDisplay.icon} {statusDisplay.text}
        </div>

        <div className='mt-6 grid grid-cols-1 gap-6 border-t border-gray-50 pt-6 text-sm text-gray-700 md:grid-cols-2'>
          <div className='flex items-center space-x-3'>
            <div className='rounded-lg bg-gray-100 p-2 text-gray-600'>
              <IoCalendarOutline className='h-6 w-6' />
            </div>
            <div className='flex flex-col text-left'>
              <span className='text-xs font-bold text-gray-400 uppercase'>
                Start Date & Time
              </span>
              <span className='font-semibold'>
                {formatDateTime(event.startDate, event.startTime)}
              </span>
            </div>
          </div>
          <div className='flex items-center space-x-3'>
            <div className='rounded-lg bg-gray-100 p-2 text-gray-600'>
              <IoTimeOutline className='h-6 w-6' />
            </div>
            <div className='flex flex-col text-left'>
              <span className='text-xs font-bold text-gray-400 uppercase'>
                End Date & Time
              </span>
              <span className='font-semibold'>
                {formatDateTime(event.endDate, event.endTime)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className='mb-12'>
        <h3 className='mb-4 text-xl font-bold text-gray-900'>Event Gallery</h3>
        <div className='overflow-hidden rounded-2xl shadow-xl ring-1 ring-gray-200'>
          <ImageCarousel images={event.images} />
        </div>
      </div>

      <div className='space-y-12 pb-24'>
        {[
          { title: 'Introduction', content: event.introduction },
          { title: 'Detailed Description', content: event.content },
          { title: 'Purpose & Objectives', content: event.reason },
          { title: 'Action Plan', content: event.plan },
        ].map((section, idx) => (
          <div
            key={idx}
            className='border-l-4 border-blue-500 pl-6 transition-all hover:border-blue-700'
          >
            <h3 className='mb-4 text-xl font-bold tracking-tight text-gray-900'>
              {section.title}
            </h3>
            <p className='text-base leading-relaxed whitespace-pre-line text-gray-700'>
              {section.content || 'No details provided for this section.'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
