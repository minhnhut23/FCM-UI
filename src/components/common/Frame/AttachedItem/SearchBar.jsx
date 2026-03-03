import { useEffect, useRef, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router';
import { clubService } from '../../../../services/clubService';
// Debounce function để chờ người dùng ngừng gõ trước khi gọi API
const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
};
export default function SearchBar() {
  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  // Hàm gọi API tìm kiếm
  const fetchSearchResults = async searchKeyword => {
    if (!searchKeyword || searchKeyword.length < 2) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      // Gọi API tìm kiếm
      const data = await clubService.searchClubs(searchKeyword);
      setResults(data);
      setIsDropdownOpen(true);
    } catch (error) {
      console.error('Error fetching search results:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Tạo phiên bản debounce của hàm fetchSearchResults (chờ 300ms)
  const debouncedFetchResults = useRef(
    debounce(fetchSearchResults, 300)
  ).current;
  const handleInputChange = e => {
    const newKeyword = e.target.value;
    setKeyword(newKeyword);

    // Gọi hàm debounce thay vì gọi API trực tiếp
    if (newKeyword.length >= 2) {
      debouncedFetchResults(newKeyword);
    } else {
      setResults([]);
      setIsDropdownOpen(false);
    }
  };

  // --- Click Outside Logic ---
  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const navigate = useNavigate();

  const handleResultClick = clubId => {
    navigate(`/club/${clubId}`);
    // Đóng dropdown sau khi chuyển hướng
    setIsDropdownOpen(false);
    setKeyword(''); // Reset keyword
    setResults([]); // Reset results
  };
  return (
    <div className='relative w-2/3 px-6' ref={dropdownRef}>
      <button
        type='button'
        className='tap:scale-95 absolute inset-y-0 right-2 flex items-center pr-10 hover:scale-105 hover:text-blue-600'
      >
        {isLoading ? (
          <div className='h-5 w-5 animate-spin rounded-full border-2 border-solid border-blue-500 border-t-transparent'></div> // Spinner
        ) : (
          <IoSearchOutline className='h-5 w-5 text-gray-500 hover:cursor-pointer' /> // Icon
        )}
      </button>
      <input
        type='text'
        name='keyword'
        placeholder='Search for clubs'
        value={keyword}
        onChange={handleInputChange}
        onFocus={() => {
          // Mở dropdown nếu đã có kết quả
          if (results.length > 0) setIsDropdownOpen(true);
        }}
        className='w-full rounded-full border border-gray-300 bg-white py-3 pr-10 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none'
      />
      {/* Results Dropdown */}
      {/* Chỉ hiển thị dropdown nếu có kết quả VÀ đang mở */}
      {isDropdownOpen && results.length > 0 && (
        <div className='absolute right-6 left-6 z-20 mt-2 rounded-lg border border-gray-200 bg-white shadow-xl'>
          <ul className='max-h-80 overflow-y-auto py-1'>
            <h4 className='border-b px-4 py-2 text-sm font-semibold text-gray-500'>
              CLB ({results.length})
            </h4>
            {results.map(club => (
              <li
                key={club.id}
                // 💡 SỬA LỖI: Gọi hàm điều hướng với ID của CLB
                onClick={() => handleResultClick(club.id)}
                className='flex cursor-pointer items-center p-3 transition hover:bg-gray-100'
              >
                <img
                  src={club.avatarUrl || 'https://i.pravatar.cc/40'}
                  alt={club.name}
                  className='mr-3 h-8 w-8 rounded-full object-cover'
                />
                <div>
                  <p className='font-medium text-gray-800'>{club.name}</p>
                  <p className='text-xs text-gray-500'>
                    {club.introduction.substring(0, 30)}...
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* No Results Message */}
      {isDropdownOpen &&
        !isLoading &&
        keyword.length >= 2 &&
        results.length === 0 && (
          <div className='absolute right-6 left-6 z-20 mt-2 rounded-lg border border-gray-200 bg-white p-4 text-center text-sm text-gray-500 shadow-xl'>
            No results found for &quot;{keyword}&quot;.
          </div>
        )}
    </div>
  );
}
