import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { clubService } from '../../services/clubService';
import { eventService } from '../../services/eventService';
import { userService } from '../../services/userService';
import ListFrame from './ListFrame';

export default function LandingList() {
  const { id } = useParams(); // Lấy id từ URL nếu có (ví dụ: /profile/:id)
  const [joinedClubs, setJoinedClubs] = useState([]);
  const [joinedEvents, setJoinedEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setIsLoading(true);

        // Xác định hàm gọi API dựa trên việc có 'id' hay không
        const clubPromise = id
          ? userService.getClubsByUserId(id) // Fetch theo ID người khác
          : clubService.joinedClub(); // Fetch của chính mình

        const eventPromise = id
          ? userService.getEventsByUserId(id) // Fetch theo ID người khác
          : eventService.joinedEvents(); // Fetch của chính mình

        // Gọi song song để tối ưu tốc độ
        const [clubRes, eventRes] = await Promise.all([
          clubPromise,
          eventPromise,
        ]);

        setJoinedClubs(clubRes || []);

        // Xử lý dữ liệu event (trường hợp API trả về object content hoặc mảng)
        const eventData = Array.isArray(eventRes)
          ? eventRes
          : eventRes?.content || [];
        setJoinedEvents(eventData);
      } catch (error) {
        console.error('Error fetching landing data:', error);
        // Reset data khi lỗi
        setJoinedClubs([]);
        setJoinedEvents([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllData();
  }, [id]); // Trigger lại effect mỗi khi id trên URL thay đổi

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
