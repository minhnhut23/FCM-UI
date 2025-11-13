import { useEffect, useRef, useState } from 'react';
import { FaVoteYea } from 'react-icons/fa';
import CreateVoteModal from '../components/common/CreateVoteModal';
import VoteModal from '../components/common/VoteModal';
import DropdownMenu from './DropdownMenu';

// Component này nhận activeTab và TẤT CẢ dữ liệu cần thiết (posts, members, events, fund)
export default function TabNavbar({ tabs, activeTab, onTabChange }) {
  // Định nghĩa các mục menu
  const actions = [
    {
      text: 'Application',
      icon: null, // Không có icon trong ảnh, hoặc dùng IoDocumentTextOutline
      onClick: () => handleAction('Application'),
      divider: true, // Thêm đường kẻ chia sau mục này
    },
    {
      text: 'Vote',
      icon: FaVoteYea, // Không có icon trong ảnh, hoặc dùng IoAnalyticsOutline
      onClick: () => handleAction('Vote'),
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
  // ✅ Thêm state cho các Modal mới
  const [showVoteModal, setShowVoteModal] = useState(false);
  const [showCreateVoteModal, setShowCreateVoteModal] = useState(false);
  const [currentVoteData, setCurrentVoteData] = useState(null); // Để lưu dữ liệu vote khi mở VoteModal

  // Hàm mở VoteModal với dữ liệu cụ thể
  const openVoteModal = voteId => {
    // Thực hiện fetch dữ liệu vote từ API dựa trên voteId
    // Sau đó set currentVoteData và setShowVoteModal(true)
    const fetchedVoteData = {
      // Dữ liệu mẫu, thay thế bằng fetch API
      id: voteId,
      title: 'Vote cho sự kiện ABC',
      options: [
        { id: 'opt-1', text: 'Tùy chọn A', votes: 15 },
        { id: 'opt-2', text: 'Tùy chọn B', votes: 10 },
      ],
    };
    setCurrentVoteData(fetchedVoteData);
    setShowVoteModal(true);
  };

  // Hàm xử lý khi người dùng bình chọn
  const handleVoteSubmit = async (voteId, selectedOptionId) => {
    console.log(`User voted for option ${selectedOptionId} in vote ${voteId}`);
    // Gửi API bình chọn
    // Cập nhật UI (có thể fetch lại dữ liệu vote hoặc chỉ cập nhật local state)
    setShowVoteModal(false);
  };

  // Hàm xử lý khi tạo vote mới
  const handleCreateVoteSubmit = async newVote => {
    console.log('Creating new vote:', newVote);
    // Gửi API tạo vote mới
    // Cập nhật UI (thêm vote mới vào danh sách)
    setShowCreateVoteModal(false);
  };
  const handleAction = action => {
    console.log(`Action executed: ${action}`);
    if (action === 'Vote') {
      setShowCreateVoteModal(true);
      //  Mở Popup
      setIsMenuOpen(false); // Đóng Dropdown
    } else {
      // Xử lý các hành động khác (Manage, Unfollow...)
      setIsMenuOpen(false); // Đóng Dropdown cho các hành động khác
      // ... (Logic gọi API cho Unfollow/Manage)
    }
  };
  return (
    <div className='flex items-center justify-between rounded-lg bg-white p-2'>
      <div className='flex space-x-1'>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`rounded-2xl px-4 py-2 text-sm font-semibold transition-colors ${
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
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='lucide lucide-ellipsis'
          >
            <circle cx='12' cy='12' r='1' />
            <circle cx='19' cy='12' r='1' />
            <circle cx='5' cy='12' r='1' />
          </svg>
        </button>
        {isMenuOpen && (
          <div className='absolute top-full right-0 z-10 mt-2'>
            <DropdownMenu items={actions} />
          </div>
        )}
      </div>
      {/* ✅ Các Modal */}
      <VoteModal
        show={showVoteModal}
        onClose={() => setShowVoteModal(false)}
        voteData={currentVoteData} // Truyền dữ liệu vote
        onVoteSubmit={handleVoteSubmit}
      />
      <CreateVoteModal
        show={showCreateVoteModal}
        onClose={() => setShowCreateVoteModal(false)}
        onCreateSubmit={handleCreateVoteSubmit}
      />
    </div>
  );
}
