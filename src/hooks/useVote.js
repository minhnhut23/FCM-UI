import { useState } from 'react';

export const useVote = clubId => {
  const [showVoteModal, setShowVoteModal] = useState(false);
  const [showCreateVoteModal, setShowCreateVoteModal] = useState(false);
  const [currentVoteData, setCurrentVoteData] = useState(null); // Dữ liệu của cuộc bỏ phiếu đang xem/bình chọn

  // 1. Logic xử lý khi người dùng xem chi tiết Vote (openVoteModal)
  const openVoteModal = async voteId => {
    // 💡 Tạm thời: Sử dụng dữ liệu mẫu.
    const fetchedVoteData = {
      id: voteId,
      title: 'Vote cho sự kiện ABC',
      isActive: true,
      results: [
        { id: 'opt-1', name: 'Tùy chọn A', sum: 15 },
        { id: 'opt-2', name: 'Tùy chọn B', sum: 10 },
      ],
    };
    setCurrentVoteData(fetchedVoteData);
    setShowVoteModal(true);
  };

  // 2. Logic xử lý khi người dùng Bỏ phiếu (handleVoteSubmit)
  const handleVoteSubmit = async (voteId, selectedOptionId) => {
    console.log(
      `[VOTE] User voted for option ${selectedOptionId} in vote ${voteId} in club ${clubId}`
    );
    setShowVoteModal(false);
  };

  // 3. Logic xử lý khi Tạo Vote mới (handleCreateVoteSubmit)
  const handleCreateVoteSubmit = async newVote => {
    console.log('[CREATE VOTE] Creating new vote for club:', clubId, newVote);
    // Logic lưu vào Firestore/Server sẽ nằm ở đây
    setShowCreateVoteModal(false);
  };

  // Các hàm điều khiển modal
  const handleOpenCreateVote = () => setShowCreateVoteModal(true);
  const handleCloseCreateVote = () => setShowCreateVoteModal(false);
  const handleCloseVoteModal = () => setShowVoteModal(false);

  // Hook giờ đây trả về state và tất cả các handler cần thiết
  return {
    // State
    showVoteModal,
    showCreateVoteModal,
    currentVoteData,

    // Handlers
    handleOpenCreateVote,
    openVoteModal, // Export để component khác có thể mở modal xem/vote
    handleCloseCreateVote,
    handleCloseVoteModal,
    handleVoteSubmit,
    handleCreateVoteSubmit,
  };
};
