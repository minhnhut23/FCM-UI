import { useEffect, useMemo, useState } from 'react';
import ListLandingClub from '../../../components/management/Club/ListLandingClubs';
import StdClubPage from '../../../components/management/Member/ManageClubState';
import { clubService } from '../../../services/clubService';

export default function MemberClubsState() {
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
        // Fetch đồng thời tất cả các danh sách
        const [joinedRes, followedRes, adminRes] = await Promise.all([
          clubService.joinedClub(),
          clubService.followedClub(),
          clubService.administeredClub(),
        ]);

        setClubData({
          Joined: joinedRes.data,
          Followed: followedRes.data,
          Administered: adminRes.data,
        });
      } catch (err) {
        setError('Không thể tải dữ liệu CLB. Vui lòng thử lại.');
        console.error('Fetch Clubs Error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClubs();
  }, []);

  // Định nghĩa nội dung cho mỗi Tab (Sử dụng dữ liệu từ state)
  const tabContent = useMemo(
    () => ({
      Joined: clubData.Joined,
      Followed: clubData.Followed,
      Administered: clubData.Administered,
    }),
    [clubData]
  );

  // Kiểm tra trạng thái Loading và Error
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
