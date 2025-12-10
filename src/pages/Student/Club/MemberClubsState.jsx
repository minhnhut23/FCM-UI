import { useEffect, useMemo, useState } from 'react';
import ListLandingClub from '../../../components/management/Club/ListLandingClubs';
import StdClubPage from '../../../components/management/Member/ManageClubState';
import { clubService } from '../../../services/clubService';

export default function MemberClubsState() {
  // ... (Các State và Hooks giữ nguyên)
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
        // 1. Sử dụng Promise.allSettled để fetch 3 danh sách đồng thời
        const results = await Promise.allSettled([
          clubService.joinedClub(),
          clubService.followedClub(),
          clubService.administeredClub(),
        ]);
        console.log(results[0], results[1], results[2]); // 2. Lấy dữ liệu chi tiết trực tiếp từ kết quả Promise
        const [joinedRes, followedRes, adminRes] = results.map(result => {
          if (result.status === 'rejected') {
            console.error('Error fetching list:', result.reason); // Trả về mảng rỗng nếu request lỗi
            return [];
          } // 💡 result.value chính là MẢNG DỮ LIỆU CHI TIẾT (ví dụ: [{ id:..., name:..., joinedStatus:... }])
          return result.value;
        }); // Kiểm tra lỗi chung

        if (results.every(res => res.status === 'rejected')) {
          throw new Error('Tất cả các dịch vụ tải CLB đều không phản hồi.');
        }
        // 3. Cập nhật state với dữ liệu chi tiết
        setClubData({
          Joined: joinedRes, // Dùng joinedRes (là mảng chi tiết) thay vì detailedJoinedClubs
          Followed: followedRes,
          Administered: adminRes,
        });
      } catch (err) {
        setError(err.message || 'Không thể tải dữ liệu CLB. Vui lòng thử lại.');
        console.error('Fetch Clubs Error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClubs();
  }, []);

  // ... (Phần useMemo và render JSX giữ nguyên) ...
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
