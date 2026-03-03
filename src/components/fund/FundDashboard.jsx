import { useCallback, useEffect, useMemo, useState } from 'react';
import { FaCheckCircle, FaHistory, FaInfoCircle } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router';
import { fundService } from '../../services/fundService';
import PaginationComponent from '../common/Frame/AttachedItem/PaginationComponent';

// --- HELPERS ---
const formatCurrency = amount => {
  const value = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(value)) return '0 ₫';
  return Math.abs(value).toLocaleString('vi-VN', {
    style: 'currency',
    currency: 'VND',
  });
};

const formatDate = isoString => {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  } catch (e) {
    return 'N/A';
  }
};

const INITIAL_FUND_DATA = {
  clubId: null,
  fundId: null,
  membersNotPayYet: 0,
  percentageMembersNotPayYet: 0,
  currentBalance: 0,
  totalExpense: 0,
};

const INITIAL_TRANSACTION_DATA = {
  transactions: [],
  totalPages: 1,
  currentPage: 0,
};

const PAGE_SIZE = 10;

export default function FundDashboard() {
  const [fundData, setFundData] = useState(INITIAL_FUND_DATA);
  const [transactionData, setTransactionData] = useState(
    INITIAL_TRANSACTION_DATA
  );
  const [userStatus, setUserStatus] = useState(null);
  const [isTreasurer, setIsTreasurer] = useState(false); // State kiểm tra quyền thủ quỹ
  const [loading, setLoading] = useState(true);
  const [loadingTransactions, setLoadingTransactions] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isMember, setIsMember] = useState(true);

  const navigate = useNavigate();
  const { id } = useParams();

  const fetchTransactions = useCallback(
    async (page, size) => {
      if (!id) return;
      setLoadingTransactions(true);
      try {
        const apiResponse = await fundService.fetchTransactions(id, page, size);
        if (apiResponse && apiResponse.content) {
          setTransactionData({
            transactions: apiResponse.content,
            totalPages: apiResponse.totalPages,
            currentPage: apiResponse.number,
          });
          setCurrentPage(apiResponse.number);
        }
      } catch (err) {
        console.error("Can't load transaction history.");
      } finally {
        setLoadingTransactions(false);
      }
    },
    [id]
  );

  useEffect(() => {
    if (!id) return;

    async function loadData() {
      setLoading(true);
      setError(null);
      setIsMember(true); // Reset trạng thái mỗi khi id thay đổi

      try {
        // 1. Fetch thông tin quỹ và quyền thủ quỹ
        const [fundRes, treasurerRes] = await Promise.all([
          fundService.fetchFundDetails(id),
          fundService.checkIsTreasurer(id),
        ]);

        if (fundRes && fundRes.clubId) {
          setFundData(prev => ({ ...prev, ...fundRes }));
        }
        setIsTreasurer(treasurerRes);

        // 2. Fetch trạng thái thanh toán cá nhân
        try {
          const userStatusRes = await fundService.getCurrentUserFundStatus(id);
          setUserStatus(userStatusRes);
        } catch (statusErr) {
          // Xử lý lỗi riêng cho status người dùng
          const msg = statusErr.response?.data?.message;
          setUserStatus({ message: msg || 'Unable to load payment status.' });
        }

        // 3. Fetch lịch sử giao dịch
        await fetchTransactions(0, PAGE_SIZE);
      } catch (err) {
        const msg = err.response?.data?.message || '';

        // CHỖ CẦN SỬA: Nếu lỗi báo không phải thành viên, ẩn toàn bộ UI
        if (msg.toLowerCase().includes('not in club')) {
          setIsMember(false);
        } else {
          setError("Can't load fund data.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id, fetchTransactions]);

  const handlePageChange = n => {
    if (n >= 0 && n < transactionData.totalPages) {
      setCurrentPage(n);
      fetchTransactions(n, PAGE_SIZE);
    }
  };

  const handlePayClick = () => navigate(`/club/fund/QR/${id}`);
  const handleManageClick = () => navigate(`/club/fund/${id}`);

  const calculatedData = useMemo(() => {
    const percentRemaining = Math.max(
      0,
      Math.min(100, fundData.percentageMembersNotPayYet)
    );
    const progressPercent = Math.max(0, 100 - percentRemaining);
    const totalIncome = fundData.currentBalance + fundData.totalExpense;

    let displayBalanceWidth = 0;
    if (totalIncome > 0) {
      displayBalanceWidth =
        progressPercent * (fundData.currentBalance / totalIncome);
    }

    return {
      progressPercent: Math.round(progressPercent),
      displayBalanceWidth: Math.round(displayBalanceWidth),
      displayExpenseWidth: Math.round(progressPercent - displayBalanceWidth),
      percentRemaining: Math.round(percentRemaining),
    };
  }, [fundData]);

  if (loading)
    return (
      <div className='py-10 text-center text-gray-500'>
        Loading fund data...
      </div>
    );

  if (!isMember) {
    return (
      <div className='m-4 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 py-20'>
        <FaInfoCircle size={40} className='mb-4 text-gray-400' />
        <p className='text-lg font-medium text-gray-600'>Access Restricted</p>
        <p className='text-sm text-gray-400'>
          You must be a member of this club to view fund details.
        </p>
      </div>
    );
  }

  if (error)
    return (
      <div className='py-10 text-center font-medium text-red-500'>{error}</div>
    );

  return (
    <div className='p-1'>
      <div className='flex items-center justify-between px-2 py-2'>
        <h1 className='ml-2 text-2xl font-bold text-gray-800'>Fund CLB</h1>

        {/* NÚT MANAGE: Chỉ hiển thị nếu người dùng là Treasurer */}
        {isTreasurer && (
          <button
            onClick={handleManageClick}
            className='rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-orange-600'
          >
            Manage
          </button>
        )}
      </div>

      <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8'>
        <div className='mb-4 flex items-end justify-between'>
          <p className='text-4xl font-extrabold text-gray-800'>
            {/* Kiểm tra nếu âm thì dùng text-red-600, ngược lại dùng text-green-600 */}
            <span
              className={
                fundData.currentBalance < 0 ? 'text-red-600' : 'text-green-600'
              }
            >
              {fundData.currentBalance.toLocaleString()}
            </span>
            <span
              className={`text-3xl font-bold ${fundData.currentBalance < 0 ? 'text-red-600' : 'text-green-600'}`}
            >
              ₫
            </span>
          </p>
          <p
            className={`text-3xl font-extrabold ${fundData.currentBalance < 0 ? 'text-red-600' : 'text-green-600'}`}
          >
            {calculatedData.progressPercent}%
          </p>
        </div>

        {/* Thanh tiến độ */}
        <div className='relative mb-4 h-3 w-full overflow-hidden rounded-full bg-gray-200'>
          <div
            className='absolute top-0 left-0 h-full bg-green-500 transition-all duration-700'
            style={{ width: `${calculatedData.progressPercent}%` }}
          ></div>
          <div
            className='absolute top-0 h-full bg-red-500 transition-all duration-700'
            style={{
              left: `${calculatedData.progressPercent}%`,
              width: `${calculatedData.percentRemaining}%`,
            }}
          ></div>
        </div>

        <div className='flex justify-between text-xs font-medium text-gray-500'>
          <span>Paid ({calculatedData.progressPercent}%)</span>
          <span>Not paid ({calculatedData.percentRemaining}%)</span>
        </div>

        {/* Phần Trạng thái cá nhân */}
        {userStatus && (
          <div className='mt-6 border-t border-gray-100 pt-5'>
            {/* Case 1: Message from BE (e.g., "Your club's treasurer has not notify yet!") */}
            {userStatus.message ? (
              <div className='flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm font-medium text-gray-600 italic'>
                <FaInfoCircle className='shrink-0' />
                <span>{userStatus.message}</span>
              </div>
            ) : (
              /* Case 2: Standard payment statuses */
              <>
                {userStatus.isConfirm ? (
                  <div className='flex items-center gap-2 rounded-xl border border-green-100 bg-green-50 p-3 text-sm font-medium text-green-600'>
                    <FaCheckCircle className='shrink-0' />
                    <span>
                      You have completed the fund payment (
                      {formatDate(userStatus.confirmDate)})
                    </span>
                  </div>
                ) : userStatus.isRequested ? (
                  <div className='rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm font-medium text-blue-600 italic'>
                    ● Waiting for treasurer to confirm your payment of{' '}
                    {formatCurrency(userStatus.amount)}...
                  </div>
                ) : (
                  <div className='flex items-center justify-between gap-2 rounded-xl border border-red-100 bg-red-50 p-3'>
                    <div className='text-sm font-medium text-red-500'>
                      ! You have an outstanding balance:{' '}
                      <strong>{formatCurrency(userStatus.amount)}</strong>
                    </div>
                    <button
                      onClick={handlePayClick}
                      className='shrink-0 rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-bold text-white shadow-md transition-all hover:bg-orange-600 active:scale-95'
                    >
                      Pay Now
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <div className='mt-5'>
        <h2 className='mb-4 flex items-center gap-2 rounded-lg bg-gray-300 px-4 py-2 text-sm font-bold text-gray-800 shadow-inner sm:text-base'>
          <FaHistory /> Transaction History
        </h2>

        {!loadingTransactions && (
          <div className='overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl'>
            <div className='overflow-x-auto'>
              <table className='min-w-full divide-y divide-gray-200'>
                <thead className='bg-gray-50'>
                  <tr>
                    <th className='px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase'>
                      Content
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase'>
                      Amount
                    </th>
                    <th className='hidden px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase sm:table-cell'>
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-gray-200 bg-white text-sm'>
                  {transactionData.transactions.map(t => (
                    <tr key={t.id} className='hover:bg-gray-50'>
                      <td className='px-6 py-4 font-medium text-gray-900'>
                        {t.content}
                      </td>
                      <td
                        className={`px-6 py-4 font-mono ${t.type === 'EXPENSE' ? 'text-red-500' : 'text-green-600'}`}
                      >
                        {t.type === 'EXPENSE' ? '-' : '+'}
                        {formatCurrency(t.money).replace('₫', '')}₫
                      </td>
                      <td className='hidden px-6 py-4 text-gray-500 sm:table-cell'>
                        {formatDate(t.createdAt)}
                      </td>
                    </tr>
                  ))}
                  {transactionData.transactions.length === 0 && (
                    <tr>
                      <td
                        colSpan={3}
                        className='px-6 py-10 text-center text-gray-400 italic'
                      >
                        No transactions found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {transactionData.totalPages > 1 && (
              <PaginationComponent
                page={currentPage}
                totalPages={transactionData.totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
