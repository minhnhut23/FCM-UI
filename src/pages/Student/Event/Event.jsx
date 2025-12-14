import EventListContainer from '../../../components/common/Frame/EventsData';
import ListEvent from '../../../components/management/Event/ListEvent';
import { eventService } from '../../../services/eventService';

export default function Event() {
  return (
    <EventListContainer
      fetchApiFunction={eventService.getEvents} // Truyền hàm fetch sự kiện
      ItemComponent={ListEvent} // Truyền component để render từng sự kiện
    />
  );
}
