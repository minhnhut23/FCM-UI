import { useEffect, useState } from 'react';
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

  const fetchUserInfo = async userId => {
    if (!userId || userCache[userId]) return;
    try {
      const userData = await userService.getUserById(userId);
      setUserCache(prev => ({ ...prev, [userId]: userData }));
    } catch (err) {
      console.error('Lỗi fetch user:', userId, err);
    }
  };

  // 1. Khởi tạo: Lấy thông tin bản thân, danh sách hội thoại và kết nối WS
  useEffect(() => {
    const initChat = async () => {
      try {
        // Lấy User hiện tại để phân biệt isMe
        const user = await userService.getCurrentUser();
        setCurrentUser(user);

        // Lấy danh sách chat
        const convs = await chatService.getConversations();
        setConversations(convs);
      } catch (error) {
        console.error('Lỗi khởi tạo ChatBox:', error);
      }
    };

    initChat();

    // Lắng nghe WebSocket
    connectChatWS(async newMsg => {
      console.log('Tin nhắn mới từ WS:', newMsg);
      const { conversationId } = newMsg;

      // Gọi lấy info user ngay khi nhận tin (để nạp vào cache)
      if (newMsg.senderId) {
        await fetchUserInfo(newMsg.senderId);
      }

      if (!conversationId) {
        console.error('LỖI: Tin nhắn từ WS không có conversationId!', newMsg);
        return;
      }

      // A. Cập nhật tin nhắn vào state activeMessages
      setActiveMessages(prev => {
        const currentList = prev[conversationId] || [];
        // Chống trùng lặp tin nếu BE gửi lại tin của chính mình
        if (currentList.some(m => m.id === newMsg.id)) return prev;

        return {
          ...prev,
          [conversationId]: [...currentList, newMsg],
        };
      });

      // B. Cập nhật lastMessage ở danh sách bên trái và đưa lên đầu
      setConversations(prev => {
        const index = prev.findIndex(c => c.id === conversationId);
        if (index === -1) return prev;

        const updatedConv = { ...prev[index], lastMessage: newMsg };
        const otherConvs = prev.filter(c => c.id !== conversationId);
        return [updatedConv, ...otherConvs];
      });
    });

    return () => disconnectChatWS();
  }, []);

  // 2. Xử lý mở cửa sổ chat
  const handleOpenChat = async conv => {
    const id = conv.id;

    // Mở/Khôi phục cửa sổ
    setWindows(prev => ({ ...prev, [id]: { minimized: false } }));
    // Đưa lên đầu thứ tự hiển thị (bên phải nhất)
    setOrder(prev => [...prev.filter(x => x !== id), id]);

    // Nếu chưa có tin nhắn trong state thì load lịch sử từ API
    if (!activeMessages[id]) {
      try {
        const data = await chatService.getMessages(id, 0, 20);
        // BE trả về Desc (mới nhất trước), FE cần Reverse để hiện đúng luồng thời gian
        const history = (data.content || data).slice().reverse();

        // Tìm tất cả senderId duy nhất trong lịch sử tin nhắn
        const uniqueSenderIds = [...new Set(history.map(m => m.senderId))];

        // Gọi lấy thông tin cho từng người (hàm fetchUserInfo đã có cache check bên trong)
        uniqueSenderIds.forEach(senderId => fetchUserInfo(senderId));

        setActiveMessages(prev => ({ ...prev, [id]: history }));
      } catch (err) {
        console.error('Load lịch sử tin nhắn thất bại:', err);
      }
    }
  };

  // 3. Xử lý gửi tin nhắn
  const handleSendMessage = async (id, text, files) => {
    try {
      // Gọi API gửi tin. Tin nhắn sẽ tự động hiện lên thông qua WebSocket callback ở trên.
      await chatService.sendMessage(id, text, files);
    } catch (err) {
      console.error('Gửi tin nhắn thất bại:', err);
    }
  };

  // 4. Các hàm quản lý cửa sổ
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
    setWindows(prev => ({ ...prev, [id]: { minimized: false } }));
    setOrder(prev => [...prev.filter(x => x !== id), id]);
  };

  const expandedIds = order.filter(id => windows[id] && !windows[id].minimized);
  const minimizedIds = order.filter(id => windows[id] && windows[id].minimized);

  return (
    <div className='z-0 rounded-xl bg-white p-4 shadow-lg'>
      <div className='flex justify-center p-4 text-3xl font-bold'>Chat</div>

      {/* Tìm kiếm */}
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

      {/* Danh sách hội thoại bên trái */}
      <div className='max-h-[500px] space-y-1 overflow-y-auto'>
        {conversations.map(conv => (
          <div
            key={conv.id}
            onClick={() => handleOpenChat(conv)}
            className='cursor-pointer rounded-lg transition-colors hover:bg-gray-50'
          >
            <Message
              avatar={conv.imageUrl}
              name={conv.name}
              message={conv.lastMessage?.message || 'Bắt đầu trò chuyện...'}
            />
          </div>
        ))}
      </div>

      {/* Các cửa sổ chat đang mở */}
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
                    senderName: userCache[m.senderId]?.name || 'Đang tải...',
                    senderAvatar:
                      userCache[m.senderId]?.avatar ||
                      userCache[m.senderId]?.imageUrl,
                    files:
                      m.files?.map(f => (typeof f === 'string' ? f : f.url)) ||
                      [],
                  })) || []
                }
                onSend={(id, text, files) => handleSendMessage(id, text, files)}
                onClose={() => handleCloseChat(id)}
                onMinimize={() => handleMinimizeChat(id)}
              />
            </div>
          );
        })}
      </div>

      {/* Các nút icon khi thu nhỏ */}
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
