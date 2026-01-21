import { useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import PaginationComponent from '../../common/Frame/AttachedItem/PaginationComponent';
import RollbackButton from '../../common/Frame/AttachedItem/RollbackButton';

export default function ContributeManage() {
  // Mock data để test UI
  const mockContributions = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `Member ${i + 1}`,
    memberId: `M${i + 1}`,
    amount: Math.floor(Math.random() * 1000000),
    status: i % 2 === 0 ? 'PAID' : 'UNPAID',
    paidAt: new Date().toISOString(),
  }));

  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [page, setPage] = useState(1);

  // 👇 chỉ 6 dòng mỗi trang
  const pageSize = 6;
  const totalPages = Math.ceil(mockContributions.length / pageSize);

  // Filter + search
  const filteredContributions = mockContributions.filter(item => {
    const matchSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.memberId.toLowerCase().includes(searchTerm.toLowerCase());

    if (filter === 'ALL') return matchSearch;
    if (filter === 'PAID') return item.status === 'PAID' && matchSearch;
    if (filter === 'UNPAID') return item.status !== 'PAID' && matchSearch;
    return matchSearch;
  });

  // Pagination slice
  const paginatedContributions = filteredContributions.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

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
        <button className='rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'>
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
                      {item.name}
                    </p>
                    <span className='mt-1 text-xs text-gray-500 italic'>
                      {item.memberId}
                    </span>
                  </div>
                </td>
                <td
                  className={`px-4 py-2 font-semibold ${
                    item.status === 'PAID' ? 'text-green-600' : 'text-black'
                  }`}
                >
                  {item.status === 'PAID'
                    ? `+${item.amount.toLocaleString('vi-VN')}₫`
                    : `${item.amount.toLocaleString('vi-VN')}₫`}
                </td>
                <td className='px-4 py-2'>
                  {item.status === 'PAID' ? (
                    <div className='flex flex-col items-center text-xs font-semibold text-green-700'>
                      <span>Paid</span>
                      <span>
                        (
                        {new Date(item.paidAt).toLocaleDateString('vi-VN', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                        })}
                        )
                      </span>
                    </div>
                  ) : (
                    <button
                      onClick={() => alert(`Approve member ${item.id}`)}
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
    </div>
  );
}
