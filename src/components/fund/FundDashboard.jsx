import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { fundService } from '../../services/fundService';

// Hàm định dạng tiền tệ (VND)
const formatCurrency = amount => {
  // Đảm bảo amount là số
  if (typeof amount !== 'number') return '0 ₫';
  return amount.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
};

// Dữ liệu ban đầu
const INITIAL_DATA = {
  clubName: 'Loading...',
  currentBalance: 0,
  targetAmount: 1, // Để tránh lỗi chia cho 0
  unpaidFee: 0,
  transactions: [],
};

export default function FundDashboard() {
  const [data, setData] = useState(INITIAL_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams(); // clubId

  // ========== FETCH DATA TỪ API ==========
  useEffect(() => {
    async function fetchFundData() {
      setLoading(true);
      setError(null);
      try {
        // GỌI API VỚI CLUB ID
        const response = await fundService.fetchFundDetails(id);

        if (response.success && response.data) {
          // Cập nhật state với dữ liệu API
          setData(response.data);
        } else {
          throw new Error(response.message || 'Failed to fetch data');
        }
      } catch (err) {
        console.error('Error fetching fund data:', err);
        setError('Không thể tải dữ liệu quỹ. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
    }
    fetchFundData();
  }, [id]); // Phụ thuộc vào clubId

  const handleClick = useCallback(() => {
    navigate(`/fund/QR/${id}`);
  }, [navigate, id]);

  // Tính toán các giá trị phái sinh
  const calculatedData = useMemo(() => {
    // Đảm bảo targetAmount ít nhất là 1 để tránh lỗi chia 0
    const safeTargetAmount = data.targetAmount > 0 ? data.targetAmount : 1;

    // Tổng chi tiêu (luôn dương)
    // LƯU Ý: Ta sử dụng data.transactions vì API bạn cung cấp thiếu totalExpense
    const totalExpense = data.transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    // Phần trăm đã chi tiêu trên tổng quỹ mục tiêu
    const expenseRatio = (totalExpense / safeTargetAmount) * 100;

    // Phần trăm số dư hiện tại trên tổng quỹ mục tiêu
    const balanceRatio = (data.currentBalance / safeTargetAmount) * 100;

    // Tổng phần trăm đã được 'chiếm' trên thanh tiến độ (tối đa 100%)
    const totalRatio = balanceRatio + expenseRatio;

    // Đảm bảo không vượt quá 100% khi hiển thị thanh tiến độ
    const progressPercent = Math.min(totalRatio, 100);

    // Tính toán chiều rộng cho thanh tiến độ:
    const displayBalanceWidth = Math.min(balanceRatio, progressPercent);
    const displayExpenseWidth = Math.min(
      expenseRatio,
      progressPercent - displayBalanceWidth
    );
    const remainingWidth = 100 - progressPercent;

    return {
      totalExpense,
      balanceRatio,
      expenseRatio,
      progressPercent: Math.round(progressPercent),
      displayBalanceWidth: Math.round(displayBalanceWidth),
      displayExpenseWidth: Math.round(displayExpenseWidth),
      remainingWidth: Math.round(remainingWidth),
      currentBalanceFormatted: formatCurrency(data.currentBalance)
        .replace('₫', '')
        .trim(),
      unpaidFeeFormatted: formatCurrency(data.unpaidFee),
    };
  }, [data]);

  const {
    progressPercent,
    displayBalanceWidth,
    displayExpenseWidth,
    unpaidFeeFormatted,
    currentBalanceFormatted,
  } = calculatedData;

  // Xử lý trạng thái tải và lỗi
  if (loading) {
    return (
      <div className='py-10 text-center text-gray-500'>
        Đang tải dữ liệu quỹ...
      </div>
    );
  }

  if (error) {
    return (
      <div className='py-10 text-center font-medium text-red-500'>{error}</div>
    );
  }

  return (
    <div className='mx-auto space-y-8'>
      <h1 className='text-2xl font-bold text-gray-800'>
        {data.clubName} - Quỹ hoạt động
      </h1>

      {/* Khối Quỹ của CLB */}
      <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8'>
        {/* Số tiền và % */}
        <div className='mb-4 flex items-end justify-between'>
          <p className='text-4xl font-extrabold text-gray-800 sm:text-3xl'>
            <span className='text-green-600'>{currentBalanceFormatted}</span>
            <span className='text-3xl font-bold text-green-600'>₫</span>
          </p>
          {/* Sử dụng màu xanh lá cây đậm cho phần trăm để phù hợp với hình ảnh */}
          <p className='text-3xl font-extrabold text-green-600 sm:text-2xl'>
            {progressPercent}%
          </p>
        </div>

        {/* Thanh tiến độ */}
        <div className='relative mb-4 h-3 w-full overflow-hidden rounded-full bg-gray-200'>
          {/* Xanh (Số dư hiện tại) */}
          <div
            className='absolute top-0 left-0 h-full bg-green-500 transition-all duration-700'
            style={{ width: `${displayBalanceWidth}%` }}
          ></div>
          {/* Đỏ (Đã chi tiêu) - Bắt đầu sau Số dư hiện tại */}
          <div
            className='absolute top-0 h-full bg-red-500 transition-all duration-700'
            style={{
              left: `${displayBalanceWidth}%`,
              width: `${displayExpenseWidth}%`,
            }}
          ></div>
          {/* Xám (Chưa đóng) - Tự động lấp đầy phần còn lại */}
        </div>

        {/* Chú thích thanh tiến độ */}
        <div className='flex justify-between text-xs font-medium text-gray-600 sm:text-sm'>
          <div className='flex items-center space-x-1'>
            <span className='h-2 w-2 rounded-full bg-green-500'></span>
            <span>Số dư hiện tại</span>
          </div>
          <div className='flex items-center space-x-1'>
            <span className='h-2 w-2 rounded-full bg-red-500'></span>
            <span>Đã chi tiêu</span>
          </div>
          <div className='flex items-center space-x-1'>
            <span className='h-2 w-2 rounded-full border border-gray-400 bg-gray-300'></span>
            <span>Mục tiêu ({formatCurrency(data.targetAmount)})</span>
          </div>
        </div>

        <hr className='my-6 border-t border-gray-100' />

        {/* Thông báo chưa đóng quỹ */}
        <div className='flex items-center justify-between rounded-xl bg-gray-50 p-3 shadow-inner sm:p-4'>
          <p className='text-sm text-gray-700 sm:text-base'>
            Bạn chưa đóng tiền quỹ kỳ này{' '}
            <span className='font-bold text-red-500'>{unpaidFeeFormatted}</span>
          </p>
          <button
            onClick={handleClick}
            className='flex-shrink-0 rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-orange-600'
          >
            Đóng tiền
          </button>
        </div>
      </div>

      {/* Khối Lịch sử thu chi */}
      <div>
        <h2 className='mb-4 inline-block rounded-lg bg-gray-300 px-4 py-2 text-sm font-bold text-gray-800 shadow-inner sm:text-base'>
          Lịch sử thu chi
        </h2>

        <div className='overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl'>
          <div className='overflow-x-auto'>
            <table className='min-w-full divide-y divide-gray-200'>
              <thead className='bg-gray-50'>
                <tr>
                  <th
                    scope='col'
                    className='w-1/2 px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-700 uppercase sm:w-auto'
                  >
                    Nội dung thu chi
                  </th>
                  <th
                    scope='col'
                    className='px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-700 uppercase'
                  >
                    Tiền thu chi
                  </th>
                  <th
                    scope='col'
                    className='hidden px-6 py-3 text-left text-xs font-semibold tracking-wider text-gray-700 uppercase sm:table-cell'
                  >
                    Ngày
                  </th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-200 bg-white text-sm'>
                {data.transactions.map(t => (
                  <tr key={t.id} className='hover:bg-gray-50'>
                    <td className='px-6 py-4 font-medium whitespace-nowrap text-gray-900'>
                      {t.description}
                    </td>
                    <td
                      className={`px-6 py-4 font-mono whitespace-nowrap ${t.type === 'expense' ? 'text-red-500' : 'text-green-600'}`}
                    >
                      {t.type === 'expense' ? '-' : '+'}
                      {formatCurrency(Math.abs(t.amount)).replace('₫', '')}
                      <span className='text-xs'>₫</span>
                    </td>
                    <td className='hidden px-6 py-4 whitespace-nowrap text-gray-500 sm:table-cell'>
                      {t.date}
                    </td>
                  </tr>
                ))}
                {/* Hàng trống cuối cùng (để mô phỏng giao diện trong ảnh) */}
                {data.transactions.length === 0 && (
                  <tr>
                    <td className='px-6 py-4 text-center text-gray-500'>
                      Chưa có giao dịch nào được ghi nhận.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
