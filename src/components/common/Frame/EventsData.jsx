import { Plus } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import PaginationComponent from './AttachedItem/PaginationComponent';

export default function EventsData({ fetchApiFunction, ItemComponent }) {
  const [dataList, setDataList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const { id } = useParams(); // Nếu id này là clubId, hãy truyền nó vào params của API
  const size = 10;

  const handlePageChange = newPage => {
    setPage(newPage - 1);
  };

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      // SỬA TẠI ĐÂY: Truyền đúng Object tham số mà getEvents yêu cầu
      const response = await fetchApiFunction({
        page: page,
        size: size,
        // Nếu API cần clubId, bạn có thể thêm vào đây tùy backend xử lý
      });

      setDataList(response || []);
      // SỬA TẠI ĐÂY: Cập nhật tổng số trang
      setTotalPages(response.totalPages || 1);
    } catch (error) {
      console.error('❌ Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
    // SỬA TẠI ĐÂY: Thêm page vào dependencies để hàm update khi sang trang mới
  }, [fetchApiFunction, page, size]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  return (
    <div className='p-1'>
      <div className='mb-6 flex flex-col pb-4 sm:flex-row sm:items-center sm:justify-between'>
        {/* 1. Nút + New Club (CTA nổi bật) */}
        <Link
          to='/form/createevt'
          className='mb-4 inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-blue-700 hover:shadow-lg sm:mb-0'
        >
          <Plus className='mr-1 h-4 w-4' />
          New Event
        </Link>
      </div>
      {/* Loading State */}
      {isLoading && (
        <div className='py-12 text-center text-lg font-medium text-gray-500'>
          Loading data...
        </div>
      )}

      {/* No Data State */}
      {dataList.length === 0 && page === 0 ? (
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
