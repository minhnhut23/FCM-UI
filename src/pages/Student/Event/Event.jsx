import EventsData from '../../../components/common/Frame/EventsData';
import ListEvent from '../../../components/management/Event/ListEvent';
import { eventService } from '../../../services/eventService';

export default function Event() {
  return (
    <EventsData
      fetchApiFunction={eventService.getEvents} // Truyền hàm fetch sự kiện
      ItemComponent={ListEvent} // Truyền component để render từng sự kiện
    />
  );
}
