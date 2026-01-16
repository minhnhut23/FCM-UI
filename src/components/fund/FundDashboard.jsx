import { useCallback, useEffect, useMemo, useState } from 'react';
import { FaHistory } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router';
import { fundService } from '../../services/fundService';
import PaginationComponent from '../common/Frame/AttachedItem/PaginationComponent';

// Hàm định dạng tiền tệ (VND)
const formatCurrency = amount => {
  if (typeof amount !== 'number') return '0 ₫';
  return Math.abs(amount).toLocaleString('vi-VN', {
    style: 'currency',
    currency: 'VND',
  });
};

// Hàm định dạng ngày tháng (Giữ nguyên)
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

// Dữ liệu KHỞI TẠO BAN ĐẦU (Rỗng/Zero, sẵn sàng nhận dữ liệu API)
const INITIAL_FUND_DATA = {
  clubId: null,
  fundId: null,
  membersNotPayYet: 0,
  percentageMembersNotPayYet: 0, // Giá trị sẽ được sử dụng cho phần Chưa đóng
  currentBalance: 0,
  totalExpense: 0,
  totalIncomeSemester: 0,
  totalExpenseSemester: 0,
  monthExpenseSemester: 0,
};

// Dữ liệu giao dịch ban đầu (Giữ nguyên)
const INITIAL_TRANSACTION_DATA = {
  transactions: [],
  totalPages: 1,
  currentPage: 0,
};

// Dữ liệu giả định để tính toán các trường bị thiếu (Giữ nguyên)
// MỤC TIÊU KHÔNG CÒN ĐƯỢC DÙNG ĐỂ TÍNH % CỦA THANH TIẾN ĐỘ,
// NHƯNG VẪN CẦN CHO VIỆC TÍNH TOÁN TỶ LỆ KHI KHÔNG CÓ % THÀNH VIÊN.
const DEFAULT_TARGET_AMOUNT = 10000000;
const FEE_PER_MEMBER = 50000;
const PAGE_SIZE = 10;

