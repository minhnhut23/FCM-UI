import EventsData from '../../../components/common/Frame/EventsData';
import ListEvent from '../../../components/management/Event/ListEvent';
import { useAuth } from '../../../hooks/useAuth';
import { eventService } from '../../../services/eventService';

export default function Event() {
  const { isAdmin } = useAuth();
  const fetchFilteredEvents = async params => {
    const response = await eventService.getEvents(params);

    // If not Admin, only return events with ACTIVE status
    if (!isAdmin && response?.content) {
      return {
        ...response,
        content: response.content.filter(
          event => event.status === 'UPCOMING' || event.status === 'ONGOING'
        ),
      };
    }

    return response;
  };

  return (
    <div className=''>
      <EventsData
        fetchApiFunction={fetchFilteredEvents} // Pass the filtered wrapper
        ItemComponent={ListEvent} // Component to render each item
      />
    </div>
  );
}
