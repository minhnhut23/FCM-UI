import { useParams } from 'react-router';
import ClubMember from '../../pages/Student/Manager/ClubMember';
import VoteList from '../../pages/Student/Vote/VoteList';
import { eventService } from '../../services/eventService';
import EventListContainer from '../common/Frame/EventsData';
import PostListRenderer from '../common/Frame/PostListRenderer';
import FundDashboard from '../fund/FundDashboard';
import ListEvent from '../management/Event/ListEvent';

// Component này nhận activeTab và TẤT CẢ dữ liệu cần thiết (posts, members, events, fund)
export default function TabRenderContent({ activeTab, data }) {
  const { id } = useParams();
  // Hàm render nội dung tab
  switch (activeTab) {
    case 'Post':
      return (
        <div className='space-y-4'>
          <PostListRenderer clubId={id} />
        </div>
      );
    case 'Fund':
      return (
        <div className='space-y-4'>
          <FundDashboard></FundDashboard>
        </div>
      );
    case 'Vote':
      return (
        <div className='space-y-4'>
          <VoteList></VoteList>
        </div>
      );
    case 'Members':
      return (
        <div className='space-y-4'>
          <ClubMember></ClubMember>
        </div>
      );
    case 'Events':
      return (
        <div className='space-y-4'>
          <EventListContainer
            fetchApiFunction={eventService.getEventsByClubId} // Truyền hàm fetch sự kiện
            ItemComponent={ListEvent} // Truyền component để render từng sự kiện
          />
        </div>
      );

    default:
      return (
        <div className='p-4 text-center text-gray-500'>
          Nội dung không tồn tại.
        </div>
      );
  }
}
