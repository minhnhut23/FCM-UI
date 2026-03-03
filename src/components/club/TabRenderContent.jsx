import { Plus } from 'lucide-react';
import { Link } from 'react-router';
import ClubMember from '../../pages/Student/Manager/ClubMember';
import VoteList from '../../pages/Student/Vote/VoteList';
import { eventService } from '../../services/eventService';
import EventsData from '../common/Frame/EventsData';
import PostListRenderer from '../common/Frame/PostListRenderer';
import FundDashboard from '../fund/FundDashboard';
import ListEvent from '../management/Event/ListEvent';

export default function TabRenderContent({ activeTab, data }) {
  // Hàm render nội dung tab
  switch (activeTab) {
    case 'Post':
      return (
        <div className='space-y-4'>
          <PostListRenderer />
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
          <Link
            to={`/form/createevt/${data?.id}`}
            className='ml-2 inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-blue-700 hover:shadow-lg sm:mb-0'
          >
            <Plus className='mr-1 h-4 w-4' />
            New Event
          </Link>
          <EventsData
            fetchApiFunction={eventService.getEventsByClubId} // Truyền hàm fetch sự kiện
            ItemComponent={ListEvent} // Truyền component để render từng sự kiện
          />
        </div>
      );

    default:
      return (
        <div className='p-4 text-center text-gray-500'>Content not found.</div>
      );
  }
}
