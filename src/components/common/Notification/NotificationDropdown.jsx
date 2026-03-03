// components/NotificationDropdown.jsx
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { notificationService } from '../../../services/notificationService';
import {
  connectNotificationWS,
  disconnectNotificationWS,
} from '../../../services/websocket/notificationWS';
import NotificationButton from './NotificationButton';

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const toggleDropdown = () => setIsOpen(prev => !prev);

  // Kết nối WS và Fetch dữ liệu ban đầu khi load trang
  useEffect(() => {
    // Lấy 10 thông báo mới nhất ngay khi vào trang để hiện badge
    notificationService
      .getNotifications(0, 10)
      .then(data => setNotifications(data.content ?? data))
      .catch(console.error);

    // Kết nối Real-time
    connectNotificationWS(newNoti => {
      setNotifications(prev => [newNoti, ...prev]);
    });

    return () => disconnectNotificationWS();
  }, []);

  // Load lại khi mở dropdown (Nếu muốn cập nhật danh sách mới nhất)
  useEffect(() => {
    if (!isOpen) return;
    notificationService
      .getNotifications(0, 10)
      .then(data => setNotifications(data.content ?? data))
      .catch(console.error);
  }, [isOpen]);

  // Click outside
  useEffect(() => {
    const handleClickOutside = e => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigate = useNavigate();

  const handleClickNotification = async note => {
    // 1. mark as read
    if (!note.isRead) {
      await notificationService.readNotification(note.notiId);
    }

    // 2. update state
    setNotifications(prev =>
      prev.map(n => (n.notiId === note.notiId ? { ...n, isRead: true } : n))
    );

    // 3. redirect nếu có
    if (note.redirectURL) {
      navigate(note.redirectURL);
    }

    // 4. đóng dropdown
    setIsOpen(false);
  };

  return (
    <div className='relative items-center' ref={dropdownRef}>
      <NotificationButton onClick={toggleDropdown} unreadCount={unreadCount} />
      {isOpen && (
        <div className='absolute right-0 z-50 mt-2 w-80 rounded-md border border-gray-100 bg-stone-50 shadow-lg'>
          <div className='flex justify-center rounded-t-md border-b border-gray-100 bg-gray-50 py-2 font-semibold text-orange-500'>
            Notifications {unreadCount > 0 && `(${unreadCount})`}
          </div>

          <ul className='max-h-64 overflow-y-auto rounded-b-md'>
            {notifications.length === 0 && (
              <li className='px-4 py-3 text-center text-sm text-gray-400'>
                No notifications
              </li>
            )}

            {notifications.map(note => (
              <li
                key={note.notiId}
                onClick={() => handleClickNotification(note)}
                className={`cursor-pointer px-4 py-2 text-sm transition ${note.isRead ? 'text-gray-400' : 'text-gray-700'} hover:bg-stone-100`}
              >
                <div className='font-medium'>{note.title}</div>
                <div className='text-xs text-gray-400'>
                  {new Date(note.sendDate).toLocaleString()}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
