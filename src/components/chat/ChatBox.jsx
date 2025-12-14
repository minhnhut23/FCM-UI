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
      avatar: 'https://i.pravatar.cc/100?img=5',
      name: 'Người dùng chat',
      message: 'Đoạn chat mới nhất',
      type: 'group',
    },
    {
      id: 2,
      avatar: 'https://i.pravatar.cc/100?img=6',
      name: 'Người dùng khác',
      message: 'Tin nhắn riêng',
      type: 'private',
    },
    {
      id: 3,
      avatar: 'https://i.pravatar.cc/100?img=7',
      name: 'Nhóm học tập',
      message: 'Trao đổi bài tập',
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
