// src/components/VoteList.jsx

import { useMemo, useState } from 'react';
import { FaCheck, FaChevronDown, FaExternalLinkAlt } from 'react-icons/fa'; // Import FaChevronDown
import Modal from '../../../components/vote/Modal';
import VotePost from './VotePost';

// DỮ LIỆU MOCK (Giả định dữ liệu này đã được định nghĩa)
const DUMMY_VOTE_LIST = [
  {
    id: 1,
    title: 'Bình chọn NHHT Tuần 47 (Đã kết thúc)',
    isEnded: true,
    totalVoters: 20,
    options: [
      { id: 1, text: 'Mì Gói', votes: 12, isVotedByUser: true }, // Bạn đã vote
      { id: 2, text: 'Trà Sữa', votes: 8, isVotedByUser: false },
    ],
  },
  {
    id: 2,
    title: 'Ý kiến về Quỹ hoạt động (Đang diễn ra)',
    isEnded: false, // Đang hoạt động
    totalVoters: 5,
    options: [
      { id: 10, text: 'Tăng phí 10%', votes: 1, isVotedByUser: false },
      { id: 11, text: 'Giữ nguyên', votes: 4, isVotedByUser: true }, // Bạn đã vote
    ],
  },
  {
    id: 3,
    title: 'Món ăn tiệc cuối năm (Chưa tham gia)',
    isEnded: false, // Đang hoạt động
    totalVoters: 15, // Bạn chưa tham gia nên tổng số người tham gia = 15
    options: [
      { id: 20, text: 'Lẩu', votes: 5, isVotedByUser: false },
      { id: 21, text: 'BBQ', votes: 7, isVotedByUser: false },
      { id: 22, text: 'Buffet chay', votes: 3, isVotedByUser: false },
    ],
  },
  {
    id: 4,
    title: 'Bình chọn địa điểm du lịch (Nhiều lựa chọn)',
    isEnded: false, // Đang hoạt động
    totalVoters: 50,
    options: [
      { id: 30, text: 'Đà Lạt', votes: 30, isVotedByUser: true }, // Bạn đã vote
      { id: 31, text: 'Phú Quốc', votes: 10, isVotedByUser: false },
      { id: 32, text: 'Sapa (Miền Bắc)', votes: 5, isVotedByUser: false },
      { id: 33, text: 'Hà Giang (Miền Bắc)', votes: 3, isVotedByUser: false }, // Lựa chọn thứ 4 (sẽ bị ẩn ban đầu)
      {
        id: 34,
        text: 'Nha Trang (Miền Trung)',
        votes: 2,
        isVotedByUser: false,
      }, // Lựa chọn thứ 5 (sẽ bị ẩn ban đầu)
    ],
  },
  {
    id: 5,
    title: 'Bình chọn địa điểm du lịch (Nhiều lựa chọn)',
    isEnded: false, // Đang hoạt động
    totalVoters: 50,
    options: [
      { id: 30, text: 'Đà Lạt', votes: 30, isVotedByUser: true }, // Bạn đã vote
      { id: 31, text: 'Phú Quốc', votes: 10, isVotedByUser: false },
      { id: 32, text: 'Sapa (Miền Bắc)', votes: 5, isVotedByUser: false },
      { id: 33, text: 'Hà Giang (Miền Bắc)', votes: 3, isVotedByUser: false }, // Lựa chọn thứ 4 (sẽ bị ẩn ban đầu)
      {
        id: 34,
        text: 'Nha Trang (Miền Trung)',
        votes: 2,
        isVotedByUser: false,
      }, // Lựa chọn thứ 5 (sẽ bị ẩn ban đầu)
    ],
  },
  {
    id: 6,
    title: 'Bình chọn địa điểm du lịch (Nhiều lựa chọn)',
    isEnded: false, // Đang hoạt động
    totalVoters: 50,
    options: [
      { id: 30, text: 'Đà Lạt', votes: 30, isVotedByUser: true }, // Bạn đã vote
      { id: 31, text: 'Phú Quốc', votes: 10, isVotedByUser: false },
      { id: 32, text: 'Sapa (Miền Bắc)', votes: 5, isVotedByUser: false },
      { id: 33, text: 'Hà Giang (Miền Bắc)', votes: 3, isVotedByUser: false }, // Lựa chọn thứ 4 (sẽ bị ẩn ban đầu)
      {
        id: 34,
        text: 'Nha Trang (Miền Trung)',
        votes: 2,
        isVotedByUser: false,
      }, // Lựa chọn thứ 5 (sẽ bị ẩn ban đầu)
    ],
  },
  {
    id: 7,
    title: 'Bình chọn địa điểm du lịch (Nhiều lựa chọn)',
    isEnded: false, // Đang hoạt động
    totalVoters: 50,
    options: [
      { id: 30, text: 'Đà Lạt', votes: 30, isVotedByUser: true }, // Bạn đã vote
      { id: 31, text: 'Phú Quốc', votes: 10, isVotedByUser: false },
      { id: 32, text: 'Sapa (Miền Bắc)', votes: 5, isVotedByUser: false },
      { id: 33, text: 'Hà Giang (Miền Bắc)', votes: 3, isVotedByUser: false }, // Lựa chọn thứ 4 (sẽ bị ẩn ban đầu)
      {
        id: 34,
        text: 'Nha Trang (Miền Trung)',
        votes: 2,
        isVotedByUser: false,
      }, // Lựa chọn thứ 5 (sẽ bị ẩn ban đầu)
    ],
  },
  {
    id: 8,
    title: 'Bình chọn địa điểm du lịch (Nhiều lựa chọn)',
    isEnded: false, // Đang hoạt động
    totalVoters: 50,
    options: [
      { id: 30, text: 'Đà Lạt', votes: 30, isVotedByUser: true }, // Bạn đã vote
      { id: 31, text: 'Phú Quốc', votes: 10, isVotedByUser: false },
      { id: 32, text: 'Sapa (Miền Bắc)', votes: 5, isVotedByUser: false },
      { id: 33, text: 'Hà Giang (Miền Bắc)', votes: 3, isVotedByUser: false }, // Lựa chọn thứ 4 (sẽ bị ẩn ban đầu)
      {
        id: 34,
        text: 'Nha Trang (Miền Trung)',
        votes: 2,
        isVotedByUser: false,
      }, // Lựa chọn thứ 5 (sẽ bị ẩn ban đầu)
    ],
  },
];
// Các lựa chọn filter
const FILTERS = [
  { key: 'all', label: 'Tất cả', isEnded: null },
  { key: 'active', label: 'Đang hoạt động', isEnded: false },
  { key: 'ended', label: 'Đã kết thúc', isEnded: true },
];

