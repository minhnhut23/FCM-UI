import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import PaginationComponent from './AttachedItem/PaginationComponent';

export default function EventsData({ fetchApiFunction, ItemComponent }) {
  const [dataList, setDataList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const { id } = useParams();
  const size = 10;

  const handlePageChange = newPage => {
    setPage(newPage - 1);
  };

  const fetchData = useCallback(async () => {
    if (!fetchApiFunction) return;

    setIsLoading(true);
    try {
      // Dùng hàm truyền từ props thay vì gọi cứng service
      const response = await fetchApiFunction({
        id: id,
        page: page,
        size: size,
      });

      // Kiểm tra dữ liệu trả về theo cấu trúc Spring Pageable
      const content = response?.content || [];
      setDataList(content);
      setTotalPages(response?.totalPages || 1);
    } catch (error) {
      console.error('❌ Error fetching data:', error);
      setDataList([]);
    } finally {
      setIsLoading(false);
    }
  }, [fetchApiFunction, page, size, id]);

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

          {totalPages > 1 && (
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
