import { useEffect, useRef, useState } from 'react';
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

  // Dùng Ref để tránh lỗi Closure trong WebSocket callback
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

    connectChatWS(async newMsg => {
      const { conversationId, senderId } = newMsg;
      if (senderId) fetchUserInfo(senderId);

      // 1. Cập nhật tin nhắn vào khung chat đang mở
      setActiveMessages(prev => {
        const currentList = prev[conversationId] || [];
        if (currentList.some(m => m.id === newMsg.id)) return prev;
        return { ...prev, [conversationId]: [...currentList, newMsg] };
      });

      // 2. Cập nhật danh sách hội thoại bên trái (Last message & Unread count)
      setConversations(prevConvs => {
        const index = prevConvs.findIndex(c => c.id === conversationId);
        if (index === -1) return prevConvs;

        const targetConv = prevConvs[index];

        // Kiểm tra trạng thái cửa sổ từ Ref (giá trị mới nhất)
        const isWindowOpen =
          windowsRef.current[conversationId] &&
          !windowsRef.current[conversationId].minimized;
        const isFromMe =
          currentUserRef.current &&
          String(senderId) === String(currentUserRef.current.id);

        const updatedConv = {
          ...targetConv,
          lastMessage: newMsg,
          // Nếu đang mở chat hoặc mình gửi thì unread = 0, ngược lại thì +1
          unreadCount:
            isWindowOpen || isFromMe ? 0 : (targetConv.unreadCount || 0) + 1,
        };

        const otherConvs = prevConvs.filter(c => c.id !== conversationId);
        return [updatedConv, ...otherConvs]; // Đẩy lên đầu
      });
    });

    return () => disconnectChatWS();
  }, []);

  const handleOpenChat = async conv => {
    const id = conv.id;
    setWindows(prev => ({ ...prev, [id]: { minimized: false } }));
    setOrder(prev => [...prev.filter(x => x !== id), id]);

    // Reset unread count trên UI
    setConversations(prev =>
      prev.map(c => (c.id === id ? { ...c, unreadCount: 0 } : c))
    );

    try {
      // Báo cho BE là đã đọc
      await chatService.markAsRead(id);

      if (!activeMessages[id]) {
        const data = await chatService.getMessages(id, 0, 20);
        const history = (data.content || data).slice().reverse();
        const uniqueSenderIds = [...new Set(history.map(m => m.senderId))];
        uniqueSenderIds.forEach(sid => fetchUserInfo(sid));
        setActiveMessages(prev => ({ ...prev, [id]: history }));
      }
    } catch (err) {
      console.error('Lỗi khi mở chat:', err);
    }
  };

  const handleSendMessage = async (id, text, files) => {
    try {
      await chatService.sendMessage(id, text, files);
      // Khi mình gửi tin, BE sẽ cập nhật readTime của mình qua logic xử lý tin nhắn
      // hoặc FE có thể gọi thêm markAsRead nếu cần.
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

  const handleRestoreChat = id => {
    handleOpenChat(conversations.find(c => c.id === id));
  };

  const expandedIds = order.filter(id => windows[id] && !windows[id].minimized);
  const minimizedIds = order.filter(id => windows[id] && windows[id].minimized);

  return (
    <div className='z-0 rounded-xl bg-white p-4 shadow-lg'>
      <div className='flex justify-center p-4 text-3xl font-bold'>Chat</div>

      <div className='relative mb-4'>
        <button className='absolute inset-y-0 right-2 flex items-center p-5 hover:scale-105 hover:text-blue-600'>
          <GoSearch className='h-5 w-5' />
        </button>
        <input
          type='text'
          placeholder='Tìm kiếm hội thoại...'
          className='w-full rounded-full border border-gray-300 py-2 pr-10 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none'
        />
      </div>

      <div className='max-h-[500px] space-y-1 overflow-y-auto'>
        {conversations.map(conv => (
          <div
            key={conv.id}
            onClick={() => handleOpenChat(conv)}
            // THÊM: "flex items-center" để căn chỉnh nội dung bên trong theo hàng ngang
            className='relative flex cursor-pointer items-center rounded-lg transition-colors hover:bg-gray-50'
          >
            <div className='flex-1'>
              <Message
                avatar={conv.imageUrl}
                name={conv.name}
                message={
                  conv.lastMessage?.message ||
                  (conv.lastMessage?.files?.length > 0
                    ? '[Hình ảnh]'
                    : 'Bắt đầu trò chuyện...')
                }
              />
            </div>

            {/* CẬP NHẬT BADGE SỐ ĐỎ: Chỉnh lại vị trí để nó nằm giữa theo chiều dọc */}
            {conv.unreadCount > 0 && (
              <span className='absolute right-4 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 pt-[1px] text-[10px] leading-none font-bold text-white shadow-sm'>
                {conv.unreadCount > 5 ? '5+' : conv.unreadCount}
              </span>
            )}
          </div>
        ))}
      </div>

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
                    isMe:
                      currentUser &&
                      String(m.senderId) === String(currentUser.id),
                    senderName: userCache[m.senderId]?.name || '...',
                    senderAvatar:
                      userCache[m.senderId]?.avatar ||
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
      </div>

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
      </div>
    </div>
  );
}
