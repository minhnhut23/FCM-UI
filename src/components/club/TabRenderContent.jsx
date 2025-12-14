import ClubMember from '../../pages/Student/Manager/ClubMember';
import VoteList from '../../pages/Student/Vote/VoteList';
import LandingPosts from '../common/Frame/LandingPosts';
import QuickPostCreator from '../common/Frame/QuickPostCreator';
import FundDashboard from '../fund/FundDashboard';

// Component này nhận activeTab và TẤT CẢ dữ liệu cần thiết (posts, members, events, fund)
export default function TabRenderContent({ activeTab, data }) {
  // Hàm render nội dung tab
  switch (activeTab) {
    case 'Post':
      return (
        <div className='space-y-4'>
          <QuickPostCreator />
          {data.posts.map(singlePost => (
            // Gọi LandingPost cho TỪNG bài đăng
            <LandingPosts key={singlePost.id} post={singlePost} />
          ))}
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
    default:
      return (
        <div className='p-4 text-center text-gray-500'>
          Nội dung không tồn tại.
        </div>
      );
  }
}