export default function FundDashboard() {
  const [fundData, setFundData] = useState(INITIAL_FUND_DATA);
  const [transactionData, setTransactionData] = useState(
    INITIAL_TRANSACTION_DATA
  );
  const [loading, setLoading] = useState(true);
  const [loadingTransactions, setLoadingTransactions] = useState(false);
  const [error, setError] = useState(null);
  const [transactionError, setTransactionError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  const navigate = useNavigate();
  const { id } = useParams();

  // Hàm fetch giao dịch (Giữ nguyên)
  const fetchTransactions = useCallback(
    async (page, size) => {
      if (!id) return;

      setLoadingTransactions(true);
      setTransactionError(null);

      try {
        const apiResponse = await fundService.fetchTransactions(id, page, size);

        if (apiResponse && apiResponse.content) {
          setTransactionData({
            transactions: apiResponse.content,
            totalPages: apiResponse.totalPages,
            currentPage: apiResponse.number,
          });
          setCurrentPage(apiResponse.number);
        } else if (apiResponse && apiResponse.message) {
          throw new Error(apiResponse.message);
        }
      } catch (err) {
        console.error('Error fetching transactions:', err);
        setTransactionError("Can't load transaction history.");
      } finally {
        setLoadingTransactions(false);
      }
    },
    [id]
  );

  // ========== FETCH DỮ LIỆU QUỸ VÀ GIAO DỊCH (MAIN EFFECT) ==========
  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError("Can't find club ID.");
      return;
    }

    async function fetchFundData() {
      setLoading(true);
      setError(null);
      try {
        const apiResponse = await fundService.fetchFundDetails(id);

        if (apiResponse && apiResponse.clubId) {
          setFundData(prev => ({
            ...prev,
            ...apiResponse,
          }));
        } else if (apiResponse && apiResponse.message) {
          throw new Error(apiResponse.message);
        } else {
          throw new Error('Invalid fund data received from server.');
        }
      } catch (err) {
        console.error('Error fetching fund data:', err);
        setError(
          err.message || "Can't load fund data. Please try again later."
        );
        setFundData(INITIAL_FUND_DATA);
      } finally {
        setLoading(false);
      }
    }

    fetchFundData();
    fetchTransactions(0, PAGE_SIZE);
  }, [id, fetchTransactions]);

  // Xử lý chuyển trang (Giữ nguyên)
  const handlePageChange = newPage => {
    if (newPage >= 0 && newPage < transactionData.totalPages) {
      setCurrentPage(newPage);
      fetchTransactions(newPage, PAGE_SIZE);
    }
  };

  const handleClick = useCallback(() => {
    navigate(`/fund/QR/${id}`);
  }, [navigate, id]);

  const handleFundClick = useCallback(() => {
    navigate(`/club/fund/${id}`);
  }, [navigate, id]);

  // TÍNH TOÁN CÁC GIÁ TRỊ PHÁI SINH DỰA TRÊN PERCENTAGE MEMBERS NOT PAY YET
  const calculatedData = useMemo(() => {
    const currentBalance = fundData.currentBalance;
    const totalExpense = fundData.totalExpense;
    const percentageUnpaid = fundData.percentageMembersNotPayYet;

    // 1. Xác định phần trăm CHƯA ĐÓNG (Phần Xám)
    const percentRemaining = Math.max(0, Math.min(100, percentageUnpaid));

    // 2. Xác định phần trăm ĐÃ ĐẠT ĐƯỢC (Phần Xanh + Đỏ)
    // Giả sử Tổng Thu (currentBalance + totalExpense) tương ứng với 100% - percentRemaining
    const progressPercent = Math.max(0, 100 - percentRemaining);

    // 3. Phân bổ phần trăm Đã Đạt Được (progressPercent) cho Số dư và Chi tiêu
    const totalIncome = currentBalance + totalExpense;

    let displayBalanceWidth = 0;
    let displayExpenseWidth = 0;

    if (totalIncome > 0) {
      // Tỷ lệ Chiếm dụng của Số dư trên Tổng Thu nhập
      const balanceShare = currentBalance / totalIncome;

      // Chiều rộng hiển thị = Tỷ lệ Chiếm dụng * Tổng phần trăm Đã Đạt được
      displayBalanceWidth = progressPercent * balanceShare;
      displayExpenseWidth = progressPercent - displayBalanceWidth;
    }

    // Giả định Phí chưa đóng = Số thành viên chưa đóng * Phí/người
    const unpaidFee = fundData.membersNotPayYet * FEE_PER_MEMBER;

    return {
      progressPercent: Math.round(progressPercent),
      displayBalanceWidth: Math.round(displayBalanceWidth),
      displayExpenseWidth: Math.round(displayExpenseWidth),
      currentBalanceFormatted: formatCurrency(fundData.currentBalance)
        .replace('₫', '')
        .trim(),
      unpaidFeeFormatted: formatCurrency(unpaidFee),
      percentRemaining: Math.round(percentRemaining), // Sử dụng trực tiếp giá trị từ API
    };
  }, [fundData]);

  const {
    progressPercent,
    displayBalanceWidth,
    displayExpenseWidth,
    unpaidFeeFormatted,
    currentBalanceFormatted,
    percentRemaining,
  } = calculatedData;

  // Xử lý trạng thái tải và lỗi
  if (loading) {
    return (
      <div className='py-10 text-center text-gray-500'>
        Loading fund data...
      </div>
    );
  }

  if (error) {
    return (
      <div className='py-10 text-center font-medium text-red-500'>{error}</div>
    );
  }

  return (
    <div className='p-1'>
      <div className='flex justify-between px-2 py-2'>
        <h1 className='ml-2 text-2xl font-bold text-gray-800'>Fund CLB</h1>
        <button
          onClick={handleFundClick}
          className='rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-orange-600'
        >
          Manage
        </button>
      </div>
      {/* Khối Quỹ của CLB */}
      <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8'>
        {/* Số tiền và % */}
        <div className='mb-4 flex items-end justify-between'>
          <p className='text-4xl font-extrabold text-gray-800 sm:text-3xl'>
            <span className='text-green-600'>{currentBalanceFormatted}</span>
            <span className='text-3xl font-bold text-green-600'>₫</span>
          </p>
          <p className='text-3xl font-extrabold text-green-600 sm:text-2xl'>
            {/* Hiển thị TỔNG PHẦN ĐÃ ĐẠT ĐƯỢC (100% - Chưa đóng) */}
            {progressPercent}%
          </p>
        </div>

        {/* Thanh tiến độ (Xanh: Đã đóng - Đỏ: Chưa đóng) */}
        <div className='relative mb-4 h-3 w-full overflow-hidden rounded-full bg-gray-200'>
          {/* PHẦN ĐÃ ĐÓNG (Gồm Số dư + Chi tiêu) - Màu xanh */}
          <div
            className='absolute top-0 left-0 h-full bg-green-500 transition-all duration-700'
            style={{ width: `${displayBalanceWidth + displayExpenseWidth}%` }}
          ></div>

          {/* PHẦN CHƯA ĐÓNG - Màu đỏ */}
          <div
            className='absolute top-0 h-full bg-red-500 transition-all duration-700'
            style={{
              left: `${displayBalanceWidth + displayExpenseWidth}%`,
              width: `${percentRemaining}%`,
            }}
          ></div>
        </div>

        {/* Chú thích thanh tiến độ */}
        <div className='flex flex-wrap justify-between gap-4 text-xs font-medium text-gray-600 sm:text-sm'>
          {/* Màu xanh: Đã đóng */}
          <div className='flex items-center space-x-1'>
            <span className='h-2 w-2 rounded-full bg-green-500'></span>
            <span className='text-green-600'>
              Paid ({Math.round(100 - percentRemaining)}%)
            </span>
          </div>

          {/* Màu đỏ: Chưa đóng */}
          <div className='flex items-center space-x-1'>
            <span className='h-2 w-2 rounded-full bg-red-500'></span>
            <span className='text-red-600'>Not paid ({percentRemaining}%)</span>
          </div>
        </div>

        <hr className='my-6 border-t border-gray-100' />

        {/* Thông báo chưa đóng quỹ */}
        {fundData.membersNotPayYet > 0 && (
          <div className='flex items-center justify-between rounded-xl bg-red-50 p-3 shadow-inner sm:p-4'>
            <p className='text-sm text-gray-700 sm:text-base'>
              There are <strong>{fundData.membersNotPayYet} members</strong> who
              have not paid the fund yet. Estimated unpaid fee:
              <span className='font-bold text-red-500'>
                {' '}
                {unpaidFeeFormatted}
              </span>
            </p>
            <button
              onClick={handleClick}
              className='flex-shrink-0 rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-orange-600'
            >
              View list
            </button>
          </div>
        )}
      </div>
      {/* Khối Lịch sử thu chi (Giữ nguyên) */}
      <div className='mt-5'>
        <h2 className='mb-4 flex items-center gap-2 rounded-lg bg-gray-300 px-4 py-2 text-sm font-bold text-gray-800 shadow-inner sm:text-base'>
          <FaHistory className='text-md text-gray-700' />
          Transaction History
        </h2>

        {loadingTransactions && (
          <div className='py-4 text-center text-gray-500'>
            Loading transactions...
          </div>
        )}

        {transactionError && (
          <div className='py-4 text-center font-medium text-red-500'>
            {transactionError}
          </div>
        )}

        {!loadingTransactions && !transactionError && (
          <div className='overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl'>
            <div className='overflow-x-auto'>
              <table className='min-w-full divide-y divide-gray-200'>
                <thead className='bg-gray-50'>
                  <tr>
                    <th
                      scope='col'
                      className='w-1/2 px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-700 uppercase sm:w-auto'
                    >
                      Transaction Content
                    </th>
                    <th
                      scope='col'
                      className='px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-700 uppercase'
                    >
                      Transaction Amount
                    </th>
                    <th
                      scope='col'
                      className='hidden px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-700 uppercase sm:table-cell'
                    >
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-gray-200 bg-white text-sm'>
                  {transactionData.transactions.map(t => {
                    const isExpense = t.type === 'EXPENSE';
                    const amountValue = parseFloat(t.money);

                    return (
                      <tr key={t.id} className='hover:bg-gray-50'>
                        <td className='px-6 py-4 font-medium whitespace-nowrap text-gray-900'>
                          {t.content}
                        </td>
                        <td
                          className={`px-6 py-4 font-mono whitespace-nowrap ${isExpense ? 'text-red-500' : 'text-green-600'}`}
                        >
                          {isExpense ? '-' : '+'}
                          {formatCurrency(amountValue).replace('₫', '')}
                          <span className='text-xs'>₫</span>
                        </td>
                        <td className='hidden px-6 py-4 whitespace-nowrap text-gray-500 sm:table-cell'>
                          {formatDate(t.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
                  {/* Xử lý trường hợp không có giao dịch */}
                  {transactionData.transactions.length === 0 && (
                    <tr>
                      <td
                        colSpan={3}
                        className='px-6 py-4 text-center text-gray-500'
                      >
                        No transactions have been recorded.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Thanh Phân trang */}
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
