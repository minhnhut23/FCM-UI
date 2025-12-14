import { useEffect, useRef, useState } from 'react';
import { IoClose, IoRemove } from 'react-icons/io5';

export default function ChatDetail({
  user,
  messages,
  onSend,
  onClose,
  onMinimize,
}) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      onSend(input);
      setInput('');
    }
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className='flex h-[44vh] w-[320px] flex-col rounded-xl border border-gray-200 bg-white shadow-2xl'>
      {/* Header */}
      <div className='flex items-center justify-between border-b p-2'>
        <div className='flex items-center space-x-2'>
          <img
            src={user.avatar}
            alt='Avatar'
            className='h-8 w-8 rounded-full border border-gray-300'
          />
          <span className='text-sm font-bold text-gray-800'>{user.name}</span>
        </div>
        <div className='flex items-center space-x-2'>
          <button
            onClick={onMinimize}
            className='rounded-full p-1 text-gray-600 hover:bg-gray-100'
            title='Minimize'
          >
            <IoRemove size={18} />
          </button>
          <button
            onClick={onClose}
            className='rounded-full p-1 text-gray-400 hover:text-red-500'
            title='Close'
          >
            <IoClose size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className='flex-1 space-y-2 overflow-y-auto bg-gray-50 p-2'>
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] rounded-2xl px-3 py-1 text-sm whitespace-pre-line shadow-md ${
                msg.isMe
                  ? 'rounded-br-none bg-blue-600 text-white'
                  : 'rounded-bl-none bg-gray-200 text-gray-800'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className='flex items-center space-x-2 border-t p-2'>
        <textarea
          className='flex-1 resize-none rounded-full border border-gray-300 px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none'
          rows={1}
          placeholder='Type your message...'
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={handleSend}
          className='rounded-full bg-blue-600 px-3 py-1 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50'
          disabled={!input.trim()}
        >
          Send
        </button>
      </div>
    </div>
  );
}
