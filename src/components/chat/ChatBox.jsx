import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GoSearch } from 'react-icons/go';
import { chatService } from '../../services/conversationService';
import { userService } from '../../services/userService';
import {
  connectChatWS,
  disconnectChatWS,
} from '../../services/websocket/conversationWS';
import ChatDetail from './ChatDetail';
import Message from './Message';

export default function ChatBox() {
  const [currentUser, setCurrentUser] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [windows, setWindows] = useState({});
  const [order, setOrder] = useState([]);
  const [activeMessages, setActiveMessages] = useState({});
  const [userCache, setUserCache] = useState({});

  // State dành cho tìm kiếm
  const [searchTerm, setSearchTerm] = useState('');

  const windowsRef = useRef(windows);
  const currentUserRef = useRef(currentUser);

  useEffect(() => {
    windowsRef.current = windows;
  }, [windows]);
  useEffect(() => {
    currentUserRef.current = currentUser;
  }, [currentUser]);

  const fetchUserInfo = async userId => {
    if (!userId || userCache[userId]) return;
    try {
      const userData = await userService.getUserById(userId);
      setUserCache(prev => ({ ...prev, [userId]: userData }));
    } catch (err) {
      console.error('Lỗi fetch user:', userId, err);
    }
  };

  // 1. Khởi tạo & WebSocket (Chỉ chạy 1 lần khi mount)
  useEffect(() => {
    const initChat = async () => {
      try {
        const user = await userService.getCurrentUser();
        setCurrentUser(user);
        const convs = await chatService.getConversations();
        setConversations(convs);
      } catch (error) {
        console.error('Lỗi khởi tạo ChatBox:', error);
      }
    };
    initChat();

    connectChatWS(async data => {
      // 1. Xử lý các lệnh điều khiển hệ thống (updateAction) từ BE
      switch (data.updateAction) {
        case 'UPDATE_INFO':
          // Cập nhật tên hoặc ảnh club cho tất cả thành viên
          setConversations(prev =>
            prev.map(c => (c.id === data.id ? { ...c, ...data } : c))
          );
          return;

        case 'REMOVE_CONVERSATION':
          // Khi bị xóa khỏi nhóm
          setConversations(prev =>
            prev.filter(c => c.id !== data.conversationId)
          );
          handleCloseChat(data.conversationId); // Đóng cửa sổ chat nếu đang mở
          return;

        case 'NEW_CONVERSATION':
          // Khi được thêm vào nhóm mới
          setConversations(prev => {
            if (prev.some(c => c.id === data.id)) return prev;
            return [data, ...prev];
          });
          return;

        default:
          // Nếu không có updateAction, xử lý như tin nhắn bình thường
          break;
      }

      // 2. Logic xử lý tin nhắn Chat (Phần code cũ của bạn)
      const conversationId = data.conversationId;
      const senderId = data.senderId;

      if (senderId) fetchUserInfo(senderId);

      // Cập nhật nội dung tin nhắn vào cửa sổ đang mở
      setActiveMessages(prev => {
        const currentList = prev[conversationId] || [];
        if (currentList.some(m => m.id === data.id)) return prev;
        return { ...prev, [conversationId]: [...currentList, data] };
      });

      // Cập nhật danh sách hội thoại ở sidebar
      setConversations(prevConvs => {
        const index = prevConvs.findIndex(c => c.id === conversationId);

        // Nếu tin nhắn đến từ một hội thoại chưa có trong list (đề phòng case NEW_CONVERSATION bị sót)
        if (index === -1) {
          // Có thể fetch lại hội thoại hoặc chờ tín hiệu NEW_CONVERSATION
          return prevConvs;
        }

        const targetConv = prevConvs[index];
        const isWindowOpen =
          windowsRef.current[conversationId] &&
          !windowsRef.current[conversationId].minimized;
        const isFromMe =
          currentUserRef.current &&
          String(senderId) === String(currentUserRef.current.id);

        const updatedConv = {
          ...targetConv,
          lastMessage: data,
          unreadCount:
            isWindowOpen || isFromMe ? 0 : (targetConv.unreadCount || 0) + 1,
        };

        // Đưa hội thoại có tin nhắn mới lên đầu danh sách
        return [updatedConv, ...prevConvs.filter(c => c.id !== conversationId)];
      });
    });

    return () => disconnectChatWS();
  }, []);

  // 2. Logic Tìm kiếm (Debounce) - Đặt ở cấp cao nhất của Component
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      try {
        const data = searchTerm.trim()
          ? await chatService.searchConversations(searchTerm)
          : await chatService.getConversations();
        setConversations(data);
      } catch (error) {
        console.error('Lỗi tìm kiếm:', error);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleOpenChat = async conv => {
    const id = conv.id;
    setWindows(prev => ({ ...prev, [id]: { minimized: false } }));
    setOrder(prev => [...prev.filter(x => x !== id), id]);
    setConversations(prev =>
      prev.map(c => (c.id === id ? { ...c, unreadCount: 0 } : c))
    );

    try {
      await chatService.markAsRead(id);
      if (!activeMessages[id]) {
        const data = await chatService.getMessages(id, 0, 20);
        const history = (data.content || data).slice().reverse();
        const uniqueSenderIds = [...new Set(history.map(m => m.senderId))];
        uniqueSenderIds.forEach(sid => fetchUserInfo(sid));
        setActiveMessages(prev => ({ ...prev, [id]: history }));
      }
    } catch (err) {
      console.error('Lỗi mở chat:', err);
    }
  };

  const handleSendMessage = async (id, text, files) => {
    try {
      await chatService.sendMessage(id, text, files);
    } catch (err) {
      console.error('Gửi tin nhắn thất bại:', err);
    }
  };

  const handleCloseChat = id => {
    setWindows(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setOrder(prev => prev.filter(x => x !== id));
  };

  const handleMinimizeChat = id =>
    setWindows(prev => ({ ...prev, [id]: { minimized: true } }));
  const handleRestoreChat = id =>
    handleOpenChat(conversations.find(c => c.id === id));

  const expandedIds = order.filter(id => windows[id] && !windows[id].minimized);
  const minimizedIds = order.filter(id => windows[id] && windows[id].minimized);

  return (
    <div className='z-0 rounded-xl bg-white p-4 shadow-lg'>
      <div className='flex justify-center p-4 text-3xl font-bold'>Chat</div>

      {/* Ô tìm kiếm */}
      <div className='relative mb-4'>
        <button className='absolute inset-y-0 right-2 flex items-center p-5 hover:scale-105 hover:text-blue-600'>
          <GoSearch className='h-5 w-5 text-gray-400' />
        </button>
        <input
          type='text'
          placeholder='Search conversations...'
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className='w-full rounded-full border border-gray-300 py-2 pr-10 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
      </div>

      {/* Danh sách hội thoại */}
      <div className='max-h-[500px] space-y-1 overflow-y-auto'>
        {conversations.map(conv => (
          <div
            key={conv.id}
            onClick={() => handleOpenChat(conv)}
            className='relative flex cursor-pointer items-center rounded-lg transition-colors hover:bg-gray-50'
          >
            <div className='flex-1'>
              <Message
                avatar={conv.imageUrl}
                name={conv.name}
                message={
                  conv.lastMessage?.message ||
                  (conv.lastMessage?.files?.length > 0
                    ? '[Image]'
                    : 'Start chating...')
                }
              />
            </div>

            {/* Badge căn giữa trục dọc hoàn hảo */}
            {conv.unreadCount > 0 && (
              <span className='absolute top-1/2 right-4 flex h-5 min-w-[20px] -translate-y-1/2 items-center justify-center rounded-full bg-red-500 px-1 pt-[1px] text-[10px] leading-none font-bold text-white shadow-sm'>
                {conv.unreadCount > 5 ? '5+' : conv.unreadCount}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Cửa sổ chat */}
      {createPortal(
        <div className='pointer-events-none fixed right-[64px] bottom-4 flex flex-row-reverse items-end gap-2'>
          {expandedIds.map(id => {
            const conv = conversations.find(c => c.id === id);
            if (!conv) return null;
            return (
              <div key={id} className='pointer-events-auto'>
                <ChatDetail
                  user={{ ...conv, avatar: conv.imageUrl }}
                  messages={
                    activeMessages[id]?.map(m => ({
                      content: m.message || m.content,
                      senderId: m.senderId,
                      isMe:
                        currentUser &&
                        String(m.senderId) === String(currentUser.id),
                      senderName:
                        userCache[m.senderId]?.nickname ||
                        userCache[m.senderId]?.name,
                      senderAvatar:
                        userCache[m.senderId]?.avatarURL ||
                        userCache[m.senderId]?.imageUrl,
                      files: m.files || [],
                    })) || []
                  }
                  onSend={handleSendMessage}
                  onClose={() => handleCloseChat(id)}
                  onMinimize={() => handleMinimizeChat(id)}
                />
              </div>
            );
          })}
        </div>,
        document.getElementById('modal')
      )}

      {/* Thu nhỏ */}
      {createPortal(
        <div className='pointer-events-none fixed right-4 bottom-4 flex flex-col-reverse items-end gap-1'>
          {minimizedIds.map(id => {
            const conv = conversations.find(c => c.id === id);
            return (
              <button
                key={id}
                onClick={() => handleRestoreChat(id)}
                className='pointer-events-auto h-11 w-11 overflow-hidden rounded-full border-2 border-white bg-white shadow-lg transition-transform hover:scale-110'
              >
                <img
                  src={conv?.imageUrl}
                  alt='avatar'
                  className='h-full w-full object-cover'
                />
              </button>
            );
          })}
        </div>,
        document.getElementById('modal')
      )}
    </div>
  );
}
