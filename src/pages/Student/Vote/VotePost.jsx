import { useState } from 'react';
import { BsPersonFill } from 'react-icons/bs';
import { FaCheckCircle } from 'react-icons/fa';

// Giả định cấu trúc dữ liệu cho một bài vote
const dummyVoteData = {
  id: 1,
  title: 'NHHT TUẦN 47',
  totalVoters: 5,
  options: [
    { id: 1, text: 'Mì 3', votes: 1, isVotedByUser: true },
    { id: 2, text: 'Sáng 3', votes: 1, isVotedByUser: false },
    { id: 3, text: 'Sáng 1', votes: 1, isVotedByUser: false },
    { id: 4, text: 'Trưa 2', votes: 0, isVotedByUser: false },
    { id: 5, text: 'Tối 1', votes: 0, isVotedByUser: false },
  ],
  isEnded: false,
};

export default function VotePost({ voteData = dummyVoteData }) {
  const [voteState, setVoteState] = useState(voteData);
  const [showAllOptions, setShowAllOptions] = useState(false);

  const visibleOptions = showAllOptions
    ? voteState.options
    : voteState.options.slice(0, 3);
  const remainingOptions = voteState.options.length - visibleOptions.length;

  const handleVote = optionId => {
    setVoteState(prev => {
      let oldSelectedId = null;

      // tìm option đang được chọn trước đó
      prev.options.forEach(opt => {
        if (opt.isVotedByUser) oldSelectedId = opt.id;
      });

      const newOptions = prev.options.map(opt => {
        // Nếu option mới được chọn
        if (opt.id === optionId) {
          // Nếu bấm lại chính nó → KHÔNG cho bỏ chọn
          if (opt.isVotedByUser) return opt;

          return {
            ...opt,
            isVotedByUser: true,
            votes: opt.votes + 1,
          };
        }

        // Nếu option cũ đang được chọn → bỏ chọn
        if (opt.id === oldSelectedId) {
          return {
            ...opt,
            isVotedByUser: false,
            votes: Math.max(0, opt.votes - 1),
          };
        }

        return opt;
      });

      return { ...prev, options: newOptions };
    });

    // TODO: call API vote ở đây
  };
  return (
    <div className='mb-6 rounded-lg border border-gray-200 bg-white p-5 shadow-lg'>
      {/* Title & Info */}
      <h3 className='mb-1 text-xl font-bold'>{voteState.title}</h3>

      <p className='mb-2 text-sm text-gray-600'>Chọn một phương án</p>

      {/* Voters count */}
      <button className='mb-3 flex items-center font-medium text-blue-600 hover:underline'>
        <BsPersonFill className='mr-1' />
        {voteState.totalVoters} người bình chọn
      </button>

      {/* Options List */}
      <div className='space-y-2'>
        {visibleOptions.map(option => (
          <div
            key={option.id}
            onClick={() => !voteState.isEnded && handleVote(option.id)}
            className={`flex cursor-pointer items-center justify-between rounded-lg border p-2.5 transition ${option.isVotedByUser ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:bg-gray-50'} ${voteState.isEnded ? 'cursor-default opacity-70' : ''}`}
          >
            <span className='font-medium text-gray-800'>{option.text}</span>
            <div className='flex items-center space-x-2'>
              {option.isVotedByUser && (
                <FaCheckCircle className='text-blue-600' />
              )}
              <span className='text-sm text-gray-500'>{option.votes}</span>
            </div>
          </div>
        ))}
      </div>

      {/* View More/Less Options */}
      {remainingOptions > 0 && !showAllOptions && (
        <p className='mt-2 text-sm text-gray-600'>
          * Còn {remainingOptions} lựa chọn khác
        </p>
      )}

      {/* Bottom Button */}
      {(remainingOptions > 0 || showAllOptions) && (
        <button
          onClick={() => setShowAllOptions(!showAllOptions)}
          className='mt-3 w-full rounded-lg border border-blue-600 bg-white py-2 font-semibold text-blue-600 transition hover:bg-blue-50'
        >
          {showAllOptions ? 'Thu gọn lựa chọn' : 'Xem lựa chọn'}
        </button>
      )}
    </div>
  );
}

// Cách sử dụng (ví dụ trong component cha):
/*
<div className="max-w-md mx-auto">
    <VotePost />
</div>
*/
