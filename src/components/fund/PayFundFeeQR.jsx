import { ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import DetailRow from './DetailRow';

export default function PayFundFeeQR({ paymentData }) {
  const [isConfirmed, setIsConfirmed] = useState(false);
  // 1. Lấy mã ngân hàng (Giả định bạn có paymentData.bankCode)
  const bankCode = paymentData.accountNumber || '970418'; // Dùng mã mặc định nếu không có

  // 2. Định dạng số tiền (Loại bỏ dấu phân cách)
  const amount = paymentData.money
    ? String(paymentData.money).replace(/\D/g, '')
    : '';

  // 3. Mã hóa nội dung chuyển khoản (Rất quan trọng)
  const description = paymentData.content
    ? encodeURIComponent(paymentData.content)
    : '';

  // --- BƯỚC 2: DỰNG URL MỚI ---

  const qrCodeUrl = `https://qr.sepay.vn/img?acc=${paymentData.accountNumber}&bank=${bankCode}&amount=${amount}&des=${description}&template=compact&download=false`;
  const handleConfirm = () => {
    // Logic xác nhận thanh toán giả định
    setIsConfirmed(true);
    // Trong ứng dụng thực tế, sẽ có logic gọi API thanh toán ở đây
    console.log('Payment confirmed!');
    alert('Confirmation successful. Please proceed with the bank transfer.');
  };

  return (
    <div className='min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8'>
      {/* Header */}
      <div className='mx-auto mb-6 max-w-4xl'>
        <a
          href='#'
          className='flex items-center text-sm font-medium text-blue-600 transition-colors hover:text-blue-800'
        >
          <ChevronLeft className='mr-1' />
          Back to CLB
        </a>
      </div>

      {/* Main Content Card */}
      <div className='mx-auto max-w-4xl rounded-xl border border-gray-100 bg-white p-6 shadow-lg sm:p-8'>
        <div className='grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12'>
          {/* Left Column: Bank Details */}
          <div className='space-y-6'>
            <DetailRow label='Bank' value={paymentData.bank} />
            <DetailRow
              label='Recipient account number'
              value={
                <span className='text-blue-600'>
                  {paymentData.accountNumber}
                </span>
              }
            />
            <DetailRow
              label='Account holder name'
              value={
                <span className='uppercase'>{paymentData.accountName}</span>
              }
            />

            <div className='mt-6 border-t pt-6'>
              <DetailRow
                label='Amount to transfer'
                value={
                  <span className='text-lg font-bold text-red-600'>
                    {paymentData.money} ₫
                  </span>
                }
              />
              <DetailRow
                label='Content of transfer'
                value={
                  <span className='rounded bg-yellow-100 p-1 font-mono text-sm break-all'>
                    {paymentData.content}
                  </span>
                }
              />
            </div>

            <p className='mt-4 text-xs text-gray-500 italic'>
              Note: Please enter the exact amount and transfer description so
              the system can automatically verify the transaction.
            </p>
          </div>

          {/* Right Column: QR Code */}
          <div className='flex justify-center p-4 lg:justify-start'>
            <div className='flex items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50'>
              <img
                src={qrCodeUrl}
                alt='QR Code for VietQR'
                className='h-full w-full rounded-lg shadow-md'
              />
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Button */}
      <div className='mx-auto mt-8 flex max-w-4xl justify-center'>
        <button
          onClick={handleConfirm}
          disabled={isConfirmed}
          className='w-full rounded-lg bg-gray-300 px-6 py-3 text-lg font-semibold text-gray-800 shadow-md transition-all duration-200 hover:bg-gray-400 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-64'
        >
          {isConfirmed ? 'Confirmed' : 'Confirm'}
        </button>
      </div>

      {/* Footer Space */}
      <div className='h-12'></div>
    </div>
  );
}
