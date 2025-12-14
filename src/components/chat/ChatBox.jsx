import { useMemo, useState } from 'react';
import { GoSearch } from 'react-icons/go';
import FilterButtons from '../common/Frame/AttachedItem/FilterButtons';
import ChatDetail from './ChatDetail';
import Message from './Message';

export default function ChatBox() {
  const [filter, setFilter] = useState('All chats');
  const filterOptions = [
    { value: 'All chats', label: 'All Chats' },
    { value: 'Group', label: 'Group' },
  ];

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

  // Centralized state
  const [windows, setWindows] = useState({}); // { [id]: { minimized: boolean } }
  const [order, setOrder] = useState([]); // end = rightmost (expanded) / bottom-most (minimized)

  const filteredMessages =
    filter === 'Group' ? messages.filter(m => m.type === 'group') : messages;

  const usersById = useMemo(
    () => Object.fromEntries(messages.map(u => [u.id, u])),
    [messages]
  );

  // Actions
  const handleOpenChat = msg => {
    setWindows(prev => ({ ...prev, [msg.id]: { minimized: false } }));
    setOrder(prev => {
      const filtered = prev.filter(id => id !== msg.id);
      return [...filtered, msg.id]; // newest/restored goes rightmost/bottom-most
    });
  };

  const handleCloseChat = id => {
    setWindows(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setOrder(prev => prev.filter(x => x !== id));
  };

  const handleMinimizeChat = id => {
    setWindows(prev => ({ ...prev, [id]: { minimized: true } }));
    // Keep order; avatar remains in stack respecting recency
  };

  const handleRestoreChat = id => {
    setWindows(prev => ({ ...prev, [id]: { minimized: false } }));
    setOrder(prev => {
      const filtered = prev.filter(x => x !== id);
      return [...filtered, id]; // move to end → rightmost
    });
  };

  // Derived views
  const expandedIds = useMemo(
    () => order.filter(id => windows[id] && !windows[id].minimized),
    [order, windows]
  );
  const minimizedIds = useMemo(
    () => order.filter(id => windows[id] && windows[id].minimized),
    [order, windows]
  );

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
        className='w-full py-4'
        buttonClassName='flex-1'
      />

      {/* Danh sách chat */}
      {filteredMessages.map(msg => (
        <div
          key={msg.id}
          onClick={() => handleOpenChat(msg)}
          className='cursor-pointer'
        >
          <Message avatar={msg.avatar} name={msg.name} message={msg.message} />
        </div>
      ))}

      {/* Vùng khung chat mở rộng */}
      <div className='pointer-events-auto fixed right-[64px] bottom-4 flex flex-row-reverse items-end gap-2'>
        {expandedIds.map(id => {
          const chat = usersById[id];
          return (
            <ChatDetail
              key={id}
              user={{ avatar: chat.avatar, name: chat.name }}
              messages={[
                { content: chat.message, isMe: false },
                { content: 'Hello! This is a demo reply.', isMe: true },
              ]}
              onSend={text => console.log('Send to', id, text)}
              onClose={() => handleCloseChat(id)}
              onMinimize={() => handleMinimizeChat(id)}
            />
          );
        })}
      </div>

      {/* Vùng avatar thu nhỏ */}
      <div className='pointer-events-auto fixed right-4 bottom-4 flex flex-col-reverse items-end gap-1'>
        {minimizedIds.map(id => {
          const chat = usersById[id];
          return (
            <button
              key={id}
              onClick={() => handleRestoreChat(id)}
              title={chat.name}
              aria-label={`Restore chat with ${chat.name}`}
              className='h-11 w-11 overflow-hidden rounded-full border-2 border-white bg-white shadow-lg'
            >
              <img
                src={chat.avatar}
                alt={chat.name}
                className='h-full w-full object-cover'
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
