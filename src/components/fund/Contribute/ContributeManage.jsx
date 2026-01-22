import { useEffect, useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import { useParams } from 'react-router';
import { fundService } from '../../../services/fundService';
import PaginationComponent from '../../common/Frame/AttachedItem/PaginationComponent';
import RollbackButton from '../../common/Frame/AttachedItem/RollbackButton';

export default function ContributeManage() {
  const { id } = useParams();
  console.log('Club ID for ContributeManage:', id);
  const handleNotify = async () => {
    try {
      await fundService.notifyFund(id);
      alert('Đã gửi thông báo đóng quỹ đến các thành viên!');
    } catch (error) {
      console.error(error);
      alert('Gửi thông báo thất bại!');
    }
  };

  const [contributions, setContributions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  // state cho popup
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fundService.fetchMemberFundStatus(
          id,
          page - 1,
          pageSize
        );
        setContributions(data.content || []);
      } catch (err) {
        console.error('API error:', err);
      }
    };
    fetchData();
  }, [id, page]);

  const filteredContributions = contributions.filter(item => {
    const matchSearch =
      (item.userName &&
        item.userName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.code && item.code.toLowerCase().includes(searchTerm.toLowerCase()));

    if (filter === 'ALL') return matchSearch;
    if (filter === 'PAID') return item.isConfirm && matchSearch;
    if (filter === 'UNPAID') return !item.isConfirm && matchSearch;
    return matchSearch;
  });

  const totalPages = Math.ceil(filteredContributions.length / pageSize) || 1;
  const paginatedContributions = filteredContributions.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  // xử lý approve
  const handleApprove = async () => {
    try {
      await fundService.confirmFund(id, selectedMember.id); // 👈 gọi API approve
      alert(`Đã approve thành viên ${selectedMember.userName}`);
      setSelectedMember(null); // đóng popup
    } catch (err) {
      console.error(err);
      alert('Approve thất bại!');
    }
  };

  return (
    <div className='space-y-6 px-2'>
      <RollbackButton
        onClick={() => window.history.back()}
        label='Back to club'
      />
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-bold text-gray-800'>
          Fund Contribution Management
        </h1>
        <button
          onClick={handleNotify}
          className='rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
        >
          Notify
        </button>
      </div>
      {/* Thanh tìm kiếm + Bộ lọc */}
      <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div className='relative w-full md:w-1/2'>
          <input
            type='text'
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder='Search for members...'
            className='w-full rounded-full border border-gray-300 bg-white py-2 pr-10 pl-4 focus:ring-2 focus:ring-blue-500 focus:outline-none'
          />
          <IoSearchOutline className='absolute top-2.5 right-3 h-5 w-5 text-gray-500' />
        </div>

        <div className='flex gap-2'>
          {['ALL', 'PAID', 'UNPAID'].map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                filter === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type === 'ALL' ? 'All' : type === 'PAID' ? 'Paid' : 'Unpaid'}
            </button>
          ))}
        </div>
      </div>
      {/* Bảng danh sách */}
      <div className='rounded-t-md border border-gray-300'>
        <table className='w-full table-fixed'>
          <thead>
            <tr className='bg-gray-300 text-center text-sm font-semibold'>
              <th className='w-2/5 px-4 py-2'>Members</th>
              <th className='w-1/5 px-4 py-2'>Contribution amount</th>
              <th className='w-1/5 px-4 py-2'>Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedContributions.map(item => (
              <tr key={item.id} className='text-center text-sm'>
                <td className='px-4 py-2'>
                  <div className='flex flex-col items-start'>
                    <p className='font-medium break-words text-gray-800'>
                      {item.userName}
                    </p>
                    <span className='mt-1 text-xs text-gray-500 italic'>
                      {item.code}
                    </span>
                  </div>
                </td>
                <td
                  className={`px-4 py-2 font-semibold ${item.isConfirm ? 'text-green-600' : 'text-black'}`}
                >
                  {item.amount}₫
                </td>
                <td className='px-4 py-2'>
                  {item.isConfirm ? (
                    <div className='flex flex-col items-center text-xs font-semibold text-green-700'>
                      <span>Paid</span>
                      <span>
                        (
                        {new Date(item.confirmDate).toLocaleDateString(
                          'vi-VN',
                          {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                          }
                        )}
                        )
                      </span>
                    </div>
                  ) : (
                    <button
                      onClick={() => setSelectedMember(item)}
                      className='rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700'
                    >
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
      {/* ✅ Popup Approve */}
      {selectedMember && (
        <div className='bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center'>
          <div className='w-96 rounded-lg bg-white p-6 shadow-lg'>
            <h2 className='mb-4 text-lg font-bold text-gray-800'>
              Xác nhận Approve
            </h2>
            <p className='mb-6 text-gray-700'>
              Bạn có chắc muốn approve thành viên{' '}
              <span className='font-semibold'>{selectedMember.userName}</span>{' '}
              (Mã: {selectedMember.code}) với số tiền{' '}
              <span className='font-semibold text-blue-600'>
                {selectedMember.amount}₫
              </span>
              ?
            </p>
            <div className='flex justify-end gap-3'>
              <button
                onClick={() => setSelectedMember(null)}
                className='rounded-full bg-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-400 hover:text-white'
              >
                Cancel
              </button>
              <button
                onClick={handleApprove}
                className='rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700'
              >
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
