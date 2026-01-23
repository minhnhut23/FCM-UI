import { useCallback, useEffect, useMemo, useState } from 'react';
import { FaInfoCircle } from 'react-icons/fa';
import { IoSearchOutline } from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router';
import Swal from 'sweetalert2';
import { fundService } from '../../../services/fundService';
import PaginationComponent from '../../common/Frame/AttachedItem/PaginationComponent';
import RollbackButton from '../../common/Frame/AttachedItem/RollbackButton';

const getCurrentSemester = () => {
  const month = new Date().getMonth() + 1;
  if (month >= 1 && month <= 4) return 'Spring';
  if (month <= 8) return 'Summer';
  return 'Fall';
};

const SEMESTERS = ['Spring', 'Summer', 'Fall'];

export default function ContributeManage() {
  const { id } = useParams();
  const [contributions, setContributions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const currentYear = new Date().getFullYear();
  const yearOptions = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => currentYear - 3 + i);
  }, [currentYear]);

  const [semester, setSemester] = useState(getCurrentSemester());
  const [year, setYear] = useState(currentYear);
  const [error, setError] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const navigate = useNavigate();

  const fetchData = useCallback(async () => {
    setError(null);
    try {
      const data = await fundService.fetchMemberFundStatus(
        id,
        page - 1,
        pageSize,
        semester,
        year
      );
      setContributions(data.content || []);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        'Current semester fund has not been announced.';
      setError(errorMessage);
      setContributions([]);
    }
  }, [id, page, semester, year]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    setPage(1);
  }, [semester, year, filter, searchTerm]);

  const handleNotify = async () => {
    try {
      await fundService.notifyFund(id);
      Swal.fire({
        title: 'Success!',
        text: 'Notification sent successfully!',
        icon: 'success',
        confirmButtonColor: '#3b82f6',
      });
      fetchData();
    } catch (err) {
      const message = err.response?.data?.message;

      // Kiểm tra nếu là lỗi thiếu thông tin ngân hàng
      if (message && message.includes('bank info')) {
        Swal.fire({
          title: 'Bank Info Required',
          text: message,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Update Now',
          cancelButtonText: 'Later',
          confirmButtonColor: '#3b82f6', // Màu blue-600 đồng bộ với UI
          cancelButtonColor: '#ef4444', // Màu đỏ
        }).then(result => {
          if (result.isConfirmed) {
            navigate(`/club/fund/QR/${id}`);
          }
        });
      } else {
        Swal.fire({
          title: 'Error!',
          text: 'Sending notification failed!',
          icon: 'error',
          confirmButtonColor: '#3b82f6',
        });
      }
    }
  };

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

  const handleApprove = async () => {
    try {
      await fundService.confirmFund(id, selectedMember.id);
      setSelectedMember(null);
      fetchData();
    } catch (err) {
      alert('Approval failed!');
    }
  };

  return (
    <div className='space-y-6 px-2'>
      <RollbackButton
        onClick={() => window.history.back()}
        label='Back to club'
      />

      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-bold tracking-tight text-gray-800'>
          Fund Contribution Management
        </h1>
        <button
          onClick={handleNotify}
          className='rounded-full bg-blue-600 px-6 py-2 text-sm font-bold text-white shadow-md transition-all hover:bg-blue-700 active:scale-95'
        >
          Notify Members
        </button>
      </div>

      {/* Main Filter Toolbar */}
      <div className='rounded-2xl border border-gray-200 bg-white p-4 shadow-sm'>
        <div className='flex flex-wrap items-center gap-4'>
          {/* Semester Selector */}
          <div className='flex flex-col gap-1'>
            <label className='ml-1 text-[10px] font-black text-gray-400 uppercase'>
              Semester
            </label>
            <select
              value={semester}
              onChange={e => setSemester(e.target.value)}
              className='min-w-[120px] rounded-xl border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-500'
            >
              {SEMESTERS.map(s => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Year Selector */}
          <div className='flex flex-col gap-1'>
            <label className='ml-1 text-[10px] font-black text-gray-400 uppercase'>
              Year
            </label>
            <select
              value={year}
              onChange={e => setYear(Number(e.target.value))}
              className='min-w-[100px] rounded-xl border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-500'
            >
              {yearOptions.map(y => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Search bar & Status Tabs container */}
          <div className='flex min-w-[500px] flex-1 items-end gap-3'>
            {/* Search Input */}
            <div className='flex flex-1 flex-col gap-1'>
              <label className='ml-1 text-[10px] font-black text-gray-400 uppercase'>
                Search
              </label>
              <div className='relative'>
                <input
                  type='text'
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder='Search name or student code...'
                  className='w-full rounded-xl border border-gray-300 py-2.5 pr-10 pl-4 text-sm transition-all outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'
                />
                <IoSearchOutline className='absolute top-3 right-3 h-5 w-5 text-gray-400' />
              </div>
            </div>

            {/* Status Tabs (To the right of Search) */}
            <div className='flex flex-col gap-1'>
              <label className='ml-1 text-[10px] font-black text-gray-400 uppercase'>
                Status
              </label>
              <div className='flex rounded-xl border border-gray-200 bg-gray-100 p-1'>
                {['ALL', 'PAID', 'UNPAID'].map(type => (
                  <button
                    key={type}
                    onClick={() => setFilter(type)}
                    className={`rounded-lg px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                      filter === type
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {type === 'ALL'
                      ? 'All'
                      : type === 'PAID'
                        ? 'Paid'
                        : 'Unpaid'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      {error ? (
        <div className='flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 py-24'>
          <FaInfoCircle size={32} className='mb-4 text-orange-400' />
          <p className='text-lg font-medium text-gray-600'>{error}</p>
        </div>
      ) : (
        <div className='overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
          <table className='w-full table-fixed'>
            <thead className='border-b border-gray-200 bg-gray-50'>
              <tr className='text-[11px] font-black tracking-widest text-gray-400 uppercase'>
                <th className='w-2/5 px-6 py-4 text-left font-black'>
                  Member Information
                </th>
                <th className='w-1/5 px-6 py-4 text-center font-black'>
                  Amount
                </th>
                <th className='w-1/5 px-6 py-4 text-center font-black'>
                  Status
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-100'>
              {paginatedContributions.length > 0 ? (
                paginatedContributions.map(item => {
                  // Xác định trạng thái để làm nổi bật hàng
                  const isPending = item.isRequested && !item.isConfirm;

                  return (
                    <tr
                      key={item.id}
                      className={`group transition-colors ${
                        isPending
                          ? 'bg-amber-50/70 hover:bg-amber-100/70' // Nổi bật hàng có request
                          : 'hover:bg-blue-50/40'
                      }`}
                    >
                      <td className='px-6 py-4'>
                        <div className='flex flex-col'>
                          <div className='flex items-center gap-2'>
                            <span className='font-bold text-gray-800'>
                              {item.userName}
                            </span>
                            {isPending && (
                              <span className='animate-pulse rounded bg-amber-200 px-1.5 py-0.5 text-[8px] font-black text-amber-700 uppercase'>
                                Requesting
                              </span>
                            )}
                          </div>
                          <span className='font-mono text-[10px] tracking-tighter text-gray-400 uppercase'>
                            {item.code}
                          </span>
                        </div>
                      </td>

                      <td className='px-6 py-4 text-center'>
                        <span
                          className={`text-sm font-bold ${item.isConfirm ? 'text-green-600' : 'text-gray-700'}`}
                        >
                          {Number(item.amount).toLocaleString()}₫
                        </span>
                      </td>

                      <td className='px-6 py-4'>
                        <div className='flex justify-center'>
                          {item.isConfirm ? (
                            /* 1. ĐÃ THANH TOÁN */
                            <div className='inline-flex items-center rounded-full border border-green-200 bg-green-50 px-3 py-1 text-[10px] font-bold text-green-700 shadow-sm'>
                              Paid (
                              {new Date(item.confirmDate).toLocaleDateString(
                                'en-GB'
                              )}
                              )
                            </div>
                          ) : (
                            /* 2. CHƯA THANH TOÁN (Gồm cả có request và không có request) */
                            <button
                              onClick={() => setSelectedMember(item)}
                              className={`rounded-lg px-5 py-2 text-xs font-bold text-white shadow-sm transition-all active:scale-95 ${
                                isPending
                                  ? 'bg-amber-500 ring-2 ring-amber-200 hover:bg-amber-600' // Nổi bật hơn khi có request
                                  : 'bg-gray-400 hover:bg-gray-500' // Màu trung tính khi thủ quỹ chủ động approve
                              }`}
                            >
                              {isPending ? 'Confirm Request' : 'Approve'}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={3}
                    className='py-20 text-center text-sm text-gray-400 italic'
                  >
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <PaginationComponent
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Confirm Approval Modal */}
      {selectedMember && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm'>
          <div className='animate-in fade-in zoom-in w-[400px] rounded-3xl bg-white p-8 shadow-2xl duration-200'>
            <h2 className='mb-2 text-xl font-black text-gray-800'>
              Approval Required
            </h2>
            <p className='mb-8 text-sm leading-relaxed text-gray-500'>
              Are you sure you want to approve payment for{' '}
              <span className='font-bold text-gray-800'>
                {selectedMember.userName}
              </span>
              ? This will add{' '}
              <span className='font-bold text-blue-600'>
                {selectedMember.amount.toLocaleString()}₫
              </span>{' '}
              to the fund.
            </p>
            <div className='flex gap-3'>
              <button
                onClick={() => setSelectedMember(null)}
                className='flex-1 rounded-xl bg-gray-100 py-3 text-sm font-bold text-gray-600 transition-all hover:bg-gray-200'
              >
                Cancel
              </button>
              <button
                onClick={handleApprove}
                className='flex-1 rounded-xl bg-green-600 py-3 text-sm font-bold text-white shadow-lg shadow-green-100 transition-all hover:bg-green-700'
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
