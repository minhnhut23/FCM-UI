import { useCallback, useEffect, useState } from 'react';
import { IoAlertCircleOutline } from 'react-icons/io5';
import ManagementFrame from '../../../../components/management/Club/ManagementFrame';
import ListEvent from '../../../../components/management/Event/ListEvent';
import { eventService } from '../../../../services/eventService';
// Dựa trên các status bạn cung cấp: PENDING, ACTIVE, REJECTED, ENDED
const STATUS_MAP = {
  All: null, // Lấy tất cả (null hoặc backend xử lý)
  Pending: 'PENDING',
  'On Going': 'ACTIVE',
  Ended: 'ENDED',
  Rejected: 'REJECTED',
};

const TABS = Object.keys(STATUS_MAP); // ['All', 'Chờ duyệt', 'Đang diễn ra', 'Đã kết thúc', 'Bị từ chối']

const initialPaginationState = {
  page: 0,
  size: 10,
  totalPages: 1,
  totalElements: 0,
};
export default function EventManage() {
  const [activeTab, setActiveTab] = useState('All');
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState(initialPaginationState);
  const currentPage = pagination.page;
  // --- HÀM TẢI DỮ LIỆU SỰ KIỆN ---
  const fetchEvents = useCallback(
    async (tabKey, pageNumber = 0) => {
      setIsLoading(true);
      setError(null);

      // ❌ KHÔNG XÓA setEvents([]) ở đây nếu bạn muốn tránh flicker khi chuyển trang
      if (pageNumber === 0) {
        setEvents([]); // Xóa dữ liệu cũ khi chuyển tab/trở về trang 1
      }

      try {
        // Ánh xạ tabKey (Frontend) sang giá trị Status (Backend)
        const status = STATUS_MAP[tabKey];

        const response = await eventService.getEvents({
          page: pageNumber, // Truyền số trang hiện tại
          size: pagination.size,
          status: status,
        });
        let content = response.content || [];

        // 🔥 Lọc lại theo tab (cứu UI dù backend lỗi)
        if (status) {
          content = content.filter(ev => ev.status === status);
        }
        // ✅ Lấy danh sách sự kiện từ trường 'content'
        setEvents(content || []);
        console.error('List events (Status being fetched):', status);
        // ✅ Lấy thông tin phân trang
        setPagination({
          page: response.number, // Số trang hiện tại
          size: response.size, // Kích thước trang
          totalPages: response.totalPages, // Tổng số trang
          totalElements: response.totalElements, // Tổng số phần tử
        });
      } catch (err) {
        console.error('Error fetching events:', err);
        setError('Không thể tải danh sách sự kiện. Vui lòng thử lại.');
      } finally {
        setIsLoading(false);
      }
    },
    [pagination.size]
  );
  // --- EFFECT: Gọi API khi Tab thay đổi (Trở về trang 0) ---
  useEffect(() => {
    // Luôn gọi API khi tab thay đổi, và reset về trang 0
    fetchEvents(activeTab, 0);
  }, [activeTab]);

  // --- HÀM XỬ LÝ CHUYỂN TRANG ---
  const handlePageChange = newPage => {
    // Gọi API với tab hiện tại và số trang mới
    fetchEvents(activeTab, newPage);
  };

  // Hàm render list sự kiện cho tab hiện tại
  const renderEventList = () => {
    if (isLoading) {
      return (
        <p className='py-8 text-center text-gray-500'>Đang tải sự kiện...</p>
      );
    }

    if (error) {
      return (
        <div className='flex items-center justify-center py-8 text-red-600'>
          <IoAlertCircleOutline className='mr-2 h-5 w-5' />
          <span>{error}</span>
        </div>
      );
    }

    if (events.length === 0) {
      return (
        <p className='py-8 text-center text-gray-500'>
          Không có sự kiện nào trong danh mục này.
        </p>
      );
    }

    return (
      <div style={{ maxHeight: 'calc(100vh - 300px)' }}>
        {events.map(event => (
          <ListEvent key={event.id} event={event} />
        ))}
      </div>
    );
  };

  // 💡 TODO: Tạo component Pagination để dùng các state pagination và handlePageChange

  return (
    <ManagementFrame
      title='Event Management'
      placeholder='Tìm kiếm sự kiện'
      extraButton=''
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {renderEventList()}

      {/* 💡 Ví dụ về hiển thị thông tin phân trang: */}
      {pagination.totalPages > 1 && (
        <div className='mt-4 flex justify-center space-x-2'>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 0}
            className='rounded-md border bg-gray-100 px-3 py-1 disabled:opacity-50'
          >
            Trang trước
          </button>
          <span className='px-3 py-1'>
            Trang {currentPage + 1} / {pagination.totalPages}
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === pagination.totalPages - 1}
            className='rounded-md border bg-gray-100 px-3 py-1 disabled:opacity-50'
          >
            Trang sau
          </button>
        </div>
      )}
    </ManagementFrame>
  );
}
