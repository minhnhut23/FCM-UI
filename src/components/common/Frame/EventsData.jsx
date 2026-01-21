import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { useAuth } from '../../../hooks/useAuth'; // Import hook useAuth của bạn
import PaginationComponent from './AttachedItem/PaginationComponent';

export default function EventsData({ fetchApiFunction, ItemComponent }) {
  const [dataList, setDataList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const { id } = useParams();
  const size = 10;

  // Lấy thông tin role từ useAuth
  const { isAdmin } = useAuth();

  const handlePageChange = newPage => {
    setPage(newPage - 1);
  };

  const fetchData = useCallback(async () => {
    if (!fetchApiFunction) return;

    setIsLoading(true);
    try {
      const response = await fetchApiFunction({
        id: id,
        page: page,
        size: size,
      });

      let content = response?.content || [];

      // LOGIC KIỂM TRA ROLE:
      // Nếu không phải Admin, chỉ giữ lại các sự kiện có trạng thái PENDING
      if (!isAdmin) {
        content = content.filter(event => event.status === 'ACTIVE');
      }

      setDataList(content);
      setTotalPages(response?.totalPages || 1);
    } catch (error) {
      console.error('❌ Error fetching data:', error);
      setDataList([]);
    } finally {
      setIsLoading(false);
    }
  }, [fetchApiFunction, page, size, id, isAdmin]); // Thêm isAdmin vào dependency

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className='mt-5 p-1'>
      {isLoading && (
        <div className='py-12 text-center text-lg font-medium text-gray-500'>
          <div className='animate-pulse'>Loading data...</div>
        </div>
      )}

      {!isLoading && dataList.length === 0 ? (
        <div className='py-12 text-center text-lg font-medium text-gray-500'>
          No data found.
        </div>
      ) : (
        <>
          <div className='overflow-y-auto'>
            {dataList.map(item => (
              <ItemComponent key={item.id} item={item} />
            ))}
          </div>

          {/* Chỉ hiện phân trang nếu có nhiều trang và không bị lọc hết dữ liệu */}
          {totalPages > 1 && dataList.length > 0 && (
            <PaginationComponent
              page={page + 1}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}
