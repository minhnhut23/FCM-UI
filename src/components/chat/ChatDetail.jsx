import { useEffect, useRef, useState } from 'react';
import { IoAttach, IoClose, IoPerson, IoRemove } from 'react-icons/io5';
import { chatService } from '../../services/conversationService';
import ChatImage from './ChatImage';

export default function ChatDetail({
  user,
  messages,
  onSend,
  onClose,
  onMinimize,
}) {
  const [input, setInput] = useState('');
  const [files, setFiles] = useState([]);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const isFirstLoad = useRef(true);

  useEffect(() => {
    // Cuộn xuống cuối
    if (messages.length > 0) {
      // Nếu là lần đầu mở chat, nhảy thẳng xuống (auto)
      // Nếu đã mở rồi và có tin nhắn mới, cuộn mượt (smooth)
      messagesEndRef.current?.scrollIntoView({
        behavior: isFirstLoad.current ? 'auto' : 'smooth',
      });

      // Sau lần đầu tiên, đặt lại flag là false
      isFirstLoad.current = false;
    }
    // Nếu tin nhắn cuối cùng là của người khác gửi tới
    const lastMsg = messages[messages.length - 1];
    if (lastMsg && !lastMsg.isMe) {
      // Gọi API báo đã đọc vì mình đang mở khung chat này
      chatService.markAsRead(user.id).catch(console.error);
    }
  }, [messages]);

  const handleSend = () => {
    if (input.trim() || files.length > 0) {
      onSend(user.id, input, files);
      setInput('');
      setFiles([]);
    }
  };

  return (
    <div className='flex h-[50vh] w-[330px] flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl'>
      {/* Header */}
      <div className='flex items-center justify-between border-b bg-white p-3 shadow-sm'>
        <div className='flex items-center space-x-2'>
          <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-300 bg-gray-100'>
            {user.imageUrl || user.avatar ? (
              <img
                src={user.imageUrl || user.avatar}
                alt='Avatar'
                className='h-full w-full object-cover'
              />
            ) : (
              <IoPerson className='mt-1 h-7 w-7 translate-y-1 text-gray-500' />
            )}
          </div>
          <span className='max-w-[150px] truncate text-sm font-bold text-gray-800'>
            {user.name}
          </span>
        </div>
        <div className='flex items-center space-x-1'>
          <button
            onClick={onMinimize}
            className='rounded-full p-1 hover:bg-gray-100'
          >
            <IoRemove size={18} />
          </button>
          <button
            onClick={onClose}
            className='rounded-full p-1 hover:text-red-500'
          >
            <IoClose size={20} />
          </button>
        </div>
      </div>

      {/* Messages List */}
      <div className='flex-1 space-y-1 overflow-y-auto bg-gray-50 p-3'>
        {messages.map((msg, idx) => {
          const isFirstInGroup =
            idx === 0 || messages[idx - 1].senderName !== msg.senderName;

          return (
            <div
              key={idx}
              className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'} ${
                isFirstInGroup ? 'mt-4' : 'mt-0.5'
              }`}
            >
              {!msg.isMe && isFirstInGroup && (
                <span className='mb-1 ml-10 text-[10px] font-semibold tracking-wide text-gray-500'>
                  {msg.senderName}
                </span>
              )}

              <div
                className={`flex max-w-[95%] items-end gap-2 ${msg.isMe ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {!msg.isMe && (
                  <div className='w-8 flex-shrink-0'>
                    {isFirstInGroup && (
                      <div className='flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-white bg-gray-200 shadow-sm'>
                        {msg.senderAvatar ? (
                          <img
                            src={msg.senderAvatar}
                            className='h-full w-full object-cover'
                          />
                        ) : (
                          <IoPerson className='mt-1 h-7 w-7 translate-y-1 text-gray-600' />
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div
                  className={`flex flex-col px-3 py-2 text-sm shadow-sm transition-all duration-200 ${
                    msg.isMe
                      ? 'rounded-2xl rounded-tr-sm bg-blue-600 text-white'
                      : 'rounded-2xl rounded-tl-sm border border-gray-200 bg-white text-gray-800'
                  } w-fit max-w-full min-w-0 break-words`}
                >
                  {msg.content && (
                    <p className='leading-relaxed whitespace-pre-wrap'>
                      {msg.content}
                    </p>
                  )}

                  {msg.files && msg.files.length > 0 && (
                    <div
                      className={`mt-1.5 grid gap-1 ${msg.files.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}
                    >
                      {msg.files.map((url, i) => (
                        <ChatImage
                          key={i}
                          url={url}
                          onLoaded={() =>
                            messagesEndRef.current?.scrollIntoView({
                              behavior: 'smooth',
                            })
                          }
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className='border-t bg-white p-2'>
        {/* File Preview (nếu có) */}
        {files.length > 0 && (
          <div className='mb-2 flex flex-wrap gap-1'>
            {files.map((f, i) => (
              <span
                key={i}
                className='flex items-center gap-1 rounded border border-blue-100 bg-blue-50 px-2 py-0.5 text-[10px] text-blue-600'
              >
                <span className='max-w-[100px] truncate'>{f.name}</span>
                <IoClose
                  className='cursor-pointer'
                  onClick={() =>
                    setFiles(prev => prev.filter((_, idx) => idx !== i))
                  }
                />
              </span>
            ))}
          </div>
        )}

        <div className='flex items-end space-x-2'>
          <button
            onClick={() => fileInputRef.current.click()}
            className='mb-1.5 flex-shrink-0 text-gray-400 transition-colors hover:text-blue-600'
          >
            <IoAttach size={24} />
          </button>
          <input
            type='file'
            multiple
            hidden
            ref={fileInputRef}
            onChange={e => setFiles(Array.from(e.target.files))}
          />

          <textarea
            className='scrollbar-hide flex-1 resize-none rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none'
            rows={1}
            style={{
              maxHeight: '100px',
              overflowY: input.split('\n').length > 5 ? 'auto' : 'hidden',
            }}
            placeholder='Nhập tin nhắn...'
            value={input}
            onChange={e => {
              setInput(e.target.value);
              e.currentTarget.style.height = 'auto';
              e.currentTarget.style.height = `${Math.min(e.currentTarget.scrollHeight, 100)}px`;
            }}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
                e.currentTarget.style.height = 'auto';
              }
            }}
          />

          <button
            onClick={handleSend}
            disabled={!input.trim() && files.length === 0}
            className='mb-1.5 flex-shrink-0 px-2 font-bold text-blue-600 transition-colors hover:text-blue-700 disabled:opacity-30'
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
