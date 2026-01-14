import { useCallback, useEffect, useState } from 'react';
import { clubService } from '../../../../services/clubService';
import RequestItem from './RequestItem';

export default function RequestList({ clubId, type }) {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRequests = useCallback(async () => {
    if (!clubId) return;
    setRequests([]);
    setIsLoading(true);
    try {
      // Gọi API tương ứng dựa trên type: JOIN hoặc LEAVE (OUT)
      const data =
        type === 'JOIN'
          ? await clubService.fetchJoinRequests(clubId)
          : await clubService.fetchOutRequests(clubId); // Giả sử bạn có API này

      setRequests(data);
    } catch (err) {
      console.error('Error fetching requests:', err);
    } finally {
      setIsLoading(false);
    }
  }, [clubId, type]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleActionSuccess = requestId => {
    setRequests(prev => prev.filter(req => req.id !== requestId));
  };

  if (isLoading)
    return (
      <div className='animate-pulse p-10 text-center'>Đang tải yêu cầu...</div>
    );

  return (
    <div className='rounded-xl'>
      {requests.length > 0 ? (
        requests.map(req => (
          <RequestItem
            key={req.id}
            request={req}
            clubId={clubId}
            onActionSuccess={handleActionSuccess}
            isOutRequest={type === 'LEAVE'} // Truyền cờ để hiển thị nút lý do
          />
        ))
      ) : (
        <div className='p-4 text-center text-gray-400 italic'>
          Không có yêu cầu nào hiện tại.
        </div>
      )}
    </div>
  );
}
