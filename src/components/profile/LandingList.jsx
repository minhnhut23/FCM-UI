import { useEffect, useState } from 'react';
import { clubService } from '../../services/clubService';
import { eventService } from '../../services/eventService'; // Giả sử bạn có service này
import ListFrame from './ListFrame';

export default function LandingList() {
  const [joinedClubs, setJoinedClubs] = useState([]);
  const [joinedEvents, setJoinedEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setIsLoading(true);
        // Gọi song song cả 2 API để tối ưu tốc độ load
        const [clubRes, eventRes] = await Promise.all([
          clubService.joinedClub(),
          eventService.getEvents({ size: 20 }), // Hoặc API lấy sự kiện đã tham gia
        ]);

        setJoinedClubs(clubRes || []);
        // Nếu API event trả về object có content thì lấy .content, nếu trả về mảng thì lấy trực tiếp
        setJoinedEvents(
          Array.isArray(eventRes) ? eventRes : eventRes?.content || []
        );
      } catch (error) {
        console.error('Error fetching landing data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllData();
  }, []);

  return (
    <div className='space-y-8 rounded-lg bg-white shadow-sm'>
      <ListFrame
        list='Attended Clubs'
        data={joinedClubs}
        isLoading={isLoading}
      />

      <ListFrame
        list='Joined Events'
        data={joinedEvents}
        isLoading={isLoading}
      />
    </div>
  );
}
