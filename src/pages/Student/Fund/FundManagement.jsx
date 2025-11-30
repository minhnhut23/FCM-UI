import { ArrowLeft, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';

// Mock data - sau này thay bằng API
const mockMembers = [
  {
    id: 1,
    name: 'Nguyen Thi Thanh Huong Nhung',
    studentId: 'CE000000',
    amount: '+50. 000đ',
    status: 'paid',
    paidDate: '12/01/2007',
  },
  {
    id: 2,
    name: 'Tên sinh viên',
    studentId: 'CE000000',
    amount: '50.000đ',
    status: 'pending',
  },
  {
    id: 3,
    name: 'Tên sinh viên',
    studentId: 'CE000000',
    amount: '50.000đ',
    status: 'pending',
  },
  {
    id: 4,
    name: 'Tên sinh viên',
    studentId: 'CE000000',
    amount: '50.000đ',
    status: 'pending',
  },
  {
    id: 5,
    name: 'Tên sinh viên',
    studentId: 'CE000000',
    amount: '50.000đ',
    status: 'pending',
  },
];

// Filter tabs
const FILTERS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'paid', label: 'Đã đóng' },
  { key: 'pending', label: 'Chưa đóng' },
];

export default function FundManagement() {
  const navigate = useNavigate();
  const { clubId } = useParams();

  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  // Filter members
  const filteredMembers = mockMembers.filter(member => {
    const matchSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.studentId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchFilter =
      activeFilter === 'all' || member.status === activeFilter;

    return matchSearch && matchFilter;
  });

  const handleApprove = memberId => {
    // TODO: Gọi API fundService. confirmFund
    console.log('Approve member:', memberId);
  };

  const handleBack = () => {
    navigate(-1);
  };

  // Pagination logic
  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '... ', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(
          1,
          '...',
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(
          1,
          '...',
          currentPage - 1,
          currentPage,
          currentPage + 1,
          '...',
          totalPages
        );
      }
    }
    return pages;
  };

  return (
    <div className='p-4 sm:p-6'>
      {/* Back button */}
      <button
        onClick={handleBack}
        className='mb-4 flex items-center gap-1 text-sm text-blue-600 hover:underline'
      >
        <ArrowLeft size={16} />
        <span>Back to Fund management</span>
      </button>

      {/* Title */}
      <h1 className='mb-6 text-xl font-semibold text-gray-800'>
        Quản lý dòng tiền quỹ &lt;Tên CLB&gt;
      </h1>

      {/* Search & Filter */}
      <div className='mb-4 space-y-3'>
        {/* Search Input */}
        <div className='relative max-w-md'>
          <Search
            size={18}
            className='absolute top-1/2 left-3 -translate-y-1/2 text-gray-400'
          />
          <input
            type='text'
            placeholder='Tìm thành viên'
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className='w-full rounded-full bg-gray-100 py-2 pr-4 pl-10 text-sm outline-none focus:ring-2 focus:ring-blue-300'
          />
        </div>

        {/* Filter Tabs */}
        <div className='flex gap-2'>
          {FILTERS.map(filter => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`py-1. 5 rounded-full border px-4 text-sm transition-colors ${
                activeFilter === filter.key
                  ? 'border-gray-800 bg-gray-800 text-white'
                  : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className='overflow-x-auto rounded-lg border border-gray-200'>
        <table className='w-full min-w-[500px]'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='px-4 py-3 text-left text-sm font-semibold text-gray-700'>
                Thành viên
              </th>
              <th className='px-4 py-3 text-left text-sm font-semibold text-gray-700'>
                Số tiền đóng
              </th>
              <th className='px-4 py-3 text-left text-sm font-semibold text-gray-700'>
                Trạng thái
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-200'>
            {filteredMembers.map(member => (
              <tr key={member.id} className='hover:bg-gray-50'>
                {/* Member Info */}
                <td className='px-4 py-3'>
                  <div>
                    <p className='text-sm font-medium text-gray-800'>
                      {member.name}
                    </p>
                    <p className='text-xs text-gray-500'>{member.studentId}</p>
                  </div>
                </td>

                {/* Amount */}
                <td className='px-4 py-3'>
                  <span
                    className={`text-sm font-medium ${
                      member.status === 'paid'
                        ? 'text-green-600'
                        : 'text-gray-700'
                    }`}
                  >
                    {member.amount}
                  </span>
                </td>

                {/* Status */}
                <td className='px-4 py-3'>
                  {member.status === 'paid' ? (
                    <div>
                      <span className='text-sm text-green-600'>Đã đóng</span>
                      <p className='text-xs text-gray-400'>{member.paidDate}</p>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleApprove(member.id)}
                      className='rounded bg-orange-500 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-orange-600'
                    >
                      Duyệt
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className='mt-4 flex items-center justify-center gap-1'>
        {/* Prev Button */}
        <button
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className='p-1. 5 rounded text-gray-500 hover:bg-gray-100 disabled:opacity-40'
        >
          <ChevronLeft size={18} />
        </button>

        {/* Page Numbers */}
        {getPageNumbers().map((page, index) =>
          page === '...' ? (
            <span key={index} className='px-2 text-gray-400'>
              ...
            </span>
          ) : (
            <button
              key={index}
              onClick={() => setCurrentPage(Number(page))}
              className={`h-8 w-8 rounded text-sm transition-colors ${
                currentPage === page
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {page}
            </button>
          )
        )}

        {/* Next Button */}
        <button
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className='rounded p-1.5 text-gray-500 hover:bg-gray-100 disabled:opacity-40'
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
