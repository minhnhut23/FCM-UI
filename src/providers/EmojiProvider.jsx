// src/providers/EmojiProvider.jsx
import { createContext, useContext, useEffect, useState } from 'react';
import { postService } from '../services/postService';

const EmojiContext = createContext([]);

export const EmojiProvider = ({ children }) => {
  const [allEmojis, setAllEmojis] = useState([]);

  useEffect(() => {
    const fetchEmojis = async () => {
      try {
        const response = await postService.getAllEmojis();
        let data = response?.data || response;

        // BỔ SUNG: Nếu data là chuỗi, hãy parse nó sang JSON
        if (typeof data === 'string') {
          try {
            data = JSON.parse(data);
          } catch (e) {
            console.error('Không thể parse JSON emoji:', e);
          }
        }

        if (Array.isArray(data)) {
          setAllEmojis(data);
          console.log('✅ Emoji đã nạp thành công:', data);
        } else {
          console.error('❌ Vẫn không phải mảng sau khi xử lý:', data);
        }
      } catch (error) {
        console.error('🔥 Lỗi gọi API:', error);
      }
    };
    fetchEmojis();
  }, []);

  return (
    <EmojiContext.Provider value={allEmojis}>{children}</EmojiContext.Provider>
  );
};

export const useEmojis = () => useContext(EmojiContext);
