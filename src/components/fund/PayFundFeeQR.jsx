import { useEffect, useState } from 'react';
import { FaEdit } from 'react-icons/fa'; // Import icon edit
import { useNavigate, useParams } from 'react-router';
import { fundService } from '../../services/fundService';
import BackButton from '../common/Frame/AttachedItem/BackButton';
import DetailRow from './DetailRow';

export default function PayFundFeeQR({ paymentData }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isTreasurer, setIsTreasurer] = useState(false); // State lưu quyền thủ quỹ

  // Kiểm tra quyền thủ quỹ khi component mount
  useEffect(() => {
    const checkPermission = async () => {
      try {
        const res = await fundService.checkIsTreasurer(id);
        setIsTreasurer(res);
      } catch (error) {
        console.error('Error checking treasurer status:', error);
      }
    };
    if (id) checkPermission();
  }, [id]);

  // QR Logic
  const bankCode = paymentData?.bankCode || '970418';
  const amount = paymentData?.money
    ? String(paymentData.money).replace(/\D/g, '')
    : '';
  const description = paymentData?.content
    ? encodeURIComponent(paymentData.content)
    : '';
  const qrCodeUrl = `https://qr.sepay.vn/img?acc=${paymentData?.accountNumber}&bank=${bankCode}&amount=${amount}&des=${description}&template=compact&download=false`;

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await fundService.requestFundConfirmation(id);
      setIsConfirmed(true);
      alert(
        'Payment request sent successfully! Please wait for the treasurer to verify.'
      );
      navigate(`/club/fund/${id}`);
    } catch (error) {
      console.error('Error confirming payment:', error);
      alert('Failed to send confirmation request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    navigate(`/club/fund/QR/edit/${id}`);
  };

  if (!paymentData) {
    return <div className='p-10 text-center'>No payment data available.</div>;
  }

  return (
    <div className='min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8'>
      {/* Header */}
      <BackButton />

      {/* Main Content Card */}
      <div className='relative mx-auto max-w-4xl rounded-xl border border-gray-100 bg-white p-6 shadow-lg sm:p-8'>
        {/* Nút Edit Icon ở góc phải trên (Chỉ dành cho Treasurer) */}
        {isTreasurer && (
          <button
            onClick={handleEdit}
            className='absolute top-4 right-4 rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-orange-500'
            title='Edit payment information'
          >
            <FaEdit size={22} />
          </button>
        )}

        <div className='grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12'>
          {/* Left Column: Bank Details */}
          <div className='space-y-6'>
            <h2 className='text-xl font-bold text-gray-800'>
              Transfer Details
            </h2>

            <DetailRow label='Bank' value={paymentData.bank} />
            <DetailRow
              label='Recipient Account'
              value={
                <span className='font-semibold text-blue-600'>
                  {paymentData.accountNumber}
                </span>
              }
            />
            <DetailRow
              label='Account Holder'
              value={
                <span className='font-medium uppercase'>
                  {paymentData.accountName}
                </span>
              }
            />

            <div className='mt-6 border-t pt-6'>
              <DetailRow
                label='Amount'
                value={
                  <span className='text-lg font-bold text-green-600'>
                    {Number(paymentData.money).toLocaleString()}₫
                  </span>
                }
              />
              <DetailRow
                label='Message'
                value={
                  <span className='rounded border border-yellow-200 bg-yellow-100 px-2 py-1 font-mono text-sm break-all'>
                    {paymentData.content}
                  </span>
                }
              />
            </div>

            <p className='mt-4 text-xs leading-relaxed text-gray-500 italic'>
              Note: Please ensure the exact amount and transfer description are
              entered so the treasurer can verify your transaction quickly.
            </p>
          </div>

          {/* Right Column: QR Code */}
          <div className='flex flex-col items-center justify-center space-y-4'>
            <div className='overflow-hidden rounded-xl border-2 border-gray-100 bg-white p-2 shadow-inner'>
              <img
                src={qrCodeUrl}
                alt='Scan to pay'
                className='h-64 w-64 object-contain sm:h-80 sm:w-80'
              />
            </div>
            <p className='text-sm font-medium text-gray-400'>
              Scan QR code with any Banking App
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons: Ẩn nếu là Treasurer */}
      {!isTreasurer && (
        <div className='mx-auto mt-8 flex max-w-4xl justify-center'>
          <button
            onClick={handleConfirm}
            disabled={isConfirmed || loading}
            className='w-full max-w-md rounded-full bg-orange-500 py-3 text-lg font-bold text-white shadow-lg transition-all duration-200 hover:bg-orange-600 hover:shadow-xl disabled:cursor-not-allowed disabled:bg-gray-400 sm:w-80'
          >
            {loading
              ? 'Processing...'
              : isConfirmed
                ? 'Request Sent'
                : 'I Have Transferred'}
          </button>
        </div>
      )}

      <div className='h-12'></div>
    </div>
  );
}
