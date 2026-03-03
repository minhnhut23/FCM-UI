import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router'; // Thêm useNavigate để xóa state sau khi hiện swal
import Swal from 'sweetalert2'; // Import SweetAlert2
import ListLandingClub from '../../../components/management/Club/ListLandingClubs';
import StdClubPage from '../../../components/management/Member/ManageClubState';
import { clubService } from '../../../services/clubService';

export default function MemberClubsState() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Joined');
  const [clubData, setClubData] = useState({
    Joined: [],
    Followed: [],
    Administered: [],
    Pending: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 1. Fetch dữ liệu CLB
  useEffect(() => {
    const fetchClubs = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const results = await Promise.allSettled([
          clubService.joinedClub(),
          clubService.followedClub(),
          clubService.administeredClub(),
          clubService.fetchPendingClubs(),
        ]);

        const [joinedRes, followedRes, adminRes, pendingRes] = results.map(
          result => {
            return result.status === 'fulfilled' ? result.value : [];
          }
        );
        if (results.every(res => res.status === 'rejected')) {
          throw new Error('Tất cả các dịch vụ tải CLB đều không phản hồi.');
        }

        setClubData({
          Joined: joinedRes,
          Followed: followedRes,
          Administered: adminRes,
          Pending: pendingRes, // 3. Lưu dữ liệu pending vào state
        });
      } catch (err) {
        setError(err.message || 'Không thể tải dữ liệu CLB.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchClubs();
  }, []);

  // 2. Xử lý thông báo Swal và chuyển tab
  useEffect(() => {
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
    }

    if (location.state?.message) {
      // Hiển thị SweetAlert2
      Swal.fire({
        title: 'Success!',
        text: location.state.message,
        icon: 'success',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 4000,
        timerProgressBar: true,
        didOpen: toast => {
          toast.addEventListener('mouseenter', Swal.stopTimer);
          toast.addEventListener('mouseleave', Swal.resumeTimer);
        },
      });

      // Xóa state trong location để khi refresh trang không hiện lại Swal
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  const tabContent = useMemo(
    () => ({
      Joined: clubData.Joined,
      Followed: clubData.Followed,
      Administered: clubData.Administered,
      Pending: clubData.Pending,
    }),
    [clubData]
  );

  if (isLoading) {
    return (
      <div className='mx-auto max-w-6xl p-8 text-center text-gray-500'>
        <p className='text-xl'>Loading...</p>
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
