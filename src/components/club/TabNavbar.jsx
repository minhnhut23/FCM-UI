import { useEffect, useRef, useState } from 'react';
import { FaClipboardList, FaUserEdit } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router';
import { useClubPermission } from '../../hooks/useClubPermission';
import { useVote } from '../../hooks/useVote';
import CreateVoteModal from '../vote/CreateVoteModal';
import VoteModal from '../vote/VoteModal';
import DropdownMenu from './DropdownMenu';

export default function TabNavbar({ tabs, activeTab, onTabChange }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    showVoteModal,
    showCreateVoteModal,
    currentVoteData,
    handleOpenCreateVote,
    handleCloseCreateVote,
    handleCloseVoteModal,
    handleVoteSubmit,
    handleCreateVoteSubmit,
  } = useVote(id || 'mock-club-id');
  const { isPresident, loading: permissionLoading } = useClubPermission(id);
  // Hàm điều hướng
  const handleNavigateFeedback = () => navigate(`/club/feedback/${id}`);
  const handleNavigateEditClub = () => navigate(`/club/update/${id}`); // Giả định path là /club/update/:id
  const handleNavigateApplication = () =>
    navigate(`/club/list/application/${id}`);

  const actions = [
    {
      text: 'Edit Club',
      icon: FaUserEdit,
      onClick: () => handleAction('Edit Club'),
    },
    {
      text: 'Application',
      icon: FaClipboardList,
      onClick: () => handleAction('Application'),
      divider: true,
    },
    // {
    //   text: 'Feedback',
    //   icon: FaVoteYea,
    //   onClick: () => handleAction('Feedback'),
    // },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = event => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Cập nhật hàm xử lý hành động
  const handleAction = action => {
    console.log(`Action executed: ${action}`);
    setIsMenuOpen(false);

    switch (action) {
      case 'Edit Club':
        handleNavigateEditClub();
        break;
      case 'Feedback':
        handleNavigateFeedback();
        break;
      case 'Application':
        handleNavigateApplication();
        break;
      case 'Vote':
        handleOpenCreateVote();
        break;
      default:
        break;
    }
  };

  return (
    <div className='flex items-center justify-between rounded-lg bg-white p-2'>
      <div className='flex items-center justify-between space-x-2'>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`min-w-[128px] rounded-2xl px-4 py-2 text-sm font-semibold transition-colors ${
              activeTab === tab
                ? 'bg-gray-700 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      {isPresident && (
        <div className='relative' ref={menuRef}>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className='p-1 text-xl font-bold text-gray-500 hover:text-black'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-5 w-5'
              viewBox='0 0 24 24'
              fill='currentColor'
            >
              <path d='M12 10c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zm0-6c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zm0 12c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2z' />
            </svg>
          </button>

          {isMenuOpen && (
            <div className='absolute top-full right-0 z-20 mt-2'>
              <DropdownMenu items={actions} />
            </div>
          )}
        </div>
      )}

      {/* Modals giữ nguyên logic từ Hook useVote */}
      {showCreateVoteModal && (
        <CreateVoteModal
          show={showCreateVoteModal}
          onClose={handleCloseCreateVote}
          onCreateSubmit={handleCreateVoteSubmit}
        />
      )}

      {showVoteModal && (
        <VoteModal
          show={showVoteModal}
          onClose={handleCloseVoteModal}
          voteData={currentVoteData}
          onVoteSubmit={handleVoteSubmit}
        />
      )}
    </div>
  );
}
