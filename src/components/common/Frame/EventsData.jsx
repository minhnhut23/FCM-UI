import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import PaginationComponent from './AttachedItem/PaginationComponent';

export default function EventsData({ fetchApiFunction, ItemComponent }) {
  // === STATE DATA VÀ LOADING ===
  const [dataList, setDataList] = useState([]); // Đổi tên state từ events sang dataList
  const [isLoading, setIsLoading] = useState(false);
  // === STATE PHÂN TRANG ===
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const { id } = useParams();
  const size = 10;
  const handlePageChange = newPage => {
    // newPage là 1-indexed, setPage là 0-indexed
    setPage(newPage - 1);
  };

  // --- HÀM TẢI DỮ LIỆU (Chạy 1 lần duy nhất) ---
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      // Gọi API (không cần truyền params phân trang)
      const response = await fetchApiFunction(id);

      // Theo service của bạn: response trả về { content: [...] }
      setDataList(response.content || []);
    } catch (error) {
      console.error('❌ Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchApiFunction]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className='p-1'>
      {/* Loading State */}
      {isLoading && (
        <div className='py-12 text-center text-lg font-medium text-gray-500'>
          Loading data...
        </div>
      )}
      {/* No Data State */}
      {!isLoading && dataList.length === 0 && page === 0 ? (
        <div className='py-12 text-center text-lg font-medium text-gray-500'>
          No data found.
        </div>
      ) : (
        <>
          {/* Danh sách dữ liệu */}
          <div className='overflow-y-auto'>
            {(dataList || []).map(item => (
              // SỬ DỤNG ItemComponent ĐƯỢC TRUYỀN VÀO
              <ItemComponent key={item.id} item={item} />
            ))}
          </div>
          {/* Pagination */}
          <PaginationComponent
            page={page + 1}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}
