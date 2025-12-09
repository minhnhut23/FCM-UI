import { useCallback, useEffect, useState } from 'react';
import PaginationComponent from '../../../components/common/Frame/PaginationComponent';
import ListEvent from '../../../components/management/Event/ListEvent';
import { eventService } from '../../../services/eventService';

export default function Event() {
  // === STATE DATA VÀ LOADING ===
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false); // === STATE PHÂN TRANG (Dựa trên API backend) ===
  const [page, setPage] = useState(0); // API backend dùng 0-based index
  const [totalPages, setTotalPages] = useState(1);
  const size = 10; // Kích thước cố định theo API default
  // --- HÀM TẢI DỮ LIỆU ---

  const fetchEvents = useCallback(async currentPage => {
    setIsLoading(true);
    try {
      const response = await eventService.getEvents({
        page: currentPage,
        size: size,
        sortBy: 'startDate',
        direction: 'desc',
      }); // Cập nhật state từ Response của Spring Page

      setEvents(response.content);
      setTotalPages(response.totalPages);
      console.log(`Loaded page ${currentPage} of events.`);
    } catch (error) {
      console.error('❌ Error fetching events:', error); // Có thể thêm alert ở đây
    } finally {
      setIsLoading(false);
    }
  }, []); // --- EFFECT: Gọi API khi component mount và khi page thay đổi ---

  useEffect(() => {
    fetchEvents(page); // Luôn cuộn lên đầu trang khi chuyển trang
    // window.scrollTo(0, 0);
  }, [page, fetchEvents]); // --- Xử lý sự kiện chuyển trang ---
  // Hàm này nhận page index (1-based) từ PaginationComponent và chuyển thành 0-based cho API

  const handlePageChange = newPage => {
    // newPage là 1-based, API là 0-based
    setPage(newPage - 1);
  };
  return (
    <div className='p-4'>
      <h1 className='mb-4 text-2xl font-semibold'>Event List</h1>
      {/* Loading State */}
      {isLoading && (
        <div className='py-12 text-center text-lg font-medium text-gray-500'>
          Đang tải sự kiện...
        </div>
      )}
      {/* No Data State */}
      {!isLoading && events.length === 0 && page === 0 ? (
        <div className='py-12 text-center text-lg font-medium text-gray-500'>
          Không tìm thấy sự kiện nào.
        </div>
      ) : (
        <>
          {/* Danh sách sự kiện */}
          <div style={{ maxHeight: 'calc(100vh - 200px)' }}>
            {(events || []).map(event => (
              <ListEvent key={event.id} event={event} />
            ))}
          </div>
          {/* Pagination */}
          <div className='mt-6 flex justify-center'>
            <PaginationComponent
              page={page + 1} // Truyền 1-based index cho Pagination Component
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </>
      )}
    </div>
  );
}
