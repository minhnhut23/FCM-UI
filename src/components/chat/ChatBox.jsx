import { useState } from 'react';
import { GoSearch } from 'react-icons/go';

import FilterButtons from '../common/Frame/AttachedItem/FilterButtons';
import Message from './Message';

export default function ChatBox() {
  const [filter, setFilter] = useState('All chats');
  const filterOptions = [
    { value: 'All chats', label: 'All Chats' },
    { value: 'Group', label: 'Group' },
  ];
  // Example messages with type field
  const messages = [
    {
      id: 1,
      avatar:
        'https://i.pinimg.com/1200x/6f/12/65/6f1265dd6c5354e48446cf2fc7e48800.jpg',
      name: 'Bánh cute',
      message: 'Ê tuần sau có đi...',
      type: 'private',
    },
    {
      id: 2,
      avatar:
        'https://i.pinimg.com/736x/8a/58/33/8a5833fb7075cb0d4205a7b16110b709.jpg',
      name: 'Nhân Nguyễn',
      message: 'Hi bạn',
      type: 'private',
    },
    {
      id: 3,
      avatar:
        'https://i.pinimg.com/736x/e9/33/0d/e9330d6f65c25d2c54cd6079c948b6c9.jpg',
      name: 'Nhóm học tập',
      message: 'Trao đổi bài tập',
      type: 'group',
    },
    {
      id: 4,
      avatar:
        'https://i.pinimg.com/736x/d9/25/b8/d925b87a3f5eddd3b93d487e8467eb59.jpg',
      name: 'F-BAM GROUP',
      message: 'Cuối tuần đi đư...',
      type: 'group',
    },
    {
      id: 5,
      avatar:
        'https://i.pinimg.com/736x/a8/79/8d/a8798d7d3b92964e59c4340a32436ee2.jpg',
      name: 'Đánh bóng FC',
      message: 'Trận hồi nãy thắ...',
      type: 'group',
    },
  ];
  // Apply filter
  const filteredMessages =
    filter === 'Group' ? messages.filter(m => m.type === 'group') : messages;
  return (
    <div className='z-0 rounded-xl bg-white p-4 shadow-lg'>
      <div className='flex justify-center p-4 text-3xl font-bold'>Chat</div>
      {/* Search bar */}
      <div className='relative'>
        <button
          type='button'
          className='tap:scale-95 absolute inset-y-0 right-2 flex items-center p-5 hover:scale-105 hover:text-blue-600'
        >
          <GoSearch className='h-5 w-5' />
        </button>
        <input
          type='text'
          name='search'
          placeholder='Search...'
          className='w-full rounded-full border border-gray-300 py-2 pr-10 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
      </div>
      {/* Filter buttons */}
      <FilterButtons
        filter={filter}
        onFilterChange={setFilter}
        options={filterOptions}
        className='w-full py-4' // wrapper styling
        buttonClassName='flex-1' // each button fills equal width
      />
      {/* Render filtered messages */}
      {filteredMessages.map(msg => (
        <Message
          key={msg.id}
          avatar={msg.avatar}
          name={msg.name}
          message={msg.message}
        />
      ))}
    </div>
  );
}
