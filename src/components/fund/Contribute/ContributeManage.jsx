// ContributeManage.jsx
import { useState } from 'react';
import { IoSearchOutline } from 'react-icons/io5';
import PaginationComponent from '../../common/Frame/AttachedItem/PaginationComponent';
import RollbackButton from '../../common/Frame/AttachedItem/RollbackButton';

export default function ContributeManage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(10);

  // Mock data để hiển thị giao diện
  const contributions = [
    {
      id: 1,
      name: 'Nguyen Thi Thanh Huong Nhung',
      memberId: 'CE0000000',
      amount: 50000,
      status: 'PAID',
    },
    {
      id: 2,
      name: 'Tên sinh viên',
      memberId: 'CE0000001',
      amount: 50000,
      status: 'PENDING',
    },
    {
      id: 3,
      name: 'Tên sinh viên',
      memberId: 'CE0000002',
      amount: 50000,
      status: 'PENDING',
    },
    {
      id: 4,
      name: 'Tên sinh viên',
      memberId: 'CE0000003',
      amount: 50000,
      status: 'PENDING',
    },
    {
      id: 5,
      name: 'Tên sinh viên',
      memberId: 'CE0000004',
      amount: 50000,
      status: 'PENDING',
    },
  ];

  return (
    <div className='space-y-6 px-2'>
      <RollbackButton
        onClick={() => window.history.back()}
        label='Back to club'
      />
      <h1 className='text-2xl font-bold text-gray-800'>
        Fund Contribution Management
      </h1>

      {/* Thanh tìm kiếm + Bộ lọc */}
      <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        {/* Ô tìm kiếm */}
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

        {/* Bộ lọc trạng thái */}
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

      {/* Bảng danh sách đóng góp */}
      <div className='overflow-x-auto rounded-md border border-gray-300'>
        <table className='w-full table-fixed'>
          <thead>
            <tr className='bg-gray-200 text-center text-sm font-semibold'>
              <th className='w-2/5 px-4 py-2'>Thành viên</th>
              <th className='w-1/5 px-4 py-2'>Số tiền đóng</th>
              <th className='w-1/5 px-4 py-2'>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {contributions.map(item => (
              <tr key={item.id} className='text-center text-sm'>
                <td className='px-4 py-2'>
                  <span className='font-medium'>{item.name}</span>
                  <div className='text-xs text-gray-500'>{item.memberId}</div>
                </td>
                <td className='px-4 py-2 font-semibold text-green-600'>
                  +{item.amount.toLocaleString('vi-VN')}₫
                </td>
                <td className='px-4 py-2'>
                  <span
                    className={`rounded px-2 py-1 text-xs font-semibold ${
                      item.status === 'PAID'
                        ? 'text-green-700'
                        : 'text-yellow-700'
                    }`}
                  >
                    {item.status === 'PAID' ? 'Paid' : 'Unpaid'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phân trang */}
      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
