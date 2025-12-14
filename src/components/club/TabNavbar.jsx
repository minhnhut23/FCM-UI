import { useEffect, useRef, useState } from 'react';
import { FaVoteYea } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router';
import { useVote } from '../../hooks/useVote';
import CreateVoteModal from '../vote/CreateVoteModal';
import VoteModal from '../vote/VoteModal';
import DropdownMenu from './DropdownMenu';

// Component này nhận activeTab và TẤT CẢ dữ liệu cần thiết (posts, members, events, fund)
export default function TabNavbar({ tabs, activeTab, onTabChange }) {
  const { id } = useParams();
  // Dufng hook tùy chỉnh để quản lý Vote Modals
  const {
    showVoteModal,
    showCreateVoteModal,
    currentVoteData,

    handleOpenCreateVote,
    handleCloseCreateVote,
    handleCloseVoteModal,

    openVoteModal,
    handleVoteSubmit,
    handleCreateVoteSubmit,
  } = useVote(id || 'mock-club-id'); // Dùng mock-club-id nếu clubId chưa có

  const navigate = useNavigate();
  // Định nghĩa các mục menu
  const actions = [
    {
      text: 'Application',
      icon: null,
      onClick: () => handleAction('Application'),
      divider: true, // Thêm đường kẻ chia sau mục này
    },
    {
      text: 'Vote',
      icon: FaVoteYea, // Khi click 'Vote', chúng ta gọi hàm xử lý chung
      onClick: () => handleAction('Vote'),
    },
    {
      text: 'Feedback',
      icon: FaVoteYea, // Khi click 'Vote', chúng ta gọi hàm xử lý chung
      onClick: () => handleAction('Feedback'),
    },
  ];
  // State để quản lý việc hiển thị Dropdown
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null); // Ref để tham chiếu đến menu

  // Hàm xử lý khi click ra ngoài menu
  useEffect(() => {
    const handleClickOutside = event => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  useEffect(() => {
    const handleClickOutside = event => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  const handleNavigateFeedback = () => {
    navigate(`/club/feedback/${id}`);
  };
  // Hàm xử lý hành động Dropdown
  const handleAction = action => {
    console.log(`Action executed: ${action}`);
    setIsMenuOpen(false); // Luôn đóng Dropdown sau khi chọn

    if (action === 'Vote') {
      // Chỉ gọi hàm mở Modal tạo Vote từ hook
      handleOpenCreateVote();
    } else if (action === 'Feedback') {
      // Chỉ gọi hàm mở Modal tạo Vote từ hook
      handleNavigateFeedback();
    } else {
      // Xử lý các hành động khác (Application...)
      // ...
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
      <div className='relative' ref={menuRef}>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className='text-xl font-bold text-gray-500 hover:text-black'
        >
          {/* Icon menu 3 chấm */}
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
          <div className='absolute top-full right-0 z-10 mt-2'>
            <DropdownMenu items={actions} />
          </div>
        )}
      </div>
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
