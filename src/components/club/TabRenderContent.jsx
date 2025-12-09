import VotePost from '../../pages/Student/Vote/VotePost';
import LandingPosts from '../common/Frame/LandingPosts';
import FundDashboard from '../fund/FundDashboard';

// Component này nhận activeTab và TẤT CẢ dữ liệu cần thiết (posts, members, events, fund)
export default function TabRenderContent({ activeTab, data }) {
  // Hàm render nội dung tab
  switch (activeTab) {
    case 'Post':
      return (
        <div className='space-y-4'>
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
        <div className='mx-auto w-full max-w-sm'>
          <VotePost></VotePost>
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
