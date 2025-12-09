import { useEffect, useMemo, useState } from 'react';
import ListLandingClub from '../../../components/management/Club/ListLandingClubs';
import StdClubPage from '../../../components/management/Member/ManageClubState';
import { clubService } from '../../../services/clubService';

// Hàm chung để xử lý việc lấy ID và fetch chi tiết CLB
const fetchDetailsForClubs = async (apiResponseData, fetchDetailApi) => {
  // 1. Lọc Club IDs (Giả định clubId nằm trong thuộc tính clubId của đối tượng)
  const clubIds = apiResponseData
    .filter(item => item && item.clubId)
    .map(item => item.clubId);

  let detailedClubs = [];

  if (clubIds.length > 0) {
    // 2. Tạo Promises để Fetch chi tiết đồng thời
    const clubDetailsPromises = clubIds.map(clubId => fetchDetailApi(clubId));

    // 3. Chờ tất cả Promises hoàn thành an toàn
    const clubDetailsResponses = await Promise.allSettled(clubDetailsPromises);

    // 4. Lọc kết quả thành công và lấy dữ liệu chi tiết
    detailedClubs = clubDetailsResponses
      .filter(result => result.status === 'fulfilled')
      .map(result => result.value);
  }
  return detailedClubs;
};

export default function MemberClubsState() {
  // ... (Các State và Hooks)
  const [activeTab, setActiveTab] = useState('Joined');
  const [clubData, setClubData] = useState({
    Joined: [],
    Followed: [],
    Administered: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClubs = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // 1. Sử dụng Promise.allSettled để KHÔNG thất bại khi một request lỗi
        const results = await Promise.allSettled([
          clubService.joinedClub(),
          clubService.followedClub(),
          clubService.administeredClub(),
        ]); // Trích xuất kết quả và kiểm tra trạng thái
        console.log(results[0], results[1], results[2]);
        const [joinedRes, followedRes, adminRes] = results.map(result => {
          if (result.status === 'rejected') {
            // Xử lý lỗi riêng cho từng request bị từ chối
            console.error('Error fetching list:', result.reason);
            return { data: [] }; // Trả về data rỗng để không crash
          }
          return result.value;
        });

        // Kiểm tra nếu tất cả đều lỗi, thì throw lỗi chung
        if (results.every(res => res.status === 'rejected')) {
          throw new Error('Tất cả các dịch vụ tải CLB đều không phản hồi.');
        } // Tiếp tục với logic fetch chi tiết...

        const detailPromises = [
          fetchDetailsForClubs(joinedRes.data, clubService.fetchClubDetails),
          fetchDetailsForClubs(followedRes.data, clubService.fetchClubDetails),
          fetchDetailsForClubs(adminRes.data, clubService.fetchClubDetails),
        ];

        const [detailedJoinedClubs, detailedFollowedClubs, detailedAdminClubs] =
          await Promise.all(detailPromises);

        setClubData({
          Joined: detailedJoinedClubs,
          Followed: detailedFollowedClubs,
          Administered: detailedAdminClubs,
        });
      } catch (err) {
        // Lỗi ở đây chỉ xảy ra nếu bạn tự throw (ví dụ: tất cả đều rejected)
        setError(err.message || 'Không thể tải dữ liệu CLB. Vui lòng thử lại.');
        console.error('Fetch Clubs Error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClubs();
  }, []);
  const tabContent = useMemo(
    () => ({
      Joined: clubData.Joined,

      Followed: clubData.Followed,

      Administered: clubData.Administered,
    }),

    [clubData]
  );

  if (isLoading) {
    return (
      <div className='mx-auto max-w-6xl p-8 text-center text-gray-500'>
        <p className='text-xl'>Đang tải dữ liệu...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className='mx-auto max-w-6xl rounded-lg bg-red-100 p-8 text-center text-red-700 shadow-md'>
        <p className='text-xl font-bold'>Lỗi tải dữ liệu!</p>

        <p className='mt-2'>{error}</p>
      </div>
    );
  }

  return (
    <StdClubPage
      tabs={Object.keys(tabContent)}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      <ListLandingClub clubs={tabContent[activeTab]} />
    </StdClubPage>
  );
}
