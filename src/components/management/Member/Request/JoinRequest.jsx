import { useCallback, useEffect, useState } from 'react';
import { clubService } from '../../../../services/clubService';
import RequestItem from './RequestItem';

export default function JoinRequest({ clubId }) {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  // fetch API chính, sử dụng useCallback để tránh re-render không cần thiết
  const fetchRequests = useCallback(async () => {
    if (!clubId) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await clubService.fetchJoinRequests(clubId);
      setRequests(data);
    } catch (err) {
      console.error('Lỗi khi lấy yêu cầu tham gia:', err);
      setError('Không thể tải danh sách yêu cầu.');
    } finally {
      setIsLoading(false);
    }
  }, [clubId]);

  // Gọi API khi component mount hoặc clubId thay đổi. xử lý side effect
  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);
  // Hàm này sẽ được gọi khi accept/reject thành công
  const handleActionSuccess = requestId => {
    setRequests(requests.filter(req => req.id !== requestId));
  };
  return (
    <div className='rounded-xl'>
      {requests.length > 0 ? (
        requests.map(req => (
          <RequestItem
            key={req.id}
            request={req}
            clubId={clubId}
            onActionSuccess={handleActionSuccess}
          />
        ))
      ) : (
        <div className='p-4 text-center text-gray-500'>
          Không có yêu cầu tham gia nào.
        </div>
      )}
    </div>
  );
}