export default function VoteList() {
  const [selectedVote, setSelectedVote] = useState(null);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State quản lý trạng thái Dropdown

  const openModal = vote => {
    setSelectedVote(vote);
  };

  const closeModal = () => {
    setSelectedVote(null);
  };

  // Lấy label hiện tại để hiển thị trên button
  const currentLabel =
    FILTERS.find(f => f.key === currentFilter)?.label || 'Tất cả';

  // Xử lý chọn filter
  const handleFilterChange = key => {
    setCurrentFilter(key);
    setIsDropdownOpen(false); // Đóng dropdown sau khi chọn
  };

  const voteList = DUMMY_VOTE_LIST;

  // Lọc danh sách vote dựa trên trạng thái đã chọn
  const filteredVotes = useMemo(() => {
    const filterSetting = FILTERS.find(f => f.key === currentFilter);
    if (filterSetting.isEnded === null) {
      return voteList;
    }
    return voteList.filter(vote => vote.isEnded === filterSetting.isEnded);
  }, [voteList, currentFilter]);

  return (
    <div className='p-1'>
      {/* KHỐI FILTER DROP DOWN */}
      <div className='relative mb-6 w-48'>
        {/* Button chính */}
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className='flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 shadow-sm hover:bg-gray-50'
        >
          <span className='font-medium'>{currentLabel}</span>
          <FaChevronDown
            className={`ml-2 h-4 w-4 transform transition-transform ${isDropdownOpen ? 'rotate-180' : 'rotate-0'}`}
          />
        </button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className='ring-opacity-5 absolute right-0 z-10 mt-2 w-full origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black focus:outline-none'>
            <div className='py-1'>
              {FILTERS.map(filter => (
                <button
                  key={filter.key}
                  onClick={() => handleFilterChange(filter.key)}
                  className={`block w-full px-4 py-2 text-left text-sm ${
                    currentFilter === filter.key
                      ? 'bg-blue-50 font-semibold text-blue-600'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* KẾT THÚC KHỐI FILTER DROP DOWN */}

      {/* DANH SÁCH VOTE 2 CỘT */}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2'>
        {filteredVotes.length > 0 ? (
          filteredVotes.map(vote => (
            <div
              key={vote.id}
              onClick={() => openModal(vote)}
              className='flex cursor-pointer items-center justify-between rounded-xl border border-gray-100 bg-white p-4 shadow-md transition hover:border-blue-300 hover:shadow-lg'
            >
              <div className='pr-4'>
                <p className='text-lg font-semibold text-gray-900'>
                  {vote.title}
                </p>
                <span
                  className={`mt-1 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                    vote.isEnded
                      ? 'bg-red-100 text-red-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {vote.isEnded ? (
                    <FaCheck className='mr-1' />
                  ) : (
                    <FaExternalLinkAlt className='mr-1' />
                  )}
                  {vote.isEnded ? 'Đã kết thúc' : 'Đang hoạt động'}
                </span>
              </div>
              <span className='text-gray-500'>
                ({vote.totalVoters} người tham gia)
              </span>
            </div>
          ))
        ) : (
          <p className='col-span-2 text-center text-gray-500'>
            Không tìm thấy bài bình chọn nào trong trạng thái này.
          </p>
        )}
      </div>

      {/* Modal (Giữ nguyên) */}
      <Modal isOpen={!!selectedVote} onClose={closeModal}>
        {selectedVote && (
          <VotePost key={selectedVote.id} voteData={selectedVote} />
        )}
      </Modal>
    </div>
  );
}
