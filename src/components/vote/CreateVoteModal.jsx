import { useState } from 'react';
import { IoAddCircleOutline, IoTrashOutline } from 'react-icons/io5';

export default function CreateVoteModal({ show, onClose, onCreateSubmit }) {
  const [voteTitle, setVoteTitle] = useState('');
  const [options, setOptions] = useState([
    { id: 1, text: '' },
    { id: 2, text: '' },
  ]);
  const [nextOptionId, setNextOptionId] = useState(3);

  if (!show) return null;

  const handleAddOption = () => {
    setOptions([...options, { id: nextOptionId, text: '' }]);
    setNextOptionId(nextOptionId + 1);
  };

  const handleOptionChange = (id, newText) => {
    setOptions(
      options.map(opt => (opt.id === id ? { ...opt, text: newText } : opt))
    );
  };

  const handleRemoveOption = id => {
    setOptions(options.filter(opt => opt.id !== id));
  };

  const handleSubmit = () => {
    const validOptions = options.filter(opt => opt.text.trim() !== '');
    if (voteTitle.trim() === '' || validOptions.length < 2) {
      alert('Please enter a vote title and at least two valid options.');
      return;
    }
    onCreateSubmit({
      title: voteTitle,
      options: validOptions.map(opt => ({ text: opt.text })), // Chỉ gửi text về server
    });
    // Reset form
    setVoteTitle('');
    setOptions([
      { id: 1, text: '' },
      { id: 2, text: '' },
    ]);
    setNextOptionId(3);
  };

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-sm'>
      <div className='w-full max-w-md rounded-lg bg-white p-6 shadow-2xl'>
        <div className='mb-4 flex items-center justify-between'>
          <h3 className='text-xl font-bold'>Create vote</h3>
          <button
            onClick={onClose}
            className='text-2xl font-bold text-gray-500 hover:text-gray-800'
          >
            &times;
          </button>
        </div>

        <div className='mb-4'>
          <label
            htmlFor='voteTitle'
            className='mb-1 block text-sm font-medium text-gray-700'
          >
            Title
          </label>
          <input
            type='text'
            id='voteTitle'
            value={voteTitle}
            onChange={e => setVoteTitle(e.target.value)}
            placeholder='Enter vote title...'
            className='w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:ring-blue-500'
          />
        </div>

        <div className='mb-6 space-y-3'>
          <label
            htmlFor='voteOptions'
            className='mb-1 block text-sm font-medium text-gray-700'
          >
            Options
          </label>
          {options.map((option, index) => (
            // chỉ điều kiện cho nút xóa
            <div
              key={option.id}
              className='relative flex items-center space-x-2'
            >
              <input
                type='text'
                value={option.text}
                onChange={e => handleOptionChange(option.id, e.target.value)}
                placeholder={`vote ${index + 1}...`}
                // Sử dụng pr-10 để tạo khoảng trống cho nút xóa
                className='flex-1 rounded-md border border-gray-300 p-2 pr-10 focus:border-blue-500 focus:ring-blue-500'
              />
              {options.length > 2 && ( // Chỉ hiển thị nút xóa khi có > 2 options
                <button
                  onClick={() => handleRemoveOption(option.id)}
                  // Đặt nút xóa tuyệt đối trong input
                  className='absolute top-1/2 right-2 -translate-y-1/2 p-2 text-red-500 hover:text-red-700'
                >
                  <IoTrashOutline className='text-xl' />
                </button>
              )}
            </div>
          ))}
          <button
            onClick={handleAddOption}
            className='flex items-center space-x-2 py-2 font-semibold text-blue-600 hover:text-blue-800'
          >
            <IoAddCircleOutline className='text-xl' />
            <span>Add</span>
          </button>
        </div>

        <button
          onClick={handleSubmit}
          className='w-full rounded-full bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700'
        >
          Submit
        </button>
      </div>
    </div>
  );
}
