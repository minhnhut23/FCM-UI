import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import Swal from 'sweetalert2';
import TabNavbar from '../../../components/club/TabNavbar';
import TabRenderContent from '../../../components/club/TabRenderContent';
import ClubIntro from '../../../components/common/Club/ClubDetail.jsx';
import { clubService } from '../../../services/clubService';

export default function ClubPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Initialize active tab from navigation state or default to 'Post'
  const [activeTab, setActiveTab] = useState(
    location.state?.activeTab || 'Post'
  );
  const [clubData, setClubData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Handle SweetAlert2 Notification from State
    if (location.state?.swal) {
      const { title, text, icon } = location.state.swal;

      Swal.fire({
        title,
        text,
        icon,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 4000,
        timerProgressBar: true,
        didOpen: toast => {
          toast.onmouseenter = Swal.stopTimer;
          toast.onmouseleave = Swal.resumeTimer;
        },
      });

      // 2. Clear state to prevent notification from reappearing on refresh
      navigate(location.pathname, { replace: true, state: {} });
    }

    // 3. Update active tab if present in state
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location.state, navigate, location.pathname]);

  useEffect(() => {
    const fetchClubDetails = async () => {
      try {
        setLoading(true);
        const data = await clubService.fetchClubDetails(id);
        setClubData(data);
      } catch (err) {
        console.error('Fetch Error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchClubDetails();
  }, [id]);

  if (loading)
    return (
      <div className='p-8 text-center text-gray-400 italic'>
        Loading club details...
      </div>
    );
  if (!clubData)
    return <div className='p-8 text-center text-red-500'>Club not found.</div>;

  return (
    <div className='animate-fadeIn'>
      <ClubIntro club={clubData} />

      <TabNavbar
        tabs={['Post', 'Members', 'Events', 'Fund', 'Vote']}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className='mt-6'>
        <TabRenderContent activeTab={activeTab} data={clubData} />
      </div>
    </div>
  );
}
