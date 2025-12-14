// EventListContainer.jsx (Hoặc giữ nguyên tên Event.jsx)

import { useCallback, useEffect, useState } from 'react';
import PaginationComponent from '../../../components/common/Frame/PaginationComponent';

// THAY ĐỔI: Component nhận 2 props:
// 1. fetchApiFunction: Hàm API để gọi dữ liệu (ví dụ: eventService.getEvents, postService.getPosts)
// 2. ItemComponent: Component để render từng mục (ví dụ: ListEvent, LandingPost)

export default function EventListContainer({
  fetchApiFunction,
  ItemComponent,
}) {
  // === STATE DATA VÀ LOADING ===
  const [dataList, setDataList] = useState([]); // Đổi tên state từ events sang dataList
  const [isLoading, setIsLoading] = useState(false);
  // === STATE PHÂN TRANG ===
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const size = 10;

  // --- HÀM TẢI DỮ LIỆU ---

  // Thay thế eventService.getEvents bằng fetchApiFunction
  const fetchData = useCallback(
    async currentPage => {
      setIsLoading(true);
      try {
        // Gọi hàm API được truyền vào
        const response = await fetchApiFunction({
          page: currentPage,
          size: size,
          sortBy: 'startDate', // Có thể làm linh hoạt hơn bằng cách truyền prop sortBy
          direction: 'desc',
        });

        setDataList(response.content);
        setTotalPages(response.totalPages);
        console.log(`Loaded page ${currentPage} of data.`);
      } catch (error) {
        console.error('❌ Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    },
    [fetchApiFunction]
  ); // BẮT BUỘC: Thêm fetchApiFunction vào dependency array

  // --- EFFECT: Gọi API khi component mount và khi page thay đổi ---

  useEffect(() => {
    fetchData(page);
    // window.scrollTo(0, 0); // Giữ nguyên nếu cần
  }, [page, fetchData]);

  // --- Xử lý sự kiện chuyển trang ---

  const handlePageChange = newPage => {
    setPage(newPage - 1);
  };

  return (
    <div className='p-1'>
      {/* Loading State */}
      {isLoading && (
        <div className='py-12 text-center text-lg font-medium text-gray-500'>
          Đang tải dữ liệu...
        </div>
      )}
      {/* No Data State */}
      {!isLoading && dataList.length === 0 && page === 0 ? (
        <div className='py-12 text-center text-lg font-medium text-gray-500'>
          Không tìm thấy dữ liệu nào.
        </div>
      ) : (
        <>
          {/* Danh sách dữ liệu */}
          <div style={{ maxHeight: 'calc(100vh - 200px)' }}>
            {(dataList || []).map(item => (
              // SỬ DỤNG ItemComponent ĐƯỢC TRUYỀN VÀO
              <ItemComponent key={item.id} item={item} />
            ))}
          </div>
          {/* Pagination */}
          <div className='mt-6 flex justify-center'>
            <PaginationComponent
              page={page + 1}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </>
      )}
    </div>
  );
}
