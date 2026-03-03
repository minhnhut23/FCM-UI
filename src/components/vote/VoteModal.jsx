import React from 'react';
import { IoCheckmarkCircleOutline } from 'react-icons/io5'; // Icon checkmark

export default function VoteModal({ show, onClose, voteData, onVoteSubmit }) {
  const [selectedOption, setSelectedOption] = React.useState(null);

  if (!show) return null;

  const handleVote = () => {
    if (selectedOption !== null) {
      onVoteSubmit(voteData.id, selectedOption);
      setSelectedOption(null); // Reset
    }
    // Có thể thêm thông báo nếu người dùng chưa chọn gì
  };

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-sm'>
      <div className='w-full max-w-md rounded-lg bg-white p-6 shadow-2xl'>
        <div className='mb-4 flex items-center justify-between'>
          <h3 className='text-xl font-bold'>Tên bài vote</h3>{' '}
          {/* voteData.title */}
          <button
            onClick={onClose}
            className='text-2xl font-bold text-gray-500 hover:text-gray-800'
          >
            &times;
          </button>
        </div>

        <div className='mb-6 space-y-3'>
          {voteData?.options?.map(option => (
            <div
              key={option.id}
              className={`flex cursor-pointer items-center justify-between rounded-lg border p-3 ${selectedOption === option.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
              onClick={() => setSelectedOption(option.id)}
            >
              <span className='text-lg'>{option.text}</span>
              <div className='flex items-center space-x-2'>
                <span className='text-gray-600'>
                  {option.votes} vote{option.votes !== 1 ? 's' : ''}
                </span>
                {selectedOption === option.id && (
                  <IoCheckmarkCircleOutline className='text-2xl text-blue-500' />
                )}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleVote}
          disabled={selectedOption === null}
          className={`w-full rounded-full py-3 font-semibold text-white transition-colors ${selectedOption !== null ? 'bg-blue-600 hover:bg-blue-700' : 'cursor-not-allowed bg-gray-400'}`}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
